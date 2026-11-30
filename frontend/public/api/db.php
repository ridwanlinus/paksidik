<?php

declare(strict_types=1);

// Koneksi SQLite untuk API di hosting bersama.
// Berkas database sengaja disimpan di luar public_html agar tidak bisa diunduh.

/**
 * Lokasi berkas database. Bisa ditimpa lewat environment BPKB_DB.
 */
function lokasiDatabase(): string
{
    $dariEnv = getenv('BPKB_DB');
    if (is_string($dariEnv) && $dariEnv !== '') {
        return $dariEnv;
    }

    $home = getenv('HOME');
    if (!is_string($home) || $home === '') {
        // api/ -> lease/ -> public_html/ -> najco.id/ -> domains/ -> home
        $home = dirname(__DIR__, 5);
    }

    return rtrim($home, '/') . '/data_lease/bpkb.sqlite';
}

/**
 * Koneksi PDO bersama (satu per request). Skema dan akun admin pertama
 * disiapkan otomatis saat database baru dibuat.
 */
function db(): PDO
{
    static $pdo = null;
    if ($pdo instanceof PDO) {
        return $pdo;
    }

    $berkas = lokasiDatabase();
    $folder = dirname($berkas);
    if (!is_dir($folder)) {
        @mkdir($folder, 0750, true);
    }

    $pdo = new PDO('sqlite:' . $berkas, null, null, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    ]);
    $pdo->exec('PRAGMA journal_mode = WAL');
    $pdo->exec('PRAGMA foreign_keys = ON');

    // Skema dan akun admin dipastikan ada pada setiap request. Seluruh
    // pernyataan skema idempoten, dan database yang sempat setengah jadi
    // tetap bisa pulih.
    require_once __DIR__ . '/skema.php';
    jalankanSkema($pdo);
    siapkanAdmin($pdo);

    return $pdo;
}

/**
 * Membuat akun admin pertama bila tabel pengguna masih kosong,
 * memakai ADMIN_USERNAME / ADMIN_PASSWORD (default admin / admin123).
 */
function siapkanAdmin(PDO $pdo): void
{
    $jumlah = (int) $pdo->query('SELECT count(*) FROM pengguna')->fetchColumn();
    if ($jumlah > 0) {
        return;
    }

    $username = getenv('ADMIN_USERNAME');
    if (!is_string($username) || trim($username) === '') {
        $username = 'admin';
    }

    $sandi = getenv('ADMIN_PASSWORD');
    if (!is_string($sandi) || $sandi === '') {
        $sandi = 'admin123';
    }

    $stmt = $pdo->prepare('INSERT INTO pengguna (username, password_hash, created_at) VALUES (?, ?, ?)');
    $stmt->execute([trim($username), password_hash($sandi, PASSWORD_DEFAULT), gmdate('Y-m-d\TH:i:s\Z')]);
}
