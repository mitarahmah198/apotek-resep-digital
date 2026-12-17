\# Logbook Pengerjaan Tugas Besar — Kelompok 3 Paket A



| Tanggal | Nama Anggota | Yang Dikerjakan | Kendala \& Solusi | Nomor Commit |

| :--- | :--- | :--- | :--- | :--- |

| 2026-12-13 | Miftahul Rahmah (Anggota 2) | Inisialisasi folder `bukti/` dan template `LOGBOOK.md` | Perintah `touch` tidak dikenali di CMD Windows; diatasi dengan `type nul` dan file `.gitkeep` | `4894266` |

| 2026-12-13 | Miftahul Rahmah (Anggota 2) | Menghapus `.env` dari pelacakan Git, memperbarui `.gitignore`, serta membuat `.env.example` dengan `LISTEN\_HOST=0.0.0.0` dan `AWS\_ENDPOINT=http://rustfs:9000` | File `.env` awal telanjur ter-commit ke repository dan endpoint masih mengarah ke `localhost`; diatasi dengan `git rm --cached .env` | `a483fbe` |

| 2026-12-13 | Miftahul Rahmah (Anggota 2) | Memperbaiki `package.json`: mengubah entry point `server.mjs` menjadi `server.js` dan menambahkan dependensi `multer` | Aplikasi gagal dijalankan karena `server.mjs` tidak ditemukan dan `multer` belum terpasang di `dependencies` | `7ea8bcd` |

| 2026-12-13 | Miftahul Rahmah (Anggota 2) | Memperbaiki `server.js`: menyusun objek bucket per `TAHUN/BULAN/`, menaikkan batas unggahan ke `50 MB`, serta menambahkan validasi ekstensi/MIME file dan penanganan error HTTP 400 | Unggahan awal belum dikelompokkan per tahun/bulan, batas maksimal hanya 10 MB, dan belum ada filter tipe file di sisi server | `3a51520` |

| 2026-12-13 | Miftahul Rahmah (Anggota 2) | Membuat `.dockerignore` dan `Dockerfile` \*multi-stage\* dengan user non-root (`node`) serta instruksi `HEALTHCHECK` | Mencegah image berukuran besar dan menghindari eksekusi container sebagai root | `0fba030` |

| 2026-12-13 | Miftahul Rahmah (Anggota 2) | Membuat `docker-compose.yml` untuk layanan aplikasi, RustFS dengan \*named volume\*, serta container `init-bucket` untuk membuat bucket privat `resep-dokter` | Memastikan aplikasi menunggu status `service\_healthy` dari RustFS sebelum berjalan | `21e20d4` |

| 2026-12-13 | Miftahul Rahmah (Anggota 2) | Menyusun `README.md` berisi runbook instalasi dari server kosong, prosedur recovery, dan daftar 7 bug (sebelum → sesudah) | Blok kode markdown sempat terpotong saat disalin; diperbaiki dengan format indentasi standar | `7f38ba8` || 2026-12-15 | Ahmad Firdaus (Anggota 1) | Melakukan clone repository, menyiapkan direktori `bukti/`, dan sinkronisasi logbook kelompok | Sempat terkendala izin push repository; diselesaikan dengan konfigurasi kolaborator dan token autentikasi | `init-a1` |

| 2026-12-16 | Nayla Shahir (Anggota 3) | Menyiapkan Git (nama dan email), clone repository, serta membaca struktur repo dan LOGBOOK | Tidak ada kendala; pengujian utama menunggu VM (Anggota 1) dan aplikasi berjalan (Anggota 2) | `ac184b9` |

| 2026-12-16 | Ahmad Firdaus (Anggota 1) | Pembuatan VM Ubuntu Server (`Server-Apotek`) mode Bridged Adapter dan konfigurasi IP Statis Netplan (`192.168.1.150/24`) beserta bukti screenshot pasca-reboot | Muncul IP DHCP sekunder (`50-cloud-init.yaml`) dan peringatan izin akses file Netplan; diatasi dengan `chmod 600` dan `netplan apply` | `e0b3b91` |

| 2026-12-16 | Ahmad Firdaus (Anggota 1) | Konfigurasi Tailscale ACL (`tag:admin` & `tag:apoteker`), pemberian tag pada node VM, dan pembagian tautan akses ke tim serta asisten | Menu tag pada dashboard terbaru Tailscale berada pada opsi *Convert to tagged machine* | `feat(sec): tambah bukti konfigurasi tailscale acl` |

| 2026-12-16 | Ahmad Firdaus (Anggota 1) | Konfigurasi firewall UFW (`default deny incoming`, izinkan port `8082` khusus antarmuka `tailscale0` dan port `22/tcp`) serta dokumentasi log sebelum dan sesudah | - | `feat(sec): tambah log firewall ufw sebelum dan sesudah` |

| 2026-12-16 | Ahmad Firdaus (Anggota 1) | Instalasi Docker Engine, Docker Compose, dan Tailscale (`100.122.190.46`) pada VM Ubuntu Server serta pembuatan diagram arsitektur jaringan | Dialog interaktif `needrestart` sempat menahan proses instalasi Docker; diselesaikan dengan `DEBIAN_FRONTEND=noninteractive dpkg --configure -a` | `docs(arch): tambah diagram arsitektur jaringan` |

| 2026-12-16 | Nayla Shahir (Anggota 3) | Membuat template tabel skenario uji (15 skenario), template benchmark unggah, uji restart bertingkat, dan log backup/restore di `bukti/anggota3/`, serta menyiapkan file uji di laptop (di luar repo) | Perintah pembuatan file uji di PowerShell sempat terpotong saat ditempel; diulang per blok | `2dbdaaa`, `50ee784` |

| 2026-12-17 | Nayla Shahir (Anggota 3) | Menerima akses Tailscale ke VM `Server-Apotek`, uji ping dan SSH dari laptop (berhasil), serta cek `docker ps` di VM | Belum ada container yang berjalan di VM, jadi seluruh uji menunggu deploy aplikasi oleh Anggota 2 | `-` |

