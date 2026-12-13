# Apotek Sehat Sentosa — Sistem Arsip Resep Digital

Sistem pengarsipan digital foto/dokumen resep dokter berbasis kontainer (**Docker**), penyimpanan objek privat (**RustFS / S3**), dan jaringan privat terenkripsi (**Tailscale**) dengan penguncian firewall (**UFW**).

- **Repository Kelompok:** `https://github.com/mitarahmah198/apotek-resep-digital`
- **Port Aplikasi:** `8082` (hanya dapat diakses melalui antarmuka `tailscale0`)
- **Bucket Penyimpanan:** `resep-dokter` (Privat, struktur direktori `TAHUN/BULAN/nama-file`)

---

## 1. Runbook Instalasi dari Server Kosong (Ubuntu Server 22.04/24.04)

### A. Konfigurasi IP Statis (Netplan) & Firewall (UFW)
1. Atur IP statis pada `/etc/netplan/00-installer-config.yaml` (contoh IP `192.168.1.150/24`), lalu terapkan:
   ```bash
   sudo netplan apply