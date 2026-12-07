<div align="center">

<img src="assets/logo-puskesmas.png" alt="Logo UPTD Puskesmas Karangkancana" width="160" />

# 🏥 CKG-CARE
### Sistem Digitalisasi Pencatatan & Pengelolaan Riwayat Cek Kesehatan Gratis (CKG)
**UPTD Puskesmas Karangkancana — Kabupaten Kuningan, Jawa Barat**

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-0D9488?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![JavaScript](https://img.shields.io/badge/JavaScript_ES6+-0284C7?style=for-the-badge&logo=javascript&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Chart.js](https://img.shields.io/badge/Chart.js-FF6384?style=for-the-badge&logo=chartdotjs&logoColor=white)](https://www.chartjs.org/)
[![Status](https://img.shields.io/badge/Status-Siap_Pakai_Tanpa_Server-10B981?style=for-the-badge)]()

*Proyek Pemberdayaan Masyarakat — Kelompok 2 bersama UPTD Puskesmas Karangkancana*

</div>

---

## 1. 📌 Deskripsi Proyek

**CKG-CARE** adalah aplikasi web sistem informasi kesehatan berbasis *Single-Page Application* (SPA) yang dirancang untuk mendigitalisasi pencatatan identitas pasien dan pengelolaan riwayat pemeriksaan **Program Cek Kesehatan Gratis (CKG)** di lingkungan **UPTD Puskesmas Karangkancana**.

Alih-alih sekadar menyerahkan perangkat lunak, proyek ini dibangun dengan semangat **pemberdayaan kapasitas internal petugas Puskesmas dan Kader Posyandu** (*Asset-Based Community Development*). Sistem dirancang ringan, responsif, inklusif untuk petugas senior maupun kelompok masyarakat rentan, serta dapat langsung dijalankan di browser melalui `LocalStorage` tanpa memerlukan instalasi server atau konfigurasi basis data yang rumit.

---

## 2. 🩺 Latar Belakang & Permasalahan yang Diselesaikan

Dalam pelaksanaan Program CKG di **UPTD Puskesmas Karangkancana**, pencatatan identitas warga dan hasil pemeriksaan medis sebelumnya masih mengandalkan media kertas dan buku register fisik. Pola manual tersebut menimbulkan empat kendala utama yang kini diselesaikan oleh **CKG-CARE**:

| No | Kendala Operasional Manual | Solusi Digital di CKG-CARE |
| :---: | :--- | :--- |
| **1** | **Waktu Penelusuran Riwayat Lama** — Petugas harus membolak-balik buku register saat pasien berkunjung ulang sehingga antrean menumpuk. | **Pencarian Kilat (< 2 Detik)** berdasarkan NIK, Nama, Desa/Dusun, atau Kategori Khusus secara *real-time*. |
| **2** | **Risiko Dokumen Hilang & Rusak** — Berkas kertas rawan terselip, rusak oleh kelembapan, atau mengalami pemudaran tinta. | **Penyimpanan Digital Terstruktur** dengan validasi kelengkapan data wajib isi (*required*) dan verifikasi administrasi. |
| **3** | **Kesulitan Pemantauan Berkelanjutan** — Sulit melihat tren perubahan tensi dan gula darah pasien dari kunjungan sebelumnya. | **Riwayat Longitudinal & Grafik Tren** per pasien yang menampilkan perkembangan tekanan darah dan GDS lintas waktu. |
| **4** | **Inefisiensi Rekapitulasi & Pelaporan** — Petugas menyalin dan menghitung ulang laporan bulanan secara manual sehingga rawan salah hitung. | **Rekapitulasi Otomatis, Export CSV/Excel, & Cetak Kop Surat Resmi** siap tanda tangan Kepala UPTD Puskesmas. |

---

## 3. ✨ Fitur Utama Aplikasi CKG-CARE

### ♿ A. Desain Inklusif & Mode Ramah Lansia
- **Mode Ramah Lansia / Aksesibilitas (*High-Readability Mode*):** Tersedia di halaman login dan header utama untuk memperbesar ukuran huruf, tinggi tombol, serta kontras warna secara instan agar mudah dioperasikan oleh petugas senior maupun saat mendampingi pasien lansia.
- **Palet Warna Medis Modern:** Kombinasi Putih Bersih (`#F8FAFC`), Emerald/Tosca Medis (`#0D9488`), dan Biru Lembut (`#0284C7`) dengan tipografi jelas `Plus Jakarta Sans`.

### 🔐 B. Sistem Otorisasi 4 Peran, Keamanan Siber (2FA) & *Privacy Masking* NIK
Mengacu pada **SOP Aturan Kerja** modul acuan:
- **Halaman Login Terproteksi & *Quick Login* Demo (Kata sandi demo: `123`):**
  1. **Kepala UPTD Puskesmas** (`kepala`) — Akses penuh Dashboard Eksekutif, Statistik Cakupan, Laporan Rekapitulasi, Cetak Kop Surat, Pembukaan NIK Lengkap, & Log Audit.
  2. **Petugas Kesehatan / Nakes** (`nakes`) — Akses input pemeriksaan klinis CKG, pantau grafik perkembangan pasien, catatan medis, & laporan.
  3. **Petugas Administrasi** (`admin`) — Akses registrasi identitas pasien, pencarian kilat riwayat, verifikasi kelengkapan data, & ekspor laporan.
  4. **Kader Posyandu** (`kader`) — Akses khusus pendaftaran awal/rujukan warga rentan dari Posyandu & pengisian survei umpan balik masyarakat.
- **Keamanan Siber Lapis Kedua — Verifikasi Dua Langkah (2FA OTP 6-Digit):**
  - Setiap proses login dan pembukaan kembali kunci layar (*Kunci Layar Cepat*) melewati tantangan **OTP 6-digit** sekali pakai dengan masa berlaku 2 menit (`02:00`) dan simulasi *Authenticator* terenkripsi.
  - Dilengkapi **Proteksi Anti-Brute-Force** (penguncian otomatis **30 detik** setelah 3 kali salah memasukkan OTP) dan pencatatan penuh ke **Log Audit (*Audit Trail*)**.
- **Privacy Masking NIK:** Nomor NIK di daftar umum disensor otomatis (contoh: `320815******0001`). Pembukaan NIK lengkap hanya dapat dilakukan pada detail rekam medis oleh petugas berwenang dan otomatis dicatat di Log Audit.

### ⚡ C. Manajemen Pasien & Pencarian Kilat (< 2 Detik)
- Filter instan multi-kriteria berdasarkan **NIK, Nama, Desa/Dusun di Kec. Karangkancana, Kategori Khusus, dan Status Klinis** lengkap dengan indikator kecepatan pencarian dalam milidetik.
- **Deteksi Otomatis Kategori Lansia:** Saat tanggal lahir diinput, sistem otomatis menghitung usia dan menandai kategori **Lansia ($\ge 60$ tahun)**.

### 🩺 D. Pemeriksaan Klinis CKG, Kalkulasi IMT & Modal *Double-Check* SOP
- Pencatatan menyeluruh: **Tekanan Darah (Sistolik/Diastolik)**, **Gula Darah Sewaktu (GDS)**, **Kolesterol Total**, **Asam Urat**, **Berat Badan**, **Tinggi Badan**, **Keluhan Utama**, dan **Tindak Lanjut Medis**.
- **Kalkulator IMT / BMI Otomatis** beserta klasifikasi (Kurus, Normal, Berat Berlebih, Obesitas) dan **Peringatan Klinis Otomatis** (misalnya TD $\ge 140/90\text{ mmHg}$ ditandai lencana merah *Hipertensi / Waspada*, GDS $\ge 200\text{ mg/dL}$ ditandai *Hiperglikemia / Waspada*).
- **Modal Verifikasi Ganda (*Review & Double-Check SOP*):** Sebelum data disimpan permanen, sistem wajib menampilkan ringkasan pemeriksaan dan mewajibkan petugas mencentang pernyataan *"Saya telah memverifikasi kesesuaian data medis pasien"* untuk mencegah kesalahan pencatatan.

### 📈 E. Dashboard Eksekutif, Riwayat Longitudinal & Pelaporan Resmi
- **4 Kartu KPI Real-Time:** Total Pasien Terdaftar, Pemeriksaan CKG Bulan Ini, Cakupan Kelompok Rentan (%), dan Tingkat Kelengkapan Data (%).
- **Visualisasi Chart.js:** Grafik tren kunjungan CKG 6 bulan terakhir, grafik proporsi status kesehatan pasien, dan grafik garis perkembangan tekanan darah serta GDS per pasien.
- **Panel Evaluasi Partisipatif:** Survei kepuasan dan aspirasi lapangan dari Kader Posyandu serta keluarga pasien.
- **Export CSV/Excel & Cetak Laporan Resmi (`window.print()`):** Menghasilkan dokumen cetak dengan **Kop Surat UPTD Puskesmas Karangkancana** dan kolom tanda tangan Kepala UPTD Puskesmas.
- **Halaman Panduan & SOP Digital:** Alur kerja langkah demi langkah per peran, 5 Aturan Kerja Mengikat (SOP), strategi mitigasi kendala teknis, serta *checklist* kemandirian digital petugas.

---

## 4. 🤝 Pemetaan Pemangku Kepentingan & Inklusivitas Kelompok Rentan

Program CKG-CARE menempatkan **kelompok masyarakat yang kerap menghadapi hambatan akses** sebagai prioritas layanan utama:

| Kelompok Sasaran & Pemangku Kepentingan | Peran & Fokus Dukungan dalam CKG-CARE |
| :--- | :--- |
| **👵 Masyarakat Lanjut Usia (Lansia $\ge 60$ th)** | Deteksi kategori otomatis dari tanggal lahir, antarmuka **Mode Ramah Lansia** (huruf & kontras besar), serta catatan kebutuhan pendampingan khusus. |
| **♿ Penyandang Disabilitas** | Penandaan kategori khusus dan catatan aksesibilitas di loket/poli (misal kebutuhan kursi roda, pendampingan netra/daksa) agar layanan lebih sigap dan merata. |
| **⛰️ Warga dengan Keterbatasan Akses** | Jalur **Rujukan Awal Posyandu** oleh Kader desa terpencil (seperti Dusun Cibinuang/Jabranti) sehingga warga langsung terdata tanpa menunggu lama di loket. |
| **🏥 Internal Puskesmas & Kader Posyandu** | Sinergi **Kepala UPTD Puskesmas**, **Petugas Kesehatan (Nakes)**, **Petugas Administrasi**, dan **Kader Posyandu** sesuai matriks otorisasi RBAC masing-masing. |

---

## 5. 📁 Struktur Folder Proyek

```text
CKG-CARE/
├── assets/
│   └── logo-puskesmas.png   # Logo resmi UPTD Puskesmas Karangkancana
├── css/
│   └── style.css            # Custom styling, animasi halus, Mode Ramah Lansia, & @media print
├── js/
│   ├── data.js              # Data awal 15 pasien Karangkancana, 4 akun RBAC, survei, log audit, & SOP
│   └── app.js               # Logika 2FA, RBAC, CRUD pasien, IMT, Double-Check, Chart.js, CSV & Print
├── index.html               # Struktur utama SPA, navigasi sidebar, view modul, & seluruh modal
└── README.md                # Dokumentasi lengkap proyek CKG-CARE
```

---

## 6. 🚀 Cara Menjalankan Aplikasi Secara Lokal & Alur Kolaborasi Git

### A. Menjalankan Aplikasi Secara Lokal
Aplikasi ini tidak memerlukan instalasi *backend*, database eksternal, ataupun *build tool*:

1. **Unduh atau Clone Repository:**
   ```bash
   git clone https://github.com/kaniasalsa23-beep/CKG-CARE.git
   cd CKG-CARE
   ```
2. **Jalankan di Browser:**
   - **Cara Langsung (Tanpa Server):** Klik dua kali file `index.html` untuk membukanya langsung di Google Chrome, Microsoft Edge, atau Mozilla Firefox.
   - **Melalui Server Lokal (Opsional):** Letakkan folder `CKG-CARE` di `htdocs` XAMPP lalu buka `http://localhost/CKG-CARE`, atau jalankan `php -S 127.0.0.1:8787` di dalam folder proyek.
3. **Uji Coba Akun Demo:**
   - Klik salah satu kartu pada **Akses Cepat Demo (*Quick Login*)**, lalu masukkan **Kode OTP 6-digit** yang tampil pada panel **Simulasi Authenticator OTP** (atau klik tombol **Isi Otomatis**).
   - Untuk mengembalikan data simulasi awal kapan saja, buka menu **Panduan & SOP Digital** lalu klik **Reset Data Demo Awal**.

### B. Panduan Alur Kolaborasi Git (Kelompok 2)
Agar pengembangan tim berjalan rapi tanpa konflik kode:

1. **Clone Repository & Sinkronisasi Branch Utama:**
   ```bash
   git clone https://github.com/kaniasalsa23-beep/CKG-CARE.git
   cd CKG-CARE
   git checkout main
   git pull origin main
   ```
2. **Buat Branch Fitur Baru:**
   ```bash
   git checkout -b fitur/nama-fitur-anda
   ```
3. **Lakukan Perubahan & Commit Secara Deskriptif:**
   ```bash
   git status
   git add .
   git commit -m "feat: deskripsi singkat perubahan yang dilakukan"
   ```
4. **Push Branch & Buat Pull Request (PR):**
   ```bash
   git push origin fitur/nama-fitur-anda
   ```
   Setelah di-*push*, buka repository di GitHub lalu buat **Pull Request** ke branch `main` untuk ditinjau bersama anggota tim sebelum dilakukan *merge*.

---

## 7. 👥 Tim Pengembang & Kontributor — Kelompok 2 (Pemberdayaan Masyarakat)

Proyek ini disusun dan dikembangkan melalui kemitraan bersama **UPTD Puskesmas Karangkancana** oleh mahasiswa **Kelompok 2**:

| No | Nama Lengkap | Username GitHub | Peran dalam Tim |
| :---: | :--- | :--- | :--- |
| **1** | **Ade Imron** | [@adeimrondev](https://github.com/adeimrondev) | 👑 **Ketua Tim Pelaksana** |
| **2** | **Kania Salsabila Aprilianti** | [@kaniasalsa23-beep](https://github.com/kaniasalsa23-beep) | 💻 **Anggota Tim (Pengembang & Dokumentasi)** |
| **3** | **Dea Ananda** | [@deaannd994-art](https://github.com/deaannd994-art) | 🧩 **Anggota Tim (Analisis Kebutuhan & Sistem)** |
| **4** | **Dhani Agung Firdaus** | [@dhaniaf](https://github.com/dhaniaf) | 🛠️ **Anggota Tim (Implementasi & Pengujian)** |

---

<div align="center">
  <sub>Dikembangkan untuk peningkatan mutu layanan kesehatan masyarakat di <strong>UPTD Puskesmas Karangkancana</strong>.</sub>
</div>
