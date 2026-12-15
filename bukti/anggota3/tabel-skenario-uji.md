\# Tabel Skenario Uji - Anggota 3



| No | Skenario | Langkah | Hasil Diharapkan | Hasil Nyata | Bukti |

| :--- | :--- | :--- | :--- | :--- | :--- |

| 1 | Akses dari luar Tailscale | Matikan Tailscale di klien, jalankan `curl -I http://<IP-LOKAL-VM>:8082` | Gagal atau timeout | belum diuji | - |

| 2 | Akses dari dalam Tailscale | Nyalakan Tailscale, buka `http://<IP-TAILSCALE-VM>:8082` di browser | Aplikasi tampil normal | belum diuji | - |

| 3 | Putus-sambung Tailscale | Matikan lalu nyalakan Tailscale, refresh browser | Tidak terjangkau saat mati, normal saat nyala | belum diuji | - |

| 4 | Unggah dan unduh file kecil (laptop) | Unggah file \~500 KB, lalu unduh kembali | Berhasil | belum diuji | - |

| 5 | Unggah dan unduh file sedang (laptop) | Unggah file \~5 MB, lalu unduh kembali | Berhasil | belum diuji | - |

| 6 | Unggah dan unduh file besar (HP) | Unggah file \~25 MB lewat HP, lalu unduh kembali | Berhasil | belum diuji | - |

| 7 | Unggah file terlarang (.exe) | Unggah `payload.exe` | Ditolak dengan pesan error jelas | belum diuji | - |

| 8 | Unggah file terlarang (.mp4) | Unggah `video.mp4` | Ditolak dengan pesan error jelas | belum diuji | - |

| 9 | Struktur folder tahun/bulan | Buka bucket `resep-dokter` di konsol RustFS | Objek ada di `2026/12/` | belum diuji | - |

| 10 | Bucket privat | Buka URL langsung objek di jendela incognito tanpa login | AccessDenied | belum diuji | - |

| 11 | Restart container | `docker restart web-apotek rustfs-apotek` | Isi bucket tetap utuh | belum diuji | - |

| 12 | Down lalu up | `docker compose down \&\& docker compose up -d` | Isi bucket tetap utuh | belum diuji | - |

| 13 | Reboot server | `sudo reboot` pada VM | Isi bucket tetap utuh | belum diuji | - |

| 14 | Backup bucket | `mc mirror` dari bucket ke folder cadangan | Semua objek tersalin | belum diuji | - |

| 15 | Restore bucket | Hapus 1 objek, lalu `mc mirror` balik dari cadangan | Objek pulih | belum diuji | - |

