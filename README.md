# 🎓 Lost & Found UB — Sistem Informasi Barang Hilang & Temuan Universitas Brawijaya

Purwarupa antarmuka web (*frontend*) sistem layanan terpadu pelaporan, pencarian, dan pengembalian barang hilang di lingkungan kampus Universitas Brawijaya. Sistem ini dirancang untuk menghubungkan mahasiswa, sivitas akademika penemu barang, dan petugas pos keamanan kampus secara terpusat dan terverifikasi.

---

## 📋 Informasi Akademik
* **Mata Kuliah:** Interaksi Manusia dan Komputer (Kelas A)
* **Program Studi:** Teknik Informatika — Fakultas Ilmu Komputer, Universitas Brawijaya
* **Dosen Pengampu:** Ir. Luthfi Fanani, S.Kom., M.Sc., M.T.
* **Desain Prototipe (Figma):** [Lihat Desain UI/UX di Figma](https://www.figma.com/design/n1RWD80kkNClriL6edXLSL/Untitled?node-id=0-1&t=8Ei7fX5wqz5GgNBc-1)

### Anggota Kelompok 6
| No | Nama Lengkap | NIM |
| :--- | :--- | :--- |
| 1 | Muhammad Zaki Mahfuzi | 255150200111005 |
| 2 | Khaizuran Dzaky Asfa | 255150200111007 |
| 3 | Taura Rahman Adilian | 255150207111010 |
| 4 | Ridho Alfarizi | 255150207111039 |

---

## ✨ Fitur Utama
* **Katalog & Pencarian Barang (`index.html`, `cari.html`):** Pencarian kata kunci secara *real-time* serta filter multi-kategori (Elektronik & Gadget, Dompet & Kartu/KTM, Kunci & Aksesoris, Botol Minum/Tumbler, Buku & Dokumen, Pakaian & Jaket) dan filter status verifikasi pos satpam.
* **Pelaporan Kehilangan & Temuan (`lapor-hilang.html`, `lapor-temuan.html`):** Formulir bertahap dengan validasi kolom wajib isi, pencatatan lokasi kejadian, serta pilihan status penitipan barang kepada petugas keamanan.
* **Detail Barang & Perlindungan Privasi (`detail.html`):** Penyamaran nomor identitas sensitif (*Privacy by Design*) pada katalog publik untuk mencegah klaim palsu.
* **Pengajuan & Pelacakan Klaim (`klaim.html`, `status-klaim.html`, `notifikasi.html`):** Mekanisme pembuktian kepemilikan menggunakan ciri khusus barang dan pemantauan progres verifikasi hingga penerbitan kode PIN pengambilan.
* **Penjadwalan & Bukti Serah Terima (`jadwal.html`, `selesai.html`):** Pemilihan titik pos keamanan dan slot waktu pengambilan fisik hingga penerbitan Bukti Tanda Terima Digital.
* **Manajemen Laporan & Bantuan (`laporan-saya.html`, `ubah-laporan.html`, `profil.html`, `bantuan.html`):** Pengelolaan status laporan aktif maupun arsip selesai, pengaturan profil mahasiswa, serta direktori kontak pos pengamanan UB.

---

## 🛠️ Teknologi yang Digunakan
* **HTML5:** Struktur semantik untuk 17 halaman antarmuka pengguna.
* **CSS3 (`style.css`):** Tata letak responsif berbasis *CSS Grid*, *Flexbox*, *CSS Custom Properties*, dan `@media queries` untuk kompatibilitas layar desktop maupun perangkat *mobile*.
* **JavaScript (`script.js`):** Manipulasi DOM dinamis untuk penyaringan katalog barang, validasi formulir interaktif, dialog *modal* konfirmasi, serta notifikasi *toast*.

---

## 🚀 Cara Menjalankan Proyek Secara Lokal
1. *Clone* atau unduh repositori ini ke komputer Anda:
   ```bash
   git clone [https://github.com/USERNAME-ANDA/NAMA-REPO-ANDA.git](https://github.com/USERNAME-ANDA/NAMA-REPO-ANDA.git)
