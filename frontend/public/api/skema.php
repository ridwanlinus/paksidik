<?php

declare(strict_types=1);

// Skema SQLite, padanan backend/cmd/server/schema.sql. Idempoten.

/**
 * Menjalankan seluruh pernyataan skema; aman dipanggil berulang.
 */
function jalankanSkema(PDO $pdo): void
{
    $pernyataan = [
        <<<'SQL'
        CREATE TABLE IF NOT EXISTS pengajuan (
            id              INTEGER PRIMARY KEY AUTOINCREMENT,
            kategori        TEXT NOT NULL CHECK (kategori IN ('bpkb', 'unit_baru')),
            jenis_kendaraan TEXT NOT NULL CHECK (jenis_kendaraan IN ('motor', 'mobil')),
            nama_pemohon    TEXT NOT NULL,
            no_telepon      TEXT NOT NULL,
            catatan         TEXT NOT NULL DEFAULT '',
            status          TEXT NOT NULL DEFAULT 'baru'
                            CHECK (status IN ('baru', 'verifikasi', 'disetujui', 'ditolak')),
            created_at      TEXT NOT NULL,
            updated_at      TEXT NOT NULL
        )
        SQL,
        'CREATE INDEX IF NOT EXISTS pengajuan_created_at_idx ON pengajuan (created_at DESC)',
        'CREATE INDEX IF NOT EXISTS pengajuan_status_idx ON pengajuan (status)',
        <<<'SQL'
        CREATE TABLE IF NOT EXISTS pengguna (
            id            INTEGER PRIMARY KEY AUTOINCREMENT,
            username      TEXT NOT NULL UNIQUE,
            password_hash TEXT NOT NULL,
            created_at    TEXT NOT NULL
        )
        SQL,
        <<<'SQL'
        CREATE TABLE IF NOT EXISTS sesi (
            token       TEXT PRIMARY KEY,
            pengguna_id INTEGER NOT NULL REFERENCES pengguna (id) ON DELETE CASCADE,
            expires_at  TEXT NOT NULL,
            created_at  TEXT NOT NULL
        )
        SQL,
        'CREATE INDEX IF NOT EXISTS sesi_pengguna_idx ON sesi (pengguna_id)',
    ];

    foreach ($pernyataan as $sql) {
        $pdo->exec($sql);
    }
}
