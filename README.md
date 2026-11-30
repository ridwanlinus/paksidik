# Gadai Cepat BPKB

Solusi Tepat Kebutuhan Anda — pinjaman dana tunai dengan jaminan BPKB serta pembelian unit baru.

Struktur:

- `frontend/` — Vue 3 + Vite
- `backend/` — Go 1.22+ (API), terhubung ke PostgreSQL 16+

## Menjalankan

Database (contoh):

```bash
createdb bpkb
```

Backend:

```bash
cd backend
cp .env.example .env   # lalu sesuaikan DATABASE_URL
go mod tidy
go run ./cmd/server
```

Konfigurasi dibaca dari `backend/.env` (variabel `DATABASE_URL`, `ADMIN_USERNAME`, `ADMIN_PASSWORD`, dan `SERVER_ADDR`). File `.env` tidak ikut ter-commit; hanya `.env.example` yang disertakan sebagai contoh. Variabel environment yang sudah di-set di shell akan menang atas nilai di `.env`.

Backend listen di `:8080` secara default; ubah lewat `SERVER_ADDR`. Folder `WEB_DIR` (default `web`) hanya dipakai bila ingin menyajikan `frontend/dist` langsung dari Go.

Frontend:

```bash
cd frontend
npm install
npm run dev
```

Halaman publik:

- http://localhost:5173 — beranda bertata letak pita (band) selebar layar: hero navy dengan kartu pencarian mobil putih, strip tiga layanan, bagian penjelasan tiga layanan (Solusi Dana Tunai, Kredit Mobil, Kredit Motor beserta poin ringkas dan tautan ke `/pembiayaan` atau katalog), band abu simulasi angsuran, bagian putih alur pengajuan 4 langkah, band abu "Mobil Populer Berdasarkan Tipe Body" (9 siluet tipe body dari CDN oto.com dalam kisi yang pas tanpa slider — MPV, SUV, Crossover, Hatchback, Sedan, Pickup, Van, Sport, Convertible — masing-masing menuju katalog terfilter), lalu dua bagian unit baru — "Pilih mobil impianmu" dan "Pilih motor impianmu" (kisi merek statis tanpa guliran dengan logo resmi tiap merek — 9 merek mobil teratas menurut popularitas penjualan (data wholesales Gaikindo 2025) plus tautan "Lihat semua brand mobil", 9 merek motor teratas menurut popularitas penjualan (data AISI 2025 untuk empat besar) plus tautan "Lihat semua brand motor" (berkas PNG di `frontend/public/merek/`, dipetakan di komponen `frontend/src/components/PilihUnit.vue`; logo Honda dan Suzuki dibedakan untuk mobil dan motor); bagian motor juga didahului band abu "Motor Populer Berdasarkan Tipe Motor" (9 siluet tipe motor dari CDN oto.com — Matic, Bebek, Sport, Naked, Trail, Adventure, Cruiser, Touring, Big Bike — masing-masing menuju katalog terfilter), sehingga kisi logo merek tidak lagi memuat kartu jenis; komponen `frontend/src/components/PilihUnit.vue`), disusul dua bagian "6 Mobil Terpopuler Saat Ini" dan "6 Motor Terpopuler Saat Ini" (kartu bergambar dari CDN oto.com, pilihan warna yang mengganti foto, harga OTR, dan CTA ke formulir pengajuan unit baru berisi unit + warna terpilih; data 12 unit di `frontend/src/populer.js`, komponen `frontend/src/components/UnitPopuler.vue`) — dan ditutup tiga artikel terbaru. Palet mengikuti referensi selectcarleasing.co.uk: navy `#002b49` (utama), emas `#866b20` (aksen CTA; versi gelap `#7a6320` untuk teks, keduanya lolos kontras WCAG AA dengan teks putih), biru `#025fa0` (tautan), abu `#f2f4f6` (latar pita); token warna ada di `:root` `frontend/src/App.vue` (komponen bersama `frontend/src/components/SimulasiAngsuran.vue`, juga dipakai di `/pembiayaan`)
- `/layanan` — halaman pilihan layanan (kategori + jenis kendaraan); tombol "Ajukan Pinjaman Sekarang" di beranda menuju halaman ini
- `/pembiayaan` — halaman layanan "Dana Tunai"; menu utama hanya berisi Beranda, Unit Baru, dan Artikel, jadi halaman ini dijangkau dari kartu "Solusi Dana Tunai" di beranda, tautan kalkulator, dan footer: penjelasan pinjaman dana tunai jaminan BPKB, pilihan pinjaman BPKB motor/mobil ber-CTA "Ajukan Sekarang", alur pengajuan, syarat dokumen, FAQ (dengan data terstruktur FAQPage), dan simulasi angsuran. Simulasi memakai skema bunga flat yang dikalibrasi ke tabel referensi angsuran pasar: angsuran = (dana + bunga flat + biaya) / tenor. Pilihan jaminan motor (Rp3–20 jt, tenor 11/17/23/29/35 bulan) dan mobil (Rp25–200 jt, tenor 11/23/35/47 bulan), masing-masing dengan bunga flat per bulan dan biaya tetap (administrasi, fidusia, asuransi) tersendiri, plus tombol kirim hasil ke WhatsApp. Selisih terhadap baris tabel acuan ≤ 2,5% motor dan ≤ 2,2% mobil (baris 115 jt tabel acuan tampak salah cetak sehingga deviasinya 3,8%). Tarif diatur array `JAMINAN` di `frontend/src/components/SimulasiAngsuran.vue`
- `/unit-baru` — katalog unit baru dengan tab **Mobil** (257 model, 20 merek, jenis MPV/SUV/crossover/hatchback/sedan/pickup/van/sport/convertible; data di `frontend/src/mobil.js`) dan **Motor** (227 model, 21 merek, jenis matic/bebek/sport/naked/trail/adventure/cruiser/touring/big bike; data di `frontend/src/motor.js`), lengkap dengan filter merek, pencarian model, harga OTR Jakarta, dan 12 model per halaman. Filter merek dan jenis bisa dibuka langsung lewat URL (`?jenis=mobil&merek=Toyota`, `?jenis=motor&kategori=trail`), dipakai tautan dari beranda. Kartu motor menampilkan tipe pengereman **ABS**, **Non-ABS**, atau **ABS / Non-ABS** (data di `frontend/src/rem.js`). Foto model beserta pilihan warna diambil langsung dari CDN oto.com (tanpa menyimpan gambar di repo; URL-nya di `frontend/src/gambar.js`). Tampilan kartu katalog mengikuti kartu "Terpopuler" di beranda: foto 3:2 utuh berlatar putih, label merek emas, label "Pilihan warna" dengan swatch ringkas, harga, satu tombol emas "Ajukan unit ini", dan tautan "Tanya harga via WhatsApp" di bawahnya
- `/cari` — pencarian situs (`?q=`): menelusuri katalog unit baru (mobil & motor) dan artikel sekaligus, dengan tautan "Lihat semua di katalog/artikel" yang membawa kata kunci. Kotak pencarian di hero beranda dan menu "Cari" mengarah ke halaman ini; halaman diberi `noindex`.
- `/artikel` — daftar artikel seputar gadai BPKB, unit baru, dan otomotif; halaman detail di `/artikel/{slug}`. Metadata di `frontend/src/artikel/daftar.js` (dibuat otomatis dari `frontend/src/artikel/isi/*.js`)
- `/ajukan/{kategori}/{jenis}` — halaman form untuk pilihan tersebut, mis. `/ajukan/bpkb/motor`, `/ajukan/unit_baru/mobil` (URL tidak dikenal dialihkan ke beranda)

