# Apotek Sehat Sentosa — Sistem Arsip Resep Digital

Sistem pengarsipan digital foto/dokumen resep dokter berbasis kontainer (**Docker**), penyimpanan objek privat (**RustFS / S3**), dan jaringan privat terenkripsi (**Tailscale**) dengan penguncian firewall (**UFW**).

- **Repository Kelompok:** `https://github.com/mitarahmah198/apotek-resep-digital`
- **Port Aplikasi:** `8082` (hanya dapat diakses melalui antarmuka `tailscale0`)
- **Bucket Penyimpanan:** `resep-dokter` (Privat, struktur direktori `TAHUN/BULAN/nama-file`)

---

## 1. Runbook Instalasi dari Server Kosong (Ubuntu Server 22.04/24.04)

### A. Konfigurasi IP Statis (Netplan) & Firewall (UFW)
1. Atur IP statis pada `/etc/netplan/00-installer-config.yaml` (contoh IP `192.168.1.150/24`), lalu terapkan:

       sudo netplan apply

2. Install paket dasar, Docker, dan Tailscale:

       sudo apt update && sudo apt install -y curl git ufw
       curl -fsSL https://get.docker.com | sh
       sudo usermod -aG docker $USER && newgrp docker
       curl -fsSL https://tailscale.com/install.sh | sh
       sudo tailscale up

3. Kunci akses jaringan menggunakan UFW agar port `8082` hanya terbuka melalui antarmuka `tailscale0`:

       sudo ufw default deny incoming
       sudo ufw default allow outgoing
       sudo ufw allow ssh
       sudo ufw allow in on tailscale0 to any port 8082
       sudo ufw enable

### B. Deployment Aplikasi & RustFS (Docker Compose)
1. Clone repository kelompok dan siapkan berkas konfigurasi `.env`:

       git clone https://github.com/mitarahmah198/apotek-resep-digital.git
       cd apotek-resep-digital
       cp .env.example .env

2. Sesuaikan nilai kredensial pada `.env` jika diperlukan, lalu jalankan seluruh layanan:

       docker compose up -d --build

3. Verifikasi status container (pastikan `rustfs-apotek` dan `web-apotek` berstatus `Up (healthy)`):

       docker ps

4. Akses aplikasi melalui perangkat klien yang terhubung ke jaringan Tailscale pada alamat `http://<IP-TAILSCALE-SERVER>:8082`.

---

## 2. Prosedur Menghentikan & Memulihkan Layanan (Stop & Recovery)

### Menghentikan & Menjalankan Kembali Layanan
- Menghentikan layanan tanpa menghapus data volume:

      docker compose down

- Menjalankan kembali layanan:

      docker compose up -d

### Pemulihan Data (Backup & Restore Bucket)
- Membuat cadangan isi bucket `resep-dokter` ke direktori lokal `~/backup-resep`:

      docker run --rm --network host -v ~/backup-resep:/backup minio/mc sh -c "mc alias set local http://127.0.0.1:9000 rustfs_admin rustfs_secret && mc mirror local/resep-dokter /backup"

- Memulihkan data dari `~/backup-resep` ke bucket `resep-dokter`:

      docker run --rm --network host -v ~/backup-resep:/backup minio/mc sh -c "mc alias set local http://127.0.0.1:9000 rustfs_admin rustfs_secret && mc mirror /backup local/resep-dokter"

---

## 3. Daftar Bug yang Diperbaiki (Sebelum → Sesudah)

| No | Berkas | Gejala Error | Penyebab | Perbaikan | Kode Sebelum → Sesudah |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | `package.json` | Gagal dijalankan (`Cannot find module '/app/server.mjs'`) | `main` & `scripts.start` menunjuk ke `server.mjs` | Diubah menjadi `server.js` | `"main": "server.mjs"` → `"main": "server.js"` |
| 2 | `package.json` | Crash saat dijalankan (`Cannot find module 'multer'`) | Modul `multer` belum terdaftar di `dependencies` | Menambahkan `"multer": "^1.4.5-lts.1"` | Tambah `"multer": "^1.4.5-lts.1"` di `dependencies` |
| 3 | `.env` & `.gitignore` | Kredensial terekspos di Git & aplikasi tidak bisa diakses dari luar container | `.env` ter-commit ke repo & `LISTEN_HOST=127.0.0.1` | Menghapus `.env` dari Git (`git rm --cached`), membuat `.env.example`, dan set `LISTEN_HOST=0.0.0.0` | `LISTEN_HOST=127.0.0.1` → `LISTEN_HOST=0.0.0.0` |
| 4 | `.env.example` | Gagal terhubung ke RustFS (`ECONNREFUSED 127.0.0.1:9000`) | Endpoint S3 masih memakai `localhost` | Diubah ke nama layanan container `http://rustfs:9000` | `AWS_ENDPOINT=http://localhost:9000` → `AWS_ENDPOINT=http://rustfs:9000` |
| 5 | `server.js` | Unggahan >10 MB gagal & berkas berbahaya (`.exe`/`.mp4`) lolos | Batas `10 MB` dan belum ada `fileFilter` di backend | Dinaikkan ke `50 MB` dan ditambah `fileFilter` ekstensi & MIME gambar/PDF | `limits: { fileSize: 10 * 1024 * 1024 }` → `limits: { fileSize: 50 * 1024 * 1024 }, fileFilter: ...` |
| 6 | `server.js` | Objek tersimpan di `resep/<kode>/...`, bukan per tahun/bulan | Prefix key di-hardcode `'resep/'` | Mengubah format key menjadi `TAHUN/BULAN/<kode>~...` | `` `resep/${kode}/...` `` → `` `${tahun}/${bulan}/${kode}~...` `` |
| 7 | `server.js` | Penolakan unggahan tidak mengembalikan pesan terstruktur | `upload.single()` tanpa callback error | Membungkus `upload.single()` dengan callback HTTP `400` beserta pesan penolakan | `upload.single('berkas'), async (req, res)` → `upload.single('berkas')(req, res, async (err) => ...)` |