<?php

declare(strict_types=1);

// Router + seluruh endpoint API. Perilaku dan nama field sama dengan
// backend Go (backend/cmd/server), supaya frontend tidak perlu diubah.

require_once __DIR__ . '/db.php';

const NAMA_COOKIE_SESI = 'sesi_bpkb';
const UMUR_SESI_DETIK = 12 * 60 * 60;

function tulisJson(int $kode, mixed $data): never
{
    http_response_code($kode);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function tulisError(int $kode, string $pesan): never
{
    tulisJson($kode, ['error' => $pesan]);
}

/** Membaca body JSON; menghentikan request bila tidak valid. */
function bacaJson(): array
{
    $mentah = file_get_contents('php://input');
    if (!is_string($mentah) || trim($mentah) === '') {
        tulisError(400, 'format JSON tidak valid');
    }

    $data = json_decode($mentah, true);
    if (!is_array($data)) {
        tulisError(400, 'format JSON tidak valid');
    }

    return $data;
}

/** Mengambil nilai teks yang sudah di-trim dari array masukan. */
function teks(array $data, string $kunci): string
{
    $nilai = $data[$kunci] ?? '';
    return is_string($nilai) ? trim($nilai) : '';
}

function sekarangIso(): string
{
    return gmdate('Y-m-d\TH:i:s\Z');
}

/** Menyeragamkan satu baris pengajuan agar sama dengan bentuk JSON versi Go. */
function barisPengajuan(array $baris): array
{
    return [
        'id' => (int) $baris['id'],
        'kategori' => $baris['kategori'],
        'jenis_kendaraan' => $baris['jenis_kendaraan'],
        'nama_pemohon' => $baris['nama_pemohon'],
        'no_telepon' => $baris['no_telepon'],
        'catatan' => $baris['catatan'],
        'status' => $baris['status'],
        'created_at' => $baris['created_at'],
        'updated_at' => $baris['updated_at'],
    ];
}

/** Menolak request tanpa sesi valid; mengembalikan pengguna yang login. */
function penggunaLogin(): array
{
    $token = $_COOKIE[NAMA_COOKIE_SESI] ?? '';
    if (!is_string($token) || $token === '') {
        tulisError(401, 'belum login');
    }

    $stmt = db()->prepare(
        'SELECT p.id, p.username
           FROM sesi s
           JOIN pengguna p ON p.id = s.pengguna_id
          WHERE s.token = ? AND s.expires_at > ?'
    );
    $stmt->execute([$token, sekarangIso()]);
    $pengguna = $stmt->fetch();

    if (!$pengguna) {
        tulisError(401, 'sesi tidak valid atau kedaluwarsa');
    }

    return ['id' => (int) $pengguna['id'], 'username' => $pengguna['username']];
}

$metode = strtoupper($_SERVER['REQUEST_METHOD'] ?? 'GET');

$jalur = parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH);
$jalur = is_string($jalur) ? $jalur : '/';

$posisi = strpos($jalur, '/api');
$rute = $posisi === false ? '' : substr($jalur, $posisi + 4);
$rute = '/' . trim($rute, '/');

