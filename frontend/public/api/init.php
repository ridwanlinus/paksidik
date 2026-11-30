<?php

declare(strict_types=1);

// Skrip CLI untuk menyiapkan database dan akun admin.
//
//   php api/init.php                 # pakai ADMIN_USERNAME / ADMIN_PASSWORD atau default
//   php api/init.php <username> <password>

if (PHP_SAPI !== 'cli') {
    http_response_code(403);
    exit("Hanya bisa dijalankan dari CLI.\n");
}

require_once __DIR__ . '/db.php';
require_once __DIR__ . '/skema.php';

$pdo = db();
jalankanSkema($pdo);

$username = $argv[1] ?? '';
$sandi = $argv[2] ?? '';

if ($username === '' || $sandi === '') {
    siapkanAdmin($pdo);

    $jumlah = (int) $pdo->query('SELECT count(*) FROM pengguna')->fetchColumn();
    echo $jumlah > 0
        ? "Database siap. {$jumlah} akun pengguna terdaftar.\n"
        : "Database siap, tetapi akun admin belum dibuat.\n";
    exit(0);
}

if ($sandi === 'admin123') {
    echo "Peringatan: password masih default, segera ganti.\n";
}

$hash = password_hash($sandi, PASSWORD_DEFAULT);

$stmt = $pdo->prepare('SELECT id FROM pengguna WHERE lower(username) = lower(?)');
$stmt->execute([$username]);

if ($stmt->fetch()) {
    $ubah = $pdo->prepare('UPDATE pengguna SET password_hash = ? WHERE lower(username) = lower(?)');
    $ubah->execute([$hash, $username]);
    echo "Password akun {$username} diperbarui.\n";
} else {
    $buat = $pdo->prepare('INSERT INTO pengguna (username, password_hash, created_at) VALUES (?, ?, ?)');
    $buat->execute([$username, $hash, gmdate('Y-m-d\TH:i:s\Z')]);
    echo "Akun {$username} dibuat.\n";
}
