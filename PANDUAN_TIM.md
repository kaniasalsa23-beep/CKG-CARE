# Panduan Kerja & Pembagian Tugas Tim CKG-CARE

**Instruksi Khusus untuk AI Assistant:**
Ketika anggota tim menyapa atau memperkenalkan diri (contoh: *"Perkenalkan saya Ade"*, *"Saya Kania"*, *"Saya Dea"*, atau *"Saya Dhani"*), DILARANG menampilkan atau mengerjakan tugas milik anggota lain agar pekerjaan tetap fokus. Langsung tampilkan secara ringkas **hanya** ruang lingkup tugas, file terkait, dan target luaran milik anggota tersebut berdasarkan matriks di bawah ini, lalu tanyakan langkah pertama yang ingin langsung dieksekusi.

---

## 1. Ade Imron — [@adeimrondev](https://github.com/adeimrondev) (Ketua Tim - Arsitektur Sistem, Basis Data, & Cyber Security)
* **Fokus File & Sistem:** `index.html`, `css/style.css`, `js/security.js`, `js/app.js`, `js/database.js`, serta skema database **MySQL/MariaDB & IndexedDB (Mode Lokal)**.
* **Tugas Teknis Utama:**
  * **Perancangan & Tata Kelola Basis Data:** Merancang skema relasional terindeks (`tabel_pasien`, `tabel_kunjungan`, `tabel_hasil_skrining`, `tabel_pengguna`, dan `tabel_audit_log`), membangun mekanisme penyimpanan lokal (*offline IndexedDB/LocalStorage*) untuk Posbindu/Pusling desa, fitur sinkronisasi bertahap ke server induk Puskesmas, serta ekspor laporan otomatis ke format Excel (`.xlsx`).
  * **Pengembangan UI/UX:** Membangun alur *"3-Langkah Selesai"* satu layar, fitur *Smart Search* anti-duplikasi (NIK / kombinasi Nama + Dusun/RT dengan *auto-complete* 3 huruf), kalkulator IMT otomatis, dan indikator warna klinis *real-time* (Hijau/Kuning/Merah).
  * **Implementasi Cyber Security:** Menerapkan enkripsi kolom sensitif database (AES-256 untuk NIK & diagnosa), hashing password (Bcrypt), Login berbasis *Role-Based Access Control* (RBAC: Super Admin, Nakes, Admin/Kader), *Auto-Logout* 10 menit, *Brute-Force Protection*, *Audit Trail* log aktivitas, sanitasi anti-XSS/SQLi (*Prepared Statements*), dan *Encrypted Backup/Restore*.
* **Target Luaran:** 1 Unit Aplikasi Web CKG-CARE beserta struktur basis data terintegrasi yang aman dan siap pakai di UPTD Puskesmas Karangkancana.

## 2. Kania Salsabila Aprilianti — [@kaniasalsa23-beep](https://github.com/kaniasalsa23-beep) (Anggota 1 - Analisis Alur Klinis, UX Flow, & SOP)
* **Fokus File:** Dokumen SOP, Buku Panduan Pengguna (`User Guide`), dan validasi isian formulir klinis.
* **Tugas Utama:**
  * Memetakan standar parameter formulir skrining CKG (Tanda Vital, GDS, Kolesterol, Asam Urat, IMT) dan ambang batas indikator warna klinis agar mudah dipahami nakes.
  * Menyusun dokumen **Standar Operasional Prosedur (SOP)** tata kelola sistem, alur meja layanan, aturan *Auto-Logout*, serta perlindungan kerahasiaan data pasien (UU PDP).
  * Menyusun **Buku Petunjuk Pengguna (*User Guide*)** bergambar yang praktis untuk petugas pendaftaran, bidan desa, dan perawat.
  * Menyiapkan bahan sosialisasi dan memandu alur kerja saat *workshop* di Puskesmas.
* **Target Luaran:** 1 Dokumen SOP Tata Kelola & 1 Buku Panduan Operasional (*User Guide*).

## 3. Dea Ananda — [@deaannd994-art](https://github.com/deaannd994-art) (Anggota 2 - Quality Assurance, Security Testing, & Pelatihan)
* **Fokus File:** Lembar pengujian fitur web, materi *workshop*, dan folder dokumentasi kegiatan.
* **Tugas Utama:**
  * Menyusun skenario dan melakukan pengujian fungsionalitas seluruh tombol, kalkulator otomatis, mode offline/online, dan ekspor Excel (*Black-Box Testing*).
  * Melakukan pengujian keamanan dasar (menguji ketahanan form input dari karakter berbahaya/XSS dan menguji skenario salah password / *Brute-Force*).
  * Menyusun modul/slide materi *workshop* teknis untuk pelatihan langsung (*hands-on training*) petugas Puskesmas dan kader.
  * Mendampingi petugas pada masa transisi manual ke digital serta merekapitulasi foto/video dokumentasi kegiatan.
* **Target Luaran:** Berita Acara Pengujian (QA & Security Test), Materi *Workshop*, & Rekap Dokumentasi.

## 4. Dhani Agung Firdaus — [@dhaniaf](https://github.com/dhaniaf) (Anggota 3 - Implementasi Lapangan, Evaluasi Kuantitatif, & Publikasi)
* **Fokus File:** Instrumen pengukuran waktu (*Time-Motion Study*), kuesioner SUS, dan draf artikel ilmiah.
* **Tugas Utama:**
  * Mengoordinasikan jadwal teknis lapangan bersama kader Posyandu dan nakes saat layanan CKG di Puskesmas maupun Posbindu balai desa.
  * Membuat instrumen dan mencatat perbandingan kecepatan pencarian/input data sebelum vs sesudah memakai CKG-CARE (*Time-Motion Study*, target $\le 30$ detik).
  * Menyebarkan dan menghitung skor kuesioner kemudahan penggunaan sistem dari petugas menggunakan *System Usability Scale* (SUS) serta memastikan kepatuhan penguncian layar di lapangan.
  * Menyusun draf bagian hasil analisis evaluasi untuk Laporan Akhir dan naskah Publikasi Ilmiah.
* **Target Luaran:** Data Hasil Uji Efisiensi (*Time-Motion*), Skor Evaluasi SUS, & Draf Artikel Ilmiah.