Papan CRM ada di http://localhost:5173/administrator dan wajib login.

## Autentikasi administrator

- Halaman login: `/administrator/login`. Belum punya sesi → diarahkan ke sini.
- Akun pertama dibuat otomatis saat server start bila tabel `pengguna` kosong, memakai `ADMIN_USERNAME` / `ADMIN_PASSWORD` dari `backend/.env`. Default: `admin` / `admin123` (server menulis peringatan di log — ganti segera).
- Sesi disimpan di tabel `sesi` dan cookie `sesi_bpkb` (httpOnly, SameSite=Lax, berlaku 12 jam). Password di-hash dengan bcrypt.
- Endpoint baca/ubah pengajuan (`GET /api/pengajuan`, `PATCH /api/pengajuan/{id}`) menolak request tanpa sesi dengan `401`. Form publik `POST /api/pengajuan` tetap terbuka.
- Ganti password: perbarui `ADMIN_PASSWORD`, hapus akun lama lalu restart server:
  ```bash
  psql -d bpkb -c "DELETE FROM pengguna;"
  ```

## Alur pengajuan

Pemilihan layanan dilakukan di level halaman, bukan di dalam form: halaman `/layanan` menampilkan dua kartu layanan dan tiap kartu punya pilihan Motor / Mobil yang membuka halaman form tersendiri. Form hanya meminta data pemohon (nama, telepon, catatan), dan tautan "Ubah" di form kembali ke `/layanan`.

Dua kategori, masing-masing dengan jenis kendaraan motor atau mobil:

| Kategori     | Jenis kendaraan | Keterangan              |
| ------------ | --------------- | ----------------------- |
| `bpkb`       | `motor`, `mobil`| pencairan dana tunai    |
| `unit_baru`  | `motor`, `mobil`| pengajuan unit kendaraan|

