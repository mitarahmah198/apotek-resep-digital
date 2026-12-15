\# Template Benchmark, Restart, dan Backup - Anggota 3



\## 1. Benchmark Waktu Unggah



| Ukuran File | Perangkat | Waktu Unggah (Network > Time) | Status | Bukti |

| :--- | :--- | :--- | :--- | :--- |

| 1 MB | Laptop | belum diuji | - | - |

| 10 MB | Laptop | belum diuji | - | - |

| 50 MB | Laptop | belum diuji | - | - |



\## 2. Uji Restart Bertingkat (isi bucket resep-dokter harus tetap utuh)



| Level | Perintah | Jumlah Objek Sebelum | Jumlah Objek Sesudah | Hasil | Bukti |

| :--- | :--- | :--- | :--- | :--- | :--- |

| 1 | `docker restart web-apotek rustfs-apotek` | belum diuji | belum diuji | - | - |

| 2 | `docker compose down \&\& docker compose up -d` | belum diuji | belum diuji | - | - |

| 3 | `sudo reboot` (VM) | belum diuji | belum diuji | - | - |



\## 3. Log Backup dan Restore



| Tahap | Perintah / Tindakan | Hasil | Bukti |

| :--- | :--- | :--- | :--- |

| Backup | `mc mirror` bucket ke folder cadangan | belum diuji | - |

| Simulasi kehilangan | Hapus 1 objek lewat konsol RustFS | belum diuji | - |

| Restore | `mc mirror` dari cadangan ke bucket | belum diuji | - |

| Verifikasi | Objek yang dihapus muncul kembali | belum diuji | - |

