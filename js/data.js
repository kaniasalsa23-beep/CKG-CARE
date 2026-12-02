/**
 * CKG-CARE — Data Awal & Konstanta Sistem
 * UPTD Puskesmas Karangkancana, Kabupaten Kuningan
 * Berisi akun petugas (RBAC), 15 data pasien realistis beserta riwayat klinis longitudinal,
 * survei kepuasan masyarakat, log audit awal, serta dokumen SOP & Panduan dari Modul Acuan.
 */

(function (global) {
  'use strict';

  /**
   * Menghasilkan string tanggal ISO (YYYY-MM-DD) relatif terhadap hari ini
   * agar statistik "Bulan Ini" dan grafik 6 bulan terakhir selalu aktual.
   */
  function dateRelative(monthsOffset, dayOfMonth) {
    const now = new Date();
    const target = new Date(now.getFullYear(), now.getMonth() + monthsOffset, 1);
    const maxDay = new Date(target.getFullYear(), target.getMonth() + 1, 0).getDate();
    const safeDay = Math.min(Math.max(1, dayOfMonth), Math.min(maxDay, monthsOffset === 0 ? now.getDate() : maxDay));
    const y = target.getFullYear();
    const m = String(target.getMonth() + 1).padStart(2, '0');
    const d = String(safeDay).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function timestampRelative(hoursAgo) {
    const d = new Date(Date.now() - hoursAgo * 3600 * 1000);
    return d.toISOString();
  }

  const DESA_KARANGKANCANA = [
    'Desa Karangkancana (Dusun Pahing)',
    'Desa Karangkancana (Dusun Manis)',
    'Desa Margacina (Dusun Kliwon)',
    'Desa Segong (Dusun Wage)',
    'Desa Simpayjaya (Dusun Sukamaju)',
    'Desa Sukasari (Dusun Mekarsari)',
    'Desa Tanjungkerta (Dusun Pasir)',
    'Desa Cihanjaro (Dusun Babakan)',
    'Desa Jabranti (Dusun Cibinuang)',
    'Desa Kaduagung (Dusun Cikadu)'
  ];

  const KATEGORI_KHUSUS = [
    'Umum',
    'Lansia',
    'Penyandang Disabilitas',
    'Akses Terbatas'
  ];

  const STAFF_ACCOUNTS = [
    {
      id: 'USR-01',
      username: 'kepala',
      password: '123',
      name: 'dr. H. Wahyu Hidayat, M.Kes.',
      nip: '19760412 200501 1 008',
      role: 'kepala',
      roleLabel: 'Kepala UPTD Puskesmas',
      unit: 'Pimpinan & Kebijakan Mutu',
      badgeColor: 'teal',
      description: 'Akses penuh ke Dashboard Eksekutif, Statistik Cakupan, Laporan Rekapitulasi, & Log Audit.'
    },
    {
      id: 'USR-02',
      username: 'nakes',
      password: '123',
      role: 'nakes',
      name: 'Ns. Siti Rahmawati, S.Kep.',
      nip: '19890821 201503 2 004',
      roleLabel: 'Petugas Kesehatan / Nakes',
      unit: 'Poli CKG & Pemeriksaan Klinis',
      badgeColor: 'sky',
      description: 'Akses input hasil pemeriksaan klinis CKG, pantau grafik perkembangan pasien, & catatan medis.'
    },
    {
      id: 'USR-03',
      username: 'admin',
      password: '123',
      role: 'admin',
      name: 'Rendi Kurniawan, A.Md.RMIK',
      nip: '19940215 201903 1 003',
      roleLabel: 'Petugas Administrasi',
      unit: 'Loket Pendaftaran & Rekam Medis',
      badgeColor: 'indigo',
      description: 'Akses registrasi identitas pasien, pencarian cepat riwayat, & verifikasi kelengkapan data.'
    },
    {
      id: 'USR-04',
      username: 'kader',
      password: '123',
      role: 'kader',
      name: 'Ibu Eni Rohaeni',
      nip: 'KDR-KRK-014',
      roleLabel: 'Kader Posyandu',
      unit: 'Posyandu Melati — Desa Karangkancana',
      badgeColor: 'amber',
      description: 'Akses pendaftaran awal/rujukan warga rentan dari Posyandu & kirim umpan balik layanan.'
    }
  ];

  const INITIAL_PATIENTS = [
    {
      id: 'PSN-001',
      nik: '3208151205540001',
      nama: 'H. Endang Suhendar',
      tglLahir: '1954-05-12',
      jenisKelamin: 'L',
      desa: 'Desa Karangkancana (Dusun Pahing)',
      noHp: '081324501101',
      kategori: 'Lansia',
      catatanAkses: 'Memerlukan kursi roda saat antre; pendampingan anak kandung.',
      verifiedByAdmin: true,
      registeredAt: dateRelative(-5, 4),
      registeredBy: 'Rendi Kurniawan, A.Md.RMIK',
      exams: [
        {
          id: 'EXM-101',
          tanggal: dateRelative(-4, 8),
          sistolik: 158,
          diastolik: 96,
          gds: 148,
          kolesterol: 224,
          asamUrat: 7.4,
          beratBadan: 66,
          tinggiBadan: 164,
          keluhan: 'Pusing di tengkuk belakang dan mudah lelah saat berjalan jauh.',
          tindakLanjut: 'Pemberian Terapi Obat Antihipertensi & Edukasi Diet Rendah Garam',
          pemeriksa: 'Ns. Siti Rahmawati, S.Kep.',
          doubleChecked: true
        },
        {
          id: 'EXM-102',
          tanggal: dateRelative(-2, 11),
          sistolik: 146,
          diastolik: 90,
          gds: 136,
          kolesterol: 212,
          asamUrat: 6.9,
          beratBadan: 65,
          tinggiBadan: 164,
          keluhan: 'Pusing berkurang, kontrol tekanan darah rutin.',
          tindakLanjut: 'Pemantauan Rutin Posyandu Lansia & Lanjut Obat',
          pemeriksa: 'Ns. Siti Rahmawati, S.Kep.',
          doubleChecked: true
        },
        {
          id: 'EXM-103',
          tanggal: dateRelative(0, 2),
          sistolik: 142,
          diastolik: 88,
          gds: 132,
          kolesterol: 206,
          asamUrat: 6.8,
          beratBadan: 64.5,
          tinggiBadan: 164,
          keluhan: 'Keluhan minimal, tidur cukup nyenyak.',
          tindakLanjut: 'Edukasi Konsumsi Buah & Pemantauan Rutin Bulan Depan',
          pemeriksa: 'Ns. Siti Rahmawati, S.Kep.',
          doubleChecked: true
        }
      ]
    },
    {
      id: 'PSN-002',
      nik: '3208155408590002',
      nama: 'Hj. Cicih Warsih',
      tglLahir: '1959-08-14',
      jenisKelamin: 'P',
      desa: 'Desa Margacina (Dusun Kliwon)',
      noHp: '085295112202',
      kategori: 'Lansia',
      catatanAkses: 'Pendengaran sedikit menurun, mohon berbicara dengan jelas.',
      verifiedByAdmin: true,
      registeredAt: dateRelative(-5, 10),
      registeredBy: 'Rendi Kurniawan, A.Md.RMIK',
      exams: [
        {
          id: 'EXM-104',
          tanggal: dateRelative(-3, 14),
          sistolik: 152,
          diastolik: 92,
          gds: 228,
          kolesterol: 235,
          asamUrat: 6.4,
          beratBadan: 62,
          tinggiBadan: 153,
          keluhan: 'Sering haus di malam hari, kesemutan pada telapak kaki.',
          tindakLanjut: 'Rujukan ke FKRTL / RSUD Kuningan untuk Evaluasi DM Tipe 2',
          pemeriksa: 'Ns. Siti Rahmawati, S.Kep.',
          doubleChecked: true
        },
        {
          id: 'EXM-105',
          tanggal: dateRelative(-1, 16),
          sistolik: 144,
          diastolik: 88,
          gds: 205,
          kolesterol: 218,
          asamUrat: 6.1,
          beratBadan: 61,
          tinggiBadan: 153,
          keluhan: 'Kesemutan masih sesekali terasa, sudah kontrol ke RSUD.',
          tindakLanjut: 'Rujukan Lanjutan & Pemantauan Gula Darah Mingguan',
          pemeriksa: 'Ns. Siti Rahmawati, S.Kep.',
          doubleChecked: true
        },
        {
          id: 'EXM-106',
          tanggal: dateRelative(0, 1),
          sistolik: 138,
          diastolik: 86,
          gds: 186,
          kolesterol: 208,
          asamUrat: 5.9,
          beratBadan: 60.5,
          tinggiBadan: 153,
          keluhan: 'Kondisi lebih stabil setelah pengaturan pola makan.',
          tindakLanjut: 'Pemberian Terapi Obat & Konseling Gizi Seimbang',
          pemeriksa: 'Ns. Siti Rahmawati, S.Kep.',
          doubleChecked: true
        }
      ]
    },
    {
      id: 'PSN-003',
      nik: '3208152103820003',
      nama: 'Dede Supriatna',
      tglLahir: '1982-03-21',
      jenisKelamin: 'L',
      desa: 'Desa Segong (Dusun Wage)',
      noHp: '082118903303',
      kategori: 'Penyandang Disabilitas',
      catatanAkses: 'Disabilitas netra parsial, didampingi Kader Posyandu.',
      verifiedByAdmin: true,
      registeredAt: dateRelative(-4, 6),
      registeredBy: 'Ibu Eni Rohaeni',
      exams: [
        {
          id: 'EXM-107',
          tanggal: dateRelative(-2, 12),
          sistolik: 118,
          diastolik: 78,
          gds: 98,
          kolesterol: 176,
          asamUrat: 5.4,
          beratBadan: 59,
          tinggiBadan: 165,
          keluhan: 'Tidak ada keluhan berarti, skrining tahunan CKG.',
          tindakLanjut: 'Edukasi Gaya Hidup Sehat & Aktivitas Fisik Teratur',
          pemeriksa: 'Ns. Siti Rahmawati, S.Kep.',
          doubleChecked: true
        },
        {
          id: 'EXM-108',
          tanggal: dateRelative(0, 2),
          sistolik: 120,
          diastolik: 80,
          gds: 102,
          kolesterol: 182,
          asamUrat: 5.6,
          beratBadan: 59.5,
          tinggiBadan: 165,
          keluhan: 'Sehat, kontrol ulang CKG.',
          tindakLanjut: 'Pertahankan Pola Hidup Sehat',
          pemeriksa: 'Ns. Siti Rahmawati, S.Kep.',
          doubleChecked: true
        }
      ]
    },
    {
      id: 'PSN-004',
      nik: '3208156607910004',
      nama: 'Lilis Suryani',
      tglLahir: '1991-07-26',
      jenisKelamin: 'P',
      desa: 'Desa Simpayjaya (Dusun Sukamaju)',
      noHp: '085723440004',
      kategori: 'Umum',
      catatanAkses: '-',
      verifiedByAdmin: true,
      registeredAt: dateRelative(-4, 15),
      registeredBy: 'Rendi Kurniawan, A.Md.RMIK',
      exams: [
        {
          id: 'EXM-109',
          tanggal: dateRelative(-3, 20),
          sistolik: 112,
          diastolik: 74,
          gds: 94,
          kolesterol: 168,
          asamUrat: 4.5,
          beratBadan: 54,
          tinggiBadan: 157,
          keluhan: 'Pemeriksaan kesehatan rutin pra-kerja.',
          tindakLanjut: 'Edukasi Kesehatan Reproduksi & Gizi Seimbang',
          pemeriksa: 'Ns. Siti Rahmawati, S.Kep.',
          doubleChecked: true
        },
        {
          id: 'EXM-110',
          tanggal: dateRelative(0, 1),
          sistolik: 114,
          diastolik: 76,
          gds: 96,
          kolesterol: 170,
          asamUrat: 4.6,
          beratBadan: 54.5,
          tinggiBadan: 157,
          keluhan: 'Tidak ada keluhan.',
          tindakLanjut: 'Edukasi Pertahankan Kondisi Normal',
          pemeriksa: 'Ns. Siti Rahmawati, S.Kep.',
          doubleChecked: true
        }
      ]
    },
    {
      id: 'PSN-005',
      nik: '3208150911510005',
      nama: 'Aki Udin Saepudin',
      tglLahir: '1951-11-09',
      jenisKelamin: 'L',
      desa: 'Desa Jabranti (Dusun Cibinuang)',
      noHp: '081394220005',
      kategori: 'Akses Terbatas',
      catatanAkses: 'Domisili perbukitan jauh dari jalan utama; rujukan jemput bola Posyandu.',
      verifiedByAdmin: true,
      registeredAt: dateRelative(-3, 5),
      registeredBy: 'Ibu Eni Rohaeni',
      exams: [
        {
          id: 'EXM-111',
          tanggal: dateRelative(-2, 18),
          sistolik: 166,
          diastolik: 98,
          gds: 165,
          kolesterol: 242,
          asamUrat: 8.1,
          beratBadan: 57,
          tinggiBadan: 160,
          keluhan: 'Nyeri sendi lutut, sesak ringan saat naik tanjakan.',
          tindakLanjut: 'Rujukan ke FKRTL / RSUD Kuningan untuk Pemeriksaan Jantung & Metabolik',
          pemeriksa: 'Ns. Siti Rahmawati, S.Kep.',
          doubleChecked: true
        },
        {
          id: 'EXM-112',
          tanggal: dateRelative(0, 2),
          sistolik: 154,
          diastolik: 92,
          gds: 152,
          kolesterol: 226,
          asamUrat: 7.5,
          beratBadan: 56.5,
          tinggiBadan: 160,
          keluhan: 'Nyeri sendi berkurang setelah konsumsi obat sesuai resep.',
          tindakLanjut: 'Pemberian Terapi Obat & Pemantauan Ketat oleh Bidan Desa',
          pemeriksa: 'Ns. Siti Rahmawati, S.Kep.',
          doubleChecked: true
        }
      ]
    },
    {
      id: 'PSN-006',
      nik: '3208154304640006',
      nama: 'Nining Yulianingsih',
      tglLahir: '1964-04-03',
      jenisKelamin: 'P',
      desa: 'Desa Sukasari (Dusun Mekarsari)',
      noHp: '085314550006',
      kategori: 'Lansia',
      catatanAkses: 'Memiliki kartu KIS aktif; datang bersama cucu.',
      verifiedByAdmin: true,
      registeredAt: dateRelative(-5, 19),
      registeredBy: 'Rendi Kurniawan, A.Md.RMIK',
      exams: [
        {
          id: 'EXM-113',
          tanggal: dateRelative(-4, 21),
          sistolik: 132,
          diastolik: 84,
          gds: 118,
          kolesterol: 196,
          asamUrat: 6.5,
          beratBadan: 58,
          tinggiBadan: 154,
          keluhan: 'Pegel di jari tangan pagi hari.',
          tindakLanjut: 'Edukasi Diet Rendah Purin & Senam Lansia',
          pemeriksa: 'Ns. Siti Rahmawati, S.Kep.',
          doubleChecked: true
        },
        {
          id: 'EXM-114',
          tanggal: dateRelative(-1, 22),
          sistolik: 128,
          diastolik: 82,
          gds: 112,
          kolesterol: 190,
          asamUrat: 5.8,
          beratBadan: 57.5,
          tinggiBadan: 154,
          keluhan: 'Pegel sudah jauh berkurang.',
          tindakLanjut: 'Pemantauan Rutin Posyandu Lansia',
          pemeriksa: 'Ns. Siti Rahmawati, S.Kep.',
          doubleChecked: true
        }
      ]
    },
    {
      id: 'PSN-007',
      nik: '3208151506750007',
      nama: 'Tatang Kusnadi',
      tglLahir: '1975-06-15',
      jenisKelamin: 'L',
      desa: 'Desa Tanjungkerta (Dusun Pasir)',
      noHp: '081224660007',
      kategori: 'Umum',
      catatanAkses: '-',
      verifiedByAdmin: true,
      registeredAt: dateRelative(-3, 9),
      registeredBy: 'Rendi Kurniawan, A.Md.RMIK',
      exams: [
        {
          id: 'EXM-115',
          tanggal: dateRelative(-1, 10),
          sistolik: 144,
          diastolik: 92,
          gds: 142,
          kolesterol: 230,
          asamUrat: 7.2,
          beratBadan: 79,
          tinggiBadan: 168,
          keluhan: 'Cepat mengantuk setelah makan dan tengkuk terasa kaku.',
          tindakLanjut: 'Konseling Gizi Penurunan Berat Badan & Kontrol Tensi 2 Minggu',
          pemeriksa: 'Ns. Siti Rahmawati, S.Kep.',
          doubleChecked: true
        }
      ]
    },
    {
      id: 'PSN-008',
      nik: '3208155210610008',
      nama: 'Euis Komalasari',
      tglLahir: '1961-10-12',
      jenisKelamin: 'P',
      desa: 'Desa Cihanjaro (Dusun Babakan)',
      noHp: '085624770008',
      kategori: 'Lansia',
      catatanAkses: 'Prioritas antrean depan sesuai SOP inklusivitas lansia.',
      verifiedByAdmin: true,
      registeredAt: dateRelative(-2, 7),
      registeredBy: 'Rendi Kurniawan, A.Md.RMIK',
      exams: [
        {
          id: 'EXM-116',
          tanggal: dateRelative(-2, 8),
          sistolik: 124,
          diastolik: 80,
          gds: 108,
          kolesterol: 188,
          asamUrat: 5.1,
          beratBadan: 52,
          tinggiBadan: 151,
          keluhan: 'Skrining kesehatan lansia bulanan.',
          tindakLanjut: 'Edukasi Asupan Kalsium & Vitamin D',
          pemeriksa: 'Ns. Siti Rahmawati, S.Kep.',
          doubleChecked: true
        },
        {
          id: 'EXM-117',
          tanggal: dateRelative(0, 1),
          sistolik: 122,
          diastolik: 78,
          gds: 105,
          kolesterol: 184,
          asamUrat: 4.9,
          beratBadan: 52,
          tinggiBadan: 151,
          keluhan: 'Sehat, aktif berkebun di pekarangan rumah.',
          tindakLanjut: 'Pertahankan Pola Hidup Sehat',
          pemeriksa: 'Ns. Siti Rahmawati, S.Kep.',
          doubleChecked: true
        }
      ]
    },
    {
      id: 'PSN-009',
      nik: '3208151901880009',
      nama: 'Agus Setiawan',
      tglLahir: '1988-01-19',
      jenisKelamin: 'L',
      desa: 'Desa Kaduagung (Dusun Cikadu)',
      noHp: '082216880009',
      kategori: 'Penyandang Disabilitas',
      catatanAkses: 'Disabilitas daksa (menggunakan kruk), akses ruang poli lantai 1.',
      verifiedByAdmin: true,
      registeredAt: dateRelative(-3, 22),
      registeredBy: 'Ibu Eni Rohaeni',
      exams: [
        {
          id: 'EXM-118',
          tanggal: dateRelative(-1, 5),
          sistolik: 126,
          diastolik: 82,
          gds: 104,
          kolesterol: 180,
          asamUrat: 5.9,
          beratBadan: 64,
          tinggiBadan: 169,
          keluhan: 'Nyeri bahu ringan karena penggunaan kruk.',
          tindakLanjut: 'Edukasi Peregangan Otot Bahu & Fisioterapi Ringan',
          pemeriksa: 'Ns. Siti Rahmawati, S.Kep.',
          doubleChecked: true
        }
      ]
    },
    {
      id: 'PSN-010',
      nik: '3208156809950010',
      nama: 'Rina Marlina',
      tglLahir: '1995-09-28',
      jenisKelamin: 'P',
      desa: 'Desa Karangkancana (Dusun Manis)',
      noHp: '089652990010',
      kategori: 'Umum',
      catatanAkses: '-',
      verifiedByAdmin: true,
      registeredAt: dateRelative(-2, 14),
      registeredBy: 'Rendi Kurniawan, A.Md.RMIK',
      exams: [
        {
          id: 'EXM-119',
          tanggal: dateRelative(-1, 14),
          sistolik: 110,
          diastolik: 72,
          gds: 91,
          kolesterol: 162,
          asamUrat: 4.2,
          beratBadan: 50,
          tinggiBadan: 156,
          keluhan: 'Cek kesehatan berkala pegawai desa.',
          tindakLanjut: 'Edukasi Konsumsi Tablet Tambah Darah & Gizi Seimbang',
          pemeriksa: 'Ns. Siti Rahmawati, S.Kep.',
          doubleChecked: true
        }
      ]
    },
    {
      id: 'PSN-011',
      nik: '3208150307570011',
      nama: 'Maman Abdurrahman',
      tglLahir: '1957-07-03',
      jenisKelamin: 'L',
      desa: 'Desa Segong (Dusun Wage)',
      noHp: '081312100011',
      kategori: 'Lansia',
      catatanAkses: 'Kesulitan berjalan jauh, diantar kader Posyandu.',
      verifiedByAdmin: true,
      registeredAt: dateRelative(-1, 8),
      registeredBy: 'Ibu Eni Rohaeni',
      exams: [
        {
          id: 'EXM-120',
          tanggal: dateRelative(-1, 9),
          sistolik: 136,
          diastolik: 86,
          gds: 214,
          kolesterol: 210,
          asamUrat: 6.7,
          beratBadan: 68,
          tinggiBadan: 162,
          keluhan: 'Luka kecil di betis sulit kering dan sering buang air kecil malam hari.',
          tindakLanjut: 'Perawatan Luka & Rujukan Evaluasi Diabetes ke Dokter Puskesmas',
          pemeriksa: 'Ns. Siti Rahmawati, S.Kep.',
          doubleChecked: true
        },
        {
          id: 'EXM-121',
          tanggal: dateRelative(0, 2),
          sistolik: 130,
          diastolik: 84,
          gds: 178,
          kolesterol: 198,
          asamUrat: 6.3,
          beratBadan: 67,
          tinggiBadan: 162,
          keluhan: 'Luka mulai membaik dan mengering.',
          tindakLanjut: 'Pemberian Terapi Obat Oral & Kontrol Ulang 1 Minggu',
          pemeriksa: 'Ns. Siti Rahmawati, S.Kep.',
          doubleChecked: true
        }
      ]
    },
    {
      id: 'PSN-012',
      nik: '3208154812700012',
      nama: 'Yayah Rokayah',
      tglLahir: '1970-12-08',
      jenisKelamin: 'P',
      desa: 'Desa Jabranti (Dusun Cibinuang)',
      noHp: '085224110012',
      kategori: 'Akses Terbatas',
      catatanAkses: 'Warga dusun terpencil tanpa kendaraan pribadi; dibantu transportasi desa.',
      verifiedByAdmin: false,
      registeredAt: dateRelative(-1, 18),
      registeredBy: 'Ibu Eni Rohaeni',
      exams: [
        {
          id: 'EXM-122',
          tanggal: dateRelative(0, 1),
          sistolik: 138,
          diastolik: 88,
          gds: 126,
          kolesterol: 216,
          asamUrat: 6.2,
          beratBadan: 63,
          tinggiBadan: 155,
          keluhan: 'Sakit kepala ringan terutama saat siang hari.',
          tindakLanjut: 'Edukasi Kurangi Makanan Berminyak & Pemantauan Tensi',
          pemeriksa: 'Ns. Siti Rahmawati, S.Kep.',
          doubleChecked: true
        }
      ]
    },
    {
      id: 'PSN-013',
      nik: '3208152505850013',
      nama: 'Hendra Gunawan',
      tglLahir: '1985-05-25',
      jenisKelamin: 'L',
      desa: 'Desa Sukasari (Dusun Mekarsari)',
      noHp: '087828120013',
      kategori: 'Umum',
      catatanAkses: '-',
      verifiedByAdmin: true,
      registeredAt: dateRelative(-2, 11),
      registeredBy: 'Rendi Kurniawan, A.Md.RMIK',
      exams: [
        {
          id: 'EXM-123',
          tanggal: dateRelative(-1, 20),
          sistolik: 120,
          diastolik: 78,
          gds: 99,
          kolesterol: 174,
          asamUrat: 5.5,
          beratBadan: 67,
          tinggiBadan: 170,
          keluhan: 'Cek kesehatan berkala program CKG.',
          tindakLanjut: 'Pertahankan Pola Hidup Sehat & Olahraga Rutin',
          pemeriksa: 'Ns. Siti Rahmawati, S.Kep.',
          doubleChecked: true
        }
      ]
    },
    {
      id: 'PSN-014',
      nik: '3208156102560014',
      nama: 'Ma Eroh Rohimah',
      tglLahir: '1956-02-21',
      jenisKelamin: 'P',
      desa: 'Desa Tanjungkerta (Dusun Pasir)',
      noHp: '081320140014',
      kategori: 'Lansia',
      catatanAkses: 'Lansia tinggal sendiri, perlu notifikasi pengingat lewat Kader Posyandu.',
      verifiedByAdmin: false,
      registeredAt: dateRelative(0, 1),
      registeredBy: 'Ibu Eni Rohaeni',
      exams: [
        {
          id: 'EXM-124',
          tanggal: dateRelative(0, 2),
          sistolik: 150,
          diastolik: 94,
          gds: 134,
          kolesterol: 205,
          asamUrat: 6.6,
          beratBadan: 48,
          tinggiBadan: 149,
          keluhan: 'Badan terasa lemas dan pusing saat bangun tidur.',
          tindakLanjut: 'Pemberian Terapi Obat & Kunjungan Rumah Kader Posyandu',
          pemeriksa: 'Ns. Siti Rahmawati, S.Kep.',
          doubleChecked: true
        }
      ]
    },
    {
      id: 'PSN-015',
      nik: '3208151708990015',
      nama: 'Rizky Ramadhan',
      tglLahir: '1999-08-17',
      jenisKelamin: 'L',
      desa: 'Desa Karangkancana (Dusun Pahing)',
      noHp: '085155150015',
      kategori: 'Umum',
      catatanAkses: '-',
      verifiedByAdmin: true,
      registeredAt: dateRelative(0, 1),
      registeredBy: 'Rendi Kurniawan, A.Md.RMIK',
      exams: []
    }
  ];

  const INITIAL_SURVEYS = [
    {
      id: 'SRV-001',
      tanggal: dateRelative(0, 2),
      pengirim: 'Ibu Eni Rohaeni (Kader Posyandu)',
      desa: 'Desa Karangkancana (Dusun Pahing)',
      namaPasien: 'H. Endang Suhendar (Pendampingan Lansia)',
      rating: 5,
      kecepatanLayanan: 'Sangat Cepat (< 10 menit)',
      aksesibilitasRamah: 'Ya, sangat membantu lansia/disabilitas',
      komentar: 'Pencarian data pasien lansia jauh lebih cepat dibanding cari buku register manual. Mode huruf besar sangat membantu saat membaca hasil bersama pasien.'
    },
    {
      id: 'SRV-002',
      tanggal: dateRelative(0, 1),
      pengirim: 'Perwakilan Keluarga Pasien',
      desa: 'Desa Margacina (Dusun Kliwon)',
      namaPasien: 'Hj. Cicih Warsih',
      rating: 5,
      kecepatanLayanan: 'Cepat (10–20 menit)',
      aksesibilitasRamah: 'Ya, sangat membantu lansia/disabilitas',
      komentar: 'Riwayat gula darah bulan lalu langsung terlihat dalam grafik sehingga dokter mudah menjelaskan perkembangan kondisi ibu saya.'
    },
    {
      id: 'SRV-003',
      tanggal: dateRelative(-1, 22),
      pengirim: 'Ibu Eni Rohaeni (Kader Posyandu)',
      desa: 'Desa Jabranti (Dusun Cibinuang)',
      namaPasien: 'Aki Udin Saepudin',
      rating: 4,
      kecepatanLayanan: 'Cepat (10–20 menit)',
      aksesibilitasRamah: 'Cukup baik, perlu tambahan kursi tunggu',
      komentar: 'Pendaftaran rujukan dari Posyandu desa terpencil langsung masuk ke sistem loket Puskesmas tanpa antre ulang.'
    }
  ];

  const INITIAL_AUDIT_LOGS = [
    {
      id: 'LOG-001',
      timestamp: timestampRelative(48),
      actor: 'Rendi Kurniawan, A.Md.RMIK',
      role: 'Petugas Administrasi',
      action: 'REGISTRASI_PASIEN',
      detail: 'Mendaftarkan identitas pasien baru: Rizky Ramadhan (Desa Karangkancana)'
    },
    {
      id: 'LOG-002',
      timestamp: timestampRelative(36),
      actor: 'Ibu Eni Rohaeni',
      role: 'Kader Posyandu',
      action: 'RUJUKAN_POSYANDU',
      detail: 'Mengirim rujukan awal warga rentan (Lansia): Ma Eroh Rohimah (Desa Tanjungkerta)'
    },
    {
      id: 'LOG-003',
      timestamp: timestampRelative(18),
      actor: 'Ns. Siti Rahmawati, S.Kep.',
      role: 'Petugas Kesehatan / Nakes',
      action: 'SIMPAN_PEMERIKSAAN_CKG',
      detail: 'Input pemeriksaan klinis Ma Eroh Rohimah (TD 150/94 mmHg) — Verifikasi Ganda (Double-Check) Terkonfirmasi'
    },
    {
      id: 'LOG-004',
      timestamp: timestampRelative(6),
      actor: 'dr. H. Wahyu Hidayat, M.Kes.',
      role: 'Kepala UPTD Puskesmas',
      action: 'BUKA_NIK_LENGKAP',
      detail: 'Membuka sensor NIK lengkap pada rekam medis H. Endang Suhendar (Keperluan Audit Mutu)'
    },
    {
      id: 'LOG-005',
      timestamp: timestampRelative(2),
      actor: 'Ns. Siti Rahmawati, S.Kep.',
      role: 'Petugas Kesehatan / Nakes',
      action: 'VERIFIKASI_2FA_BERHASIL',
      detail: 'Lolos Verifikasi Dua Langkah (OTP 6-digit) • Sesi terproteksi aktif'
    }
  ];

  const SOP_RULES = [
    {
      number: '01',
      title: 'Pembatasan Hak Akses (Otorisasi)',
      description: 'Sistem CKG-CARE hanya boleh diakses oleh petugas resmi yang telah diberikan akun dan kewenangan sesuai tugas pokoknya (Kepala UPTD, Petugas Kesehatan, Petugas Administrasi, dan Kader Posyandu).'
    },
    {
      number: '02',
      title: 'Kelengkapan dan Akurasi Input',
      description: 'Seluruh parameter identitas dan hasil pemeriksaan kesehatan (TD, GDS, Kolesterol, Asam Urat, Antropometri, Keluhan, Tindak Lanjut) wajib dimasukkan secara lengkap sesuai fakta klinis.'
    },
    {
      number: '03',
      title: 'Kerahasiaan Data Medis (Privacy Masking)',
      description: 'Data riwayat kesehatan masyarakat bersifat rahasia. Nomor NIK disensor otomatis pada daftar umum dan setiap pembukaan NIK lengkap tercatat dalam Log Audit (Audit Trail).'
    },
    {
      number: '04',
      title: 'Verifikasi Ulang (Double-Check SOP)',
      description: 'Petugas wajib melakukan pemeriksaan ulang kesesuaian identitas dan angka hasil pemeriksaan melalui modal konfirmasi ganda sebelum menyimpan data secara permanen.'
    },
    {
      number: '05',
      title: 'Kepatuhan Prosedur Baku',
      description: 'Pengoperasian sistem wajib mengikuti alur SOP yang telah disepakati antara pihak UPTD Puskesmas Karangkancana dan Tim Pengembang Kelompok 2.'
    }
  ];

  const MITIGATION_STRATEGIES = [
    {
      title: 'Forum Musyawarah Terbuka',
      desc: 'Menyelenggarakan diskusi bersama untuk mencapai kesepakatan apabila timbul perbedaan pendapat terkait alur kerja atau tampilan sistem.'
    },
    {
      title: 'Evaluasi Korektif Non-Menghakimi',
      desc: 'Melakukan evaluasi teknis segera setiap kali terjadi kesalahan pencatatan atau gangguan sistem untuk mencari solusi perbaikan.'
    },
    {
      title: 'Pelatihan Adaptif Bertahap',
      desc: 'Memberikan pendampingan intensif kepada petugas senior atau petugas yang belum terbiasa menggunakan perangkat digital, termasuk memanfaatkan Mode Ramah Lansia.'
    },
    {
      title: 'Kejelasan Matriks Tugas',
      desc: 'Menetapkan pembagian tugas dan batas kewenangan secara tertulis antar-unit (Loket Administrasi, Ruang Poli Nakes, Kader Posyandu, dan Kepala UPTD).'
    },
    {
      title: 'Pendampingan Masa Transisi',
      desc: 'Tim Teknologi Kelompok 2 mendampingi langsung masa peralihan pencatatan buku register manual ke CKG-CARE hingga operasional berjalan mandiri dan stabil.'
    }
  ];

  global.CKGData = {
    STORAGE_KEYS: {
      PATIENTS: 'ckgcare_patients_v1',
      SURVEYS: 'ckgcare_surveys_v1',
      AUDIT: 'ckgcare_audit_v1',
      SESSION: 'ckgcare_session_v1',
      ELDERLY_MODE: 'ckgcare_elderly_mode_v1',
      CHECKLIST: 'ckgcare_guide_checklist_v1'
    },
    DESA_KARANGKANCANA,
    KATEGORI_KHUSUS,
    STAFF_ACCOUNTS,
    INITIAL_PATIENTS,
    INITIAL_SURVEYS,
    INITIAL_AUDIT_LOGS,
    SOP_RULES,
    MITIGATION_STRATEGIES
  };
})(window);
