package main

import (
	"context"
	"encoding/json"
	"log"
	"net/http"
	"os"
	"path"
	"path/filepath"
	"time"

	"github.com/jackc/pgx/v5/pgxpool"
	"github.com/joho/godotenv"
)

func main() {
	// Muat backend/.env bila ada. Variabel environment yang sudah di-set tetap dipakai.
	if err := godotenv.Load(); err != nil && !os.IsNotExist(err) {
		log.Printf("peringatan: gagal membaca .env: %v", err)
	}

	dsn := os.Getenv("DATABASE_URL")
	if dsn == "" {
		dsn = "postgres://postgres:postgres@localhost:5432/bpkb?sslmode=disable"
	}

	ctx, cancel := context.WithTimeout(context.Background(), 10*time.Second)
	defer cancel()

	pool, err := pgxpool.New(ctx, dsn)
	if err != nil {
		log.Fatalf("gagal membuat pool database: %v", err)
	}
	defer pool.Close()

	if err := pool.Ping(ctx); err != nil {
		log.Printf("peringatan: database belum terhubung: %v", err)
	} else if err := migrasi(ctx, pool); err != nil {
		log.Printf("peringatan: gagal menyiapkan skema: %v", err)
	} else if err := siapkanAdmin(ctx, pool); err != nil {
		log.Printf("peringatan: gagal menyiapkan akun admin: %v", err)
	}

	mux := http.NewServeMux()
	mux.HandleFunc("GET /api/health", func(w http.ResponseWriter, r *http.Request) {
		status := "ok"
		code := http.StatusOK
		if err := pool.Ping(r.Context()); err != nil {
			status = "db_error"
			code = http.StatusServiceUnavailable
		}
		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(code)
		json.NewEncoder(w).Encode(map[string]string{"status": status})
	})

	// Publik: form pengajuan dari pelanggan.
	mux.HandleFunc("POST /api/pengajuan", handleBuatPengajuan(pool))

	// Autentikasi area administrator.
	mux.HandleFunc("POST /api/auth/login", handleLogin(pool))
	mux.HandleFunc("POST /api/auth/logout", handleLogout(pool))
	mux.Handle("GET /api/auth/me", wajibLogin(pool, http.HandlerFunc(handleSaya)))

	// Wajib login: papan kanban CRM.
	mux.Handle("GET /api/pengajuan", wajibLogin(pool, handleDaftarPengajuan(pool)))
	mux.Handle("PATCH /api/pengajuan/{id}", wajibLogin(pool, handleUbahStatus(pool)))

	// Sajikan hasil `npm run build` dari proses ini juga, sehingga cukup satu
	// proses: tanpa Nginx, Apache, maupun reverse proxy.
	direktoriWeb := os.Getenv("WEB_DIR")
	if direktoriWeb == "" {
		direktoriWeb = "web"
	}
	if info, err := os.Stat(direktoriWeb); err == nil && info.IsDir() {
		mux.Handle("/", sajikanWeb(direktoriWeb))
		log.Printf("menyajikan frontend dari %s", direktoriWeb)
	} else {
		log.Printf("peringatan: folder %s tidak ada, hanya API yang dilayani (jalankan npm run build)", direktoriWeb)
	}

	// Alamat listen diatur lewat SERVER_ADDR. Default semua interface karena
	// proses ini juga melayani situs.
	addr := os.Getenv("SERVER_ADDR")
	if addr == "" {
		addr = ":8080"
	}
	log.Printf("server berjalan di %s", addr)
	log.Fatal(http.ListenAndServe(addr, mux))
}

// sajikanWeb melayani berkas statis hasil build Vite. Rute yang bukan berkas
// nyata dilayani index.html agar Vue Router (history mode) tetap bekerja saat
// URL dibuka langsung.
func sajikanWeb(dir string) http.Handler {
	berkas := http.FileServer(http.Dir(dir))
	indeks := filepath.Join(dir, "index.html")
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if _, err := os.Stat(filepath.Join(dir, path.Clean(r.URL.Path))); err != nil {
			http.ServeFile(w, r, indeks)
			return
		}
		berkas.ServeHTTP(w, r)
	})
}
