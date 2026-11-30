package main

import (
	"context"
	"crypto/rand"
	"encoding/hex"
	"encoding/json"
	"errors"
	"log"
	"net/http"
	"os"
	"strings"
	"time"

	"github.com/jackc/pgx/v5"
	"github.com/jackc/pgx/v5/pgxpool"
	"golang.org/x/crypto/bcrypt"
)

const (
	namaCookieSesi = "sesi_bpkb"
	umurSesi       = 12 * time.Hour
)

type pengguna struct {
	ID       int64  `json:"id"`
	Username string `json:"username"`
}

// siapkanAdmin membuat akun admin pertama bila tabel pengguna masih kosong.
func siapkanAdmin(ctx context.Context, pool *pgxpool.Pool) error {
	var jumlah int
	if err := pool.QueryRow(ctx, `SELECT count(*) FROM pengguna`).Scan(&jumlah); err != nil {
		return err
	}
	if jumlah > 0 {
		return nil
	}

	username := envAtau("ADMIN_USERNAME", "admin")
	password := envAtau("ADMIN_PASSWORD", "admin123")

	hash, err := bcrypt.GenerateFromPassword([]byte(password), bcrypt.DefaultCost)
	if err != nil {
		return err
	}
	if _, err := pool.Exec(ctx,
		`INSERT INTO pengguna (username, password_hash) VALUES ($1, $2)`, username, string(hash)); err != nil {
		return err
	}

	log.Printf("akun admin dibuat: %s", username)
	if password == "admin123" {
		log.Printf("peringatan: ADMIN_PASSWORD masih default, segera ganti lewat backend/.env")
	}
	return nil
}

func envAtau(kunci, bawaan string) string {
	if v := strings.TrimSpace(os.Getenv(kunci)); v != "" {
		return v
	}
	return bawaan
}

// buatToken menghasilkan token sesi acak 32 byte (hex).
func buatToken() (string, error) {
	b := make([]byte, 32)
	if _, err := rand.Read(b); err != nil {
		return "", err
	}
	return hex.EncodeToString(b), nil
}

// handleLogin memeriksa kredensial lalu memasang cookie sesi.
func handleLogin(pool *pgxpool.Pool) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		var in struct {
			Username string `json:"username"`
			Password string `json:"password"`
		}
		if err := json.NewDecoder(http.MaxBytesReader(w, r.Body, 1<<16)).Decode(&in); err != nil {
			tulisError(w, http.StatusBadRequest, "format JSON tidak valid")
			return
		}
		in.Username = strings.TrimSpace(in.Username)
		if in.Username == "" || in.Password == "" {
			tulisError(w, http.StatusBadRequest, "username dan password wajib diisi")
			return
		}

		var (
			u    pengguna
			hash string
		)
		err := pool.QueryRow(r.Context(),
			`SELECT id, username, password_hash FROM pengguna WHERE lower(username) = lower($1)`,
			in.Username).Scan(&u.ID, &u.Username, &hash)
		if errors.Is(err, pgx.ErrNoRows) {
			tulisError(w, http.StatusUnauthorized, "username atau password salah")
			return
		}
		if err != nil {
			log.Printf("gagal membaca pengguna: %v", err)
			tulisError(w, http.StatusInternalServerError, "gagal memproses login")
			return
		}

		if err := bcrypt.CompareHashAndPassword([]byte(hash), []byte(in.Password)); err != nil {
			tulisError(w, http.StatusUnauthorized, "username atau password salah")
			return
		}

		token, err := buatToken()
		if err != nil {
			log.Printf("gagal membuat token sesi: %v", err)
			tulisError(w, http.StatusInternalServerError, "gagal membuat sesi")
			return
		}

		expired := time.Now().Add(umurSesi)
		if _, err := pool.Exec(r.Context(),
			`INSERT INTO sesi (token, pengguna_id, expires_at) VALUES ($1, $2, $3)`,
			token, u.ID, expired); err != nil {
			log.Printf("gagal menyimpan sesi: %v", err)
			tulisError(w, http.StatusInternalServerError, "gagal membuat sesi")
			return
		}

		http.SetCookie(w, &http.Cookie{
			Name:     namaCookieSesi,
			Value:    token,
			Path:     "/",
			HttpOnly: true,
			SameSite: http.SameSiteLaxMode,
			Expires:  expired,
			MaxAge:   int(umurSesi.Seconds()),
		})

		tulisJSON(w, http.StatusOK, u)
	}
}

// handleLogout menghapus sesi yang sedang dipakai.
func handleLogout(pool *pgxpool.Pool) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		if c, err := r.Cookie(namaCookieSesi); err == nil {
			if _, err := pool.Exec(r.Context(), `DELETE FROM sesi WHERE token = $1`, c.Value); err != nil {
				log.Printf("gagal menghapus sesi: %v", err)
			}
		}
		http.SetCookie(w, &http.Cookie{
			Name:     namaCookieSesi,
			Value:    "",
			Path:     "/",
			HttpOnly: true,
			SameSite: http.SameSiteLaxMode,
			MaxAge:   -1,
		})
		tulisJSON(w, http.StatusOK, map[string]string{"status": "logout"})
	}
}

type kunciKonteks string

const konteksPengguna kunciKonteks = "pengguna"

// wajibLogin menolak request tanpa sesi yang valid.
func wajibLogin(pool *pgxpool.Pool, next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		c, err := r.Cookie(namaCookieSesi)
		if err != nil || c.Value == "" {
			tulisError(w, http.StatusUnauthorized, "belum login")
			return
		}

		var u pengguna
		err = pool.QueryRow(r.Context(), `
			SELECT p.id, p.username
			FROM sesi s
			JOIN pengguna p ON p.id = s.pengguna_id
			WHERE s.token = $1 AND s.expires_at > now()`, c.Value).Scan(&u.ID, &u.Username)
		if errors.Is(err, pgx.ErrNoRows) {
			tulisError(w, http.StatusUnauthorized, "sesi tidak valid atau kedaluwarsa")
			return
		}
		if err != nil {
			log.Printf("gagal memeriksa sesi: %v", err)
			tulisError(w, http.StatusInternalServerError, "gagal memeriksa sesi")
			return
		}

		ctx := context.WithValue(r.Context(), konteksPengguna, u)
		next.ServeHTTP(w, r.WithContext(ctx))
	})
}

// handleSaya mengembalikan pengguna yang sedang login.
func handleSaya(w http.ResponseWriter, r *http.Request) {
	u, ok := r.Context().Value(konteksPengguna).(pengguna)
	if !ok {
		tulisError(w, http.StatusUnauthorized, "belum login")
		return
	}
	tulisJSON(w, http.StatusOK, u)
}
