-- Skema minimum untuk alur pengajuan jasa BPKB (pipeline CRM).
-- Dijalankan otomatis oleh server saat start (idempoten).

CREATE TABLE IF NOT EXISTS pengajuan (
    id               BIGSERIAL PRIMARY KEY,
    kategori         TEXT NOT NULL CHECK (kategori IN ('bpkb', 'unit_baru')),
    jenis_kendaraan  TEXT NOT NULL CHECK (jenis_kendaraan IN ('motor', 'mobil')),
    nama_pemohon     TEXT NOT NULL,
    no_telepon       TEXT NOT NULL,
    catatan          TEXT NOT NULL DEFAULT '',
    status           TEXT NOT NULL DEFAULT 'baru',
    created_at       TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at       TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Untuk database yang sudah ada sebelum kolom updated_at ditambahkan.
ALTER TABLE pengajuan ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ NOT NULL DEFAULT now();

-- Tahapan pipeline kanban: baru -> verifikasi -> disetujui / ditolak.
DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint WHERE conname = 'pengajuan_status_check'
    ) THEN
        ALTER TABLE pengajuan
            ADD CONSTRAINT pengajuan_status_check
            CHECK (status IN ('baru', 'verifikasi', 'disetujui', 'ditolak'));
    END IF;
END $$;

CREATE INDEX IF NOT EXISTS pengajuan_created_at_idx ON pengajuan (created_at DESC);
CREATE INDEX IF NOT EXISTS pengajuan_status_idx ON pengajuan (status);

-- Akun untuk area /administrator.
CREATE TABLE IF NOT EXISTS pengguna (
    id            BIGSERIAL PRIMARY KEY,
    username      TEXT NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    created_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Sesi login (token disimpan di cookie httpOnly).
CREATE TABLE IF NOT EXISTS sesi (
    token       TEXT PRIMARY KEY,
    pengguna_id BIGINT NOT NULL REFERENCES pengguna (id) ON DELETE CASCADE,
    expires_at  TIMESTAMPTZ NOT NULL,
    created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS sesi_pengguna_idx ON sesi (pengguna_id);
