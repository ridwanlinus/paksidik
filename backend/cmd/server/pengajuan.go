package main

import (
	"context"
	_ "embed"
	"encoding/json"
	"errors"
	"log"
	"net/http"
	"strconv"
	"strings"
	"time"

	"github.com/jackc/pgx/v5"
	"github.com/jackc/pgx/v5/pgxpool"
)

//go:embed schema.sql
var schemaSQL string

// migrasi menjalankan skema dasar; aman dipanggil berulang.
func migrasi(ctx context.Context, pool *pgxpool.Pool) error {
	_, err := pool.Exec(ctx, schemaSQL)
	return err
}

type pengajuan struct {
	ID             int64     `json:"id" db:"id"`
	Kategori       string    `json:"kategori" db:"kategori"`
	JenisKendaraan string    `json:"jenis_kendaraan" db:"jenis_kendaraan"`
	NamaPemohon    string    `json:"nama_pemohon" db:"nama_pemohon"`
	NoTelepon      string    `json:"no_telepon" db:"no_telepon"`
	Catatan        string    `json:"catatan" db:"catatan"`
	Status         string    `json:"status" db:"status"`
	CreatedAt      time.Time `json:"created_at" db:"created_at"`
	UpdatedAt      time.Time `json:"updated_at" db:"updated_at"`
}

type pengajuanBaru struct {
	Kategori       string `json:"kategori"`
	JenisKendaraan string `json:"jenis_kendaraan"`
	NamaPemohon    string `json:"nama_pemohon"`
	NoTelepon      string `json:"no_telepon"`
	Catatan        string `json:"catatan"`
}

var (
	kategoriValid = map[string]bool{"bpkb": true, "unit_baru": true}
	jenisValid    = map[string]bool{"motor": true, "mobil": true}
	// Kolom pipeline CRM (kanban), berurutan.
	statusValid = map[string]bool{"baru": true, "verifikasi": true, "disetujui": true, "ditolak": true}
)

func tulisJSON(w http.ResponseWriter, code int, v any) {
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(code)
	if err := json.NewEncoder(w).Encode(v); err != nil {
		log.Printf("gagal menulis respons: %v", err)
	}
}

func tulisError(w http.ResponseWriter, code int, pesan string) {
	tulisJSON(w, code, map[string]string{"error": pesan})
}

// handleBuatPengajuan menerima pengajuan baru dari form.
func handleBuatPengajuan(pool *pgxpool.Pool) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		var in pengajuanBaru
		if err := json.NewDecoder(http.MaxBytesReader(w, r.Body, 1<<20)).Decode(&in); err != nil {
			tulisError(w, http.StatusBadRequest, "format JSON tidak valid")
			return
		}

		in.Kategori = strings.TrimSpace(in.Kategori)
		in.JenisKendaraan = strings.TrimSpace(in.JenisKendaraan)
		in.NamaPemohon = strings.TrimSpace(in.NamaPemohon)
		in.NoTelepon = strings.TrimSpace(in.NoTelepon)
		in.Catatan = strings.TrimSpace(in.Catatan)

		switch {
		case !kategoriValid[in.Kategori]:
			tulisError(w, http.StatusBadRequest, "kategori harus bpkb atau unit_baru")
			return
		case !jenisValid[in.JenisKendaraan]:
			tulisError(w, http.StatusBadRequest, "jenis_kendaraan harus motor atau mobil")
			return
		case in.NamaPemohon == "":
			tulisError(w, http.StatusBadRequest, "nama_pemohon wajib diisi")
			return
		case in.NoTelepon == "":
			tulisError(w, http.StatusBadRequest, "no_telepon wajib diisi")
			return
		}

		var p pengajuan
		err := pool.QueryRow(r.Context(), `
			INSERT INTO pengajuan (kategori, jenis_kendaraan, nama_pemohon, no_telepon, catatan)
			VALUES ($1, $2, $3, $4, $5)
			RETURNING id, kategori, jenis_kendaraan, nama_pemohon, no_telepon, catatan, status, created_at, updated_at`,
			in.Kategori, in.JenisKendaraan, in.NamaPemohon, in.NoTelepon, in.Catatan,
		).Scan(&p.ID, &p.Kategori, &p.JenisKendaraan, &p.NamaPemohon, &p.NoTelepon, &p.Catatan, &p.Status, &p.CreatedAt, &p.UpdatedAt)
		if err != nil {
			log.Printf("gagal menyimpan pengajuan: %v", err)
			tulisError(w, http.StatusInternalServerError, "gagal menyimpan pengajuan")
			return
		}

		tulisJSON(w, http.StatusCreated, p)
	}
}

// handleDaftarPengajuan mengembalikan pengajuan terbaru.
func handleDaftarPengajuan(pool *pgxpool.Pool) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		rows, err := pool.Query(r.Context(), `
			SELECT id, kategori, jenis_kendaraan, nama_pemohon, no_telepon, catatan, status, created_at, updated_at
			FROM pengajuan
			ORDER BY created_at DESC, id DESC
			LIMIT 200`)
		if err != nil {
			log.Printf("gagal membaca pengajuan: %v", err)
			tulisError(w, http.StatusInternalServerError, "gagal membaca pengajuan")
			return
		}
		defer rows.Close()

		daftar, err := pgx.CollectRows(rows, pgx.RowToStructByName[pengajuan])
		if err != nil {
			log.Printf("gagal memproses pengajuan: %v", err)
			tulisError(w, http.StatusInternalServerError, "gagal memproses pengajuan")
			return
		}
		if daftar == nil {
			daftar = []pengajuan{}
		}

		tulisJSON(w, http.StatusOK, daftar)
	}
}

// handleUbahStatus memindahkan pengajuan ke tahap pipeline lain (kanban CRM).
func handleUbahStatus(pool *pgxpool.Pool) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		id, err := strconv.ParseInt(r.PathValue("id"), 10, 64)
		if err != nil || id <= 0 {
			tulisError(w, http.StatusBadRequest, "id pengajuan tidak valid")
			return
		}

		var in struct {
			Status string `json:"status"`
		}
		if err := json.NewDecoder(http.MaxBytesReader(w, r.Body, 1<<20)).Decode(&in); err != nil {
			tulisError(w, http.StatusBadRequest, "format JSON tidak valid")
			return
		}
		in.Status = strings.TrimSpace(in.Status)
		if !statusValid[in.Status] {
			tulisError(w, http.StatusBadRequest, "status harus baru, verifikasi, disetujui, atau ditolak")
			return
		}

		var p pengajuan
		err = pool.QueryRow(r.Context(), `
			UPDATE pengajuan SET status = $1, updated_at = now()
			WHERE id = $2
			RETURNING id, kategori, jenis_kendaraan, nama_pemohon, no_telepon, catatan, status, created_at, updated_at`,
			in.Status, id,
		).Scan(&p.ID, &p.Kategori, &p.JenisKendaraan, &p.NamaPemohon, &p.NoTelepon, &p.Catatan, &p.Status, &p.CreatedAt, &p.UpdatedAt)
		if errors.Is(err, pgx.ErrNoRows) {
			tulisError(w, http.StatusNotFound, "pengajuan tidak ditemukan")
			return
		}
		if err != nil {
			log.Printf("gagal mengubah status pengajuan: %v", err)
			tulisError(w, http.StatusInternalServerError, "gagal mengubah status pengajuan")
			return
		}

		tulisJSON(w, http.StatusOK, p)
	}
}