Setelah pengajuan tersimpan, halaman otomatis mengalihkan ke WhatsApp **0895-3756-47302** (`wa.me/62895375647302`) dengan pesan berisi nomor pengajuan, kategori, jenis kendaraan, nama, telepon, dan catatan. Nomor tujuan diatur lewat konstanta `WA_NUMBER` di `frontend/src/layanan.js` (dipakai form, tombol "Simulasi Pinjaman", dan pencarian mobil di beranda); daftar layanan yang tampil di beranda juga ada di sana.

Data disimpan di tabel `pengajuan`. Skema ada di `backend/cmd/server/schema.sql` dan dijalankan otomatis saat server start (idempoten).

## Arsitektur

Produksi berjalan di hosting bersama `lease.najco.id` (Apache + PHP): hasil `npm run build` diunggah ke `domains/najco.id/public_html/lease`, dan API dilayani skrip PHP di `frontend/public/api/` (ikut ter-build ke `dist/api/`). Backend Go hanya acuan pengembangan lokal.

- `frontend/public/.htaccess` mengarahkan `/api/...` ke `api/index.php`; berkas pustaka (`db.php`, `skema.php`, `init.php`) ditolak akses langsung.
- Database SQLite disimpan di luar `public_html` (`~/data_lease/bpkb.sqlite`, bisa diubah lewat environment `BPKB_DB`).
- Akun admin pertama dibuat otomatis saat database baru terbentuk, atau manual: `php api/init.php <username> <password>`.
- Pengembangan lokal: `npm run dev` (Vite di 5173) mem-proxy `/api` ke `localhost:8080` milik backend Go. `go run ./cmd/server` dengan `WEB_DIR=../frontend/dist` juga bisa menyajikan semuanya dari satu proses.

## Deploy

Seluruh isi `frontend/dist/` adalah hasil akhir yang harus berada di docroot hosting (`domains/najco.id/public_html/lease`). Ada dua cara:

- Lewat SSH: `cd frontend && npm run deploy` — build lalu `rsync` ke server (port 65002, kunci `deploy_keys/lease_najco_deploy`).
- Tanpa SSH (hPanel File Manager): build dulu, lalu kemas isi `dist/` dan ekstrak di docroot:
  ```bash
  cd frontend && npm run build
  cd dist && zip -qr ../../lease-dist.zip .
  ```
  Pakai `cd dist` sebelum zip (bukan `zip -r dist`) agar `index.html`, `assets/`, dan `api/` langsung berada di root docroot. Pastikan juga `.htaccess` ikut terunggah — File Manager kadang menyembunyikan berkas titik.

### Cermin di Vercel

`vercel.json` di akar repo membuat <https://gadaicepatbpkb.vercel.app> menyajikan isi yang sama dengan `lease.najco.id`: build dijalankan dari `frontend/` (hasil `dist/`), rute SPA jatuh ke `index.html` seperti `.htaccess`, dan `/api/*` diteruskan ke `https://lease.najco.id/api/*` karena hosting Vercel tidak menjalankan PHP — jadi form pengajuan dan CRM memakai database yang sama dengan produksi. Berkas PHP tidak ikut disajikan sebagai teks biasa. Proyek Vercel harus memakai **Root Directory** akar repo (`./`); bila diarahkan ke `frontend/`, `frontend/vercel.json` yang berlaku dengan isi setara.

## CRM kanban

Tahapan pipeline ada di kolom `status`: `baru` → `verifikasi` → `disetujui` / `ditolak`.

- Desktop: geser kartu ke kolom lain (drag & drop).
- HP/sentuh: ubah lewat pilihan status di bagian bawah kartu.
- Ada kotak pencarian (nama, telepon, catatan) dan penghitung kartu per kolom.
- Perubahan status bersifat optimistis; bila server menolak, kartu kembali ke kolom semula dan pesan galat ditampilkan.

Endpoint:

- `GET /api/health` — status server + database
- `POST /api/auth/login` — body `username`, `password`; memasang cookie sesi, `401` bila salah
- `POST /api/auth/logout` — hapus sesi + cookie
- `GET /api/auth/me` — pengguna yang sedang login (`401` bila belum)
- `POST /api/pengajuan` — buat pengajuan. Body: `kategori`, `jenis_kendaraan`, `nama_pemohon`, `no_telepon`, `catatan` (opsional). Mengembalikan `201` beserta data pengajuan, atau `400` bila validasi gagal.
- `GET /api/pengajuan` — 200 pengajuan terbaru (terbaru dulu)
- `PATCH /api/pengajuan/{id}` — ubah status. Body: `{"status":"verifikasi"}` (`baru`, `verifikasi`, `disetujui`, `ditolak`). Balasan `200` berisi data terbaru, `400` status tidak valid, `404` id tidak ditemukan.

Contoh:

```bash
curl -X POST http://localhost:8080/api/pengajuan \
  -H 'Content-Type: application/json' \
  -d '{"kategori":"bpkb","jenis_kendaraan":"motor","nama_pemohon":"Budi","no_telepon":"081234567890"}'
```