try {
    // Status server + database.
    if ($rute === '/health' && $metode === 'GET') {
        try {
            db()->query('SELECT 1');
        } catch (Throwable $e) {
            error_log('health gagal: ' . $e->getMessage());
            tulisJson(503, ['status' => 'db_error']);
        }
        tulisJson(200, ['status' => 'ok']);
    }

    // Publik: form pengajuan dari pelanggan.
    if ($rute === '/pengajuan' && $metode === 'POST') {
        $masuk = bacaJson();
        $kategori = teks($masuk, 'kategori');
        $jenis = teks($masuk, 'jenis_kendaraan');
        $nama = teks($masuk, 'nama_pemohon');
        $telepon = teks($masuk, 'no_telepon');
        $catatan = teks($masuk, 'catatan');

        if (!in_array($kategori, ['bpkb', 'unit_baru'], true)) {
            tulisError(400, 'kategori harus bpkb atau unit_baru');
        }
        if (!in_array($jenis, ['motor', 'mobil'], true)) {
            tulisError(400, 'jenis_kendaraan harus motor atau mobil');
        }
        if ($nama === '') {
            tulisError(400, 'nama_pemohon wajib diisi');
        }
        if ($telepon === '') {
            tulisError(400, 'no_telepon wajib diisi');
        }

        $waktu = sekarangIso();
        $stmt = db()->prepare(
            'INSERT INTO pengajuan
                (kategori, jenis_kendaraan, nama_pemohon, no_telepon, catatan, status, created_at, updated_at)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?)'
        );
        $stmt->execute([$kategori, $jenis, $nama, $telepon, $catatan, 'baru', $waktu, $waktu]);

        $ambil = db()->prepare('SELECT * FROM pengajuan WHERE id = ?');
        $ambil->execute([(int) db()->lastInsertId()]);

        tulisJson(201, barisPengajuan($ambil->fetch()));
    }

    // Autentikasi area administrator.
    if ($rute === '/auth/login' && $metode === 'POST') {
        $masuk = bacaJson();
        $username = teks($masuk, 'username');
        $sandi = isset($masuk['password']) && is_string($masuk['password']) ? $masuk['password'] : '';

        if ($username === '' || $sandi === '') {
            tulisError(400, 'username dan password wajib diisi');
        }

        $stmt = db()->prepare('SELECT id, username, password_hash FROM pengguna WHERE lower(username) = lower(?)');
        $stmt->execute([$username]);
        $pengguna = $stmt->fetch();

        if (!$pengguna || !password_verify($sandi, $pengguna['password_hash'])) {
            tulisError(401, 'username atau password salah');
        }

        $token = bin2hex(random_bytes(32));
        $kedaluwarsa = time() + UMUR_SESI_DETIK;

        $stmt = db()->prepare('INSERT INTO sesi (token, pengguna_id, expires_at, created_at) VALUES (?, ?, ?, ?)');
        $stmt->execute([$token, (int) $pengguna['id'], gmdate('Y-m-d\TH:i:s\Z', $kedaluwarsa), sekarangIso()]);

        setcookie(NAMA_COOKIE_SESI, $token, [
            'expires' => $kedaluwarsa,
            'path' => '/',
            'secure' => !empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off',
            'httponly' => true,
            'samesite' => 'Lax',
        ]);

        tulisJson(200, ['id' => (int) $pengguna['id'], 'username' => $pengguna['username']]);
    }

    if ($rute === '/auth/logout' && $metode === 'POST') {
        $token = $_COOKIE[NAMA_COOKIE_SESI] ?? '';
        if (is_string($token) && $token !== '') {
            $stmt = db()->prepare('DELETE FROM sesi WHERE token = ?');
            $stmt->execute([$token]);
        }

        setcookie(NAMA_COOKIE_SESI, '', [
            'expires' => time() - 3600,
            'path' => '/',
            'httponly' => true,
            'samesite' => 'Lax',
        ]);

        tulisJson(200, ['status' => 'logout']);
    }

    if ($rute === '/auth/me' && $metode === 'GET') {
        tulisJson(200, penggunaLogin());
    }

    // Wajib login: papan kanban CRM.
    if ($rute === '/pengajuan' && $metode === 'GET') {
        penggunaLogin();

        $rows = db()->query(
            'SELECT * FROM pengajuan ORDER BY created_at DESC, id DESC LIMIT 200'
        )->fetchAll();

        tulisJson(200, array_map('barisPengajuan', $rows));
    }

    if (preg_match('#^/pengajuan/(\d+)$#', $rute, $cocok) === 1 && $metode === 'PATCH') {
        penggunaLogin();

        $id = (int) $cocok[1];
        if ($id <= 0) {
            tulisError(400, 'id pengajuan tidak valid');
        }

        $masuk = bacaJson();
        $status = teks($masuk, 'status');
        if (!in_array($status, ['baru', 'verifikasi', 'disetujui', 'ditolak'], true)) {
            tulisError(400, 'status harus baru, verifikasi, disetujui, atau ditolak');
        }

        $stmt = db()->prepare('UPDATE pengajuan SET status = ?, updated_at = ? WHERE id = ?');
        $stmt->execute([$status, sekarangIso(), $id]);

        $ambil = db()->prepare('SELECT * FROM pengajuan WHERE id = ?');
        $ambil->execute([$id]);
        $baris = $ambil->fetch();

        if (!$baris) {
            tulisError(404, 'pengajuan tidak ditemukan');
        }

        tulisJson(200, barisPengajuan($baris));
    }

    tulisError(404, 'endpoint tidak ditemukan');
} catch (Throwable $e) {
    error_log('api error: ' . $e->getMessage());
    tulisError(500, 'gagal memproses permintaan');
}
