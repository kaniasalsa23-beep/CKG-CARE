/**
 * CKG-CARE — Logika Utama Aplikasi SPA (ES6+)
 * UPTD Puskesmas Karangkancana — Kelompok 2 Pemberdayaan Masyarakat
 * Fitur: RBAC 4 Peran, Privacy Masking NIK, Mode Ramah Lansia, Pencarian < 2 Detik,
 *        Kalkulasi IMT, Peringatan Klinis, Double-Check SOP Modal, Chart.js,
 *        Riwayat Longitudinal, Export CSV, Cetak Kop Surat Resmi, & Audit Trail.
 */

(function () {
  'use strict';

  const {
    STORAGE_KEYS,
    DESA_KARANGKANCANA,
    STAFF_ACCOUNTS,
    INITIAL_PATIENTS,
    INITIAL_SURVEYS,
    INITIAL_AUDIT_LOGS,
    SOP_RULES,
    MITIGATION_STRATEGIES
  } = window.CKGData;

  /* ========================================================================
     1. ROLE-BASED ACCESS CONTROL (RBAC) MATRIX
     ======================================================================== */
  const ROLE_PERMISSIONS = {
    kepala: {
      views: ['dashboard', 'patients', 'clinical', 'patient-detail', 'reports', 'audit', 'guide'],
      canRegisterPatient: true,
      canEditPatient: true,
      canVerifyData: true,
      canInputClinical: true,
      canUnmaskNik: true,
      canExportReport: true,
      canViewAudit: true,
      canSubmitSurvey: true
    },
    nakes: {
      views: ['dashboard', 'patients', 'clinical', 'patient-detail', 'reports', 'guide'],
      canRegisterPatient: true,
      canEditPatient: true,
      canVerifyData: false,
      canInputClinical: true,
      canUnmaskNik: true,
      canExportReport: true,
      canViewAudit: false,
      canSubmitSurvey: true
    },
    admin: {
      views: ['dashboard', 'patients', 'patient-detail', 'reports', 'guide'],
      canRegisterPatient: true,
      canEditPatient: true,
      canVerifyData: true,
      canInputClinical: false,
      canUnmaskNik: true,
      canExportReport: true,
      canViewAudit: false,
      canSubmitSurvey: true
    },
    kader: {
      views: ['dashboard', 'patients', 'patient-detail', 'guide'],
      canRegisterPatient: false,
      canPosyanduReferral: true,
      canEditPatient: false,
      canVerifyData: false,
      canInputClinical: false,
      canUnmaskNik: false,
      canExportReport: false,
      canViewAudit: false,
      canSubmitSurvey: true
    }
  };

  const NAV_ITEMS = [
    {
      id: 'dashboard',
      label: 'Dashboard Eksekutif',
      icon: '<path stroke-linecap="round" stroke-linejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />'
    },
    {
      id: 'patients',
      label: 'Manajemen Pasien',
      icon: '<path stroke-linecap="round" stroke-linejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />'
    },
    {
      id: 'clinical',
      label: 'Pemeriksaan Klinis CKG',
      icon: '<path stroke-linecap="round" stroke-linejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />'
    },
    {
      id: 'reports',
      label: 'Rekapitulasi & Laporan',
      icon: '<path stroke-linecap="round" stroke-linejoin="round" d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />'
    },
    {
      id: 'audit',
      label: 'Log Audit (Audit Trail)',
      icon: '<path stroke-linecap="round" stroke-linejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />'
    },
    {
      id: 'guide',
      label: 'Panduan & SOP Digital',
      icon: '<path stroke-linecap="round" stroke-linejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />'
    }
  ];

  const VIEW_META = {
    dashboard: {
      title: 'Dashboard Eksekutif & Pemantauan Program',
      subtitle: 'Statistik real-time, grafik kesehatan CKG, dan evaluasi partisipatif masyarakat'
    },
    patients: {
      title: 'Manajemen Pasien & Pencarian Kilat',
      subtitle: 'Pencarian riwayat < 2 detik dengan perlindungan Privacy Masking NIK'
    },
    clinical: {
      title: 'Pemeriksaan Klinis CKG & Validasi Ganda',
      subtitle: 'Pencatatan medis terstandar dengan peringatan dini dan Double-Check SOP'
    },
    'patient-detail': {
      title: 'Riwayat Kesehatan Longitudinal Pasien',
      subtitle: 'Timeline pemeriksaan dan grafik tren tekanan darah serta gula darah'
    },
    reports: {
      title: 'Rekapitulasi & Pelaporan Resmi',
      subtitle: 'Ekspor Excel/CSV dan cetak laporan resmi kop surat UPTD Puskesmas Karangkancana'
    },
    audit: {
      title: 'Log Audit Aktivitas Sistem',
      subtitle: 'Rekam jejak otorisasi, pembukaan NIK lengkap, dan penyimpanan data klinis'
    },
    guide: {
      title: 'Panduan Penggunaan & SOP Digital',
      subtitle: 'Modul pemberdayaan kemandirian digital petugas Puskesmas Karangkancana'
    }
  };

  /* ========================================================================
     2. APPLICATION STATE & STORAGE HELPERS
     ======================================================================== */
  const state = {
    patients: [],
    surveys: [],
    auditLogs: [],
    currentUser: null,
    currentView: 'dashboard',
    selectedPatientId: null,
    unmaskedNikInDetail: false,
    pendingClinicalPayload: null,
    elderlyMode: false,
    checklist: [false, false, false, false],
    activeGuideRole: 'admin',
    charts: {
      monthlyTrend: null,
      healthStatus: null,
      longitudinal: null
    },
    twoFactor: {
      pendingUser: null,
      mode: 'login', // 'login' | 'unlock'
      otpCode: '',
      expiresAt: 0,
      failedAttempts: 0,
      lockedUntilByUser: {},
      timerId: null
    }
  };

  function readStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : structuredCloneSafe(fallback);
    } catch (err) {
      console.warn('Gagal membaca localStorage:', key, err);
      return structuredCloneSafe(fallback);
    }
  }

  function writeStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (err) {
      console.warn('Gagal menyimpan localStorage:', key, err);
    }
  }

  function structuredCloneSafe(data) {
    return JSON.parse(JSON.stringify(data));
  }

  function loadInitialState() {
    state.patients = readStorage(STORAGE_KEYS.PATIENTS, INITIAL_PATIENTS);
    state.surveys = readStorage(STORAGE_KEYS.SURVEYS, INITIAL_SURVEYS);
    state.auditLogs = readStorage(STORAGE_KEYS.AUDIT, INITIAL_AUDIT_LOGS);
    state.elderlyMode = Boolean(readStorage(STORAGE_KEYS.ELDERLY_MODE, false));
    state.checklist = readStorage(STORAGE_KEYS.CHECKLIST, [false, false, false, false]);

    const savedSession = readStorage(STORAGE_KEYS.SESSION, null);
    if (savedSession && savedSession.id) {
      const found = STAFF_ACCOUNTS.find((u) => u.id === savedSession.id);
      state.currentUser = found || null;
    }

    // Ensure initial storage is seeded so reset/refresh stays consistent
    if (!localStorage.getItem(STORAGE_KEYS.PATIENTS)) {
      writeStorage(STORAGE_KEYS.PATIENTS, state.patients);
    }
    if (!localStorage.getItem(STORAGE_KEYS.SURVEYS)) {
      writeStorage(STORAGE_KEYS.SURVEYS, state.surveys);
    }
    if (!localStorage.getItem(STORAGE_KEYS.AUDIT)) {
      writeStorage(STORAGE_KEYS.AUDIT, state.auditLogs);
    }
  }

  /* ========================================================================
     3. UTILITY & CLINICAL HELPERS
     ======================================================================== */
  function escapeHtml(value) {
    if (value === null || value === undefined) return '';
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function maskNik(nik) {
    const clean = String(nik || '').trim();
    if (clean.length < 10) return clean || '-';
    return `${clean.slice(0, 6)}******${clean.slice(-4)}`;
  }

  function calculateAge(tglLahir) {
    if (!tglLahir) return 0;
    const dob = new Date(tglLahir);
    if (Number.isNaN(dob.getTime())) return 0;
    const today = new Date();
    let age = today.getFullYear() - dob.getFullYear();
    const m = today.getMonth() - dob.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) {
      age -= 1;
    }
    return Math.max(0, age);
  }

  function formatDateId(dateStr) {
    if (!dateStr) return '-';
    const d = new Date(dateStr);
    if (Number.isNaN(d.getTime())) return dateStr;
    return d.toLocaleDateString('id-ID', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  }

  function formatDateTimeId(isoStr) {
    if (!isoStr) return '-';
    const d = new Date(isoStr);
    if (Number.isNaN(d.getTime())) return isoStr;
    return d.toLocaleString('id-ID', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  function calculateBmi(weightKg, heightCm) {
    const w = parseFloat(weightKg);
    const h = parseFloat(heightCm);
    if (!w || !h || w <= 0 || h <= 0) {
      return { value: null, label: 'Belum dihitung', badgeClass: 'bg-slate-100 text-slate-600 border-slate-200' };
    }
    const hm = h / 100;
    const bmi = w / (hm * hm);
    const rounded = Number(bmi.toFixed(1));
    if (rounded < 18.5) {
      return { value: rounded, label: 'Kurus (Underweight)', badgeClass: 'bg-sky-50 text-sky-800 border-sky-200' };
    }
    if (rounded < 25.0) {
      return { value: rounded, label: 'Normal (Ideal)', badgeClass: 'bg-emerald-50 text-emerald-800 border-emerald-200' };
    }
    if (rounded < 30.0) {
      return { value: rounded, label: 'Berat Berlebih (Overweight)', badgeClass: 'bg-amber-50 text-amber-800 border-amber-200' };
    }
    return { value: rounded, label: 'Obesitas', badgeClass: 'bg-rose-50 text-rose-800 border-rose-200' };
  }

  function evaluateClinicalAlerts(exam, jenisKelamin = 'L') {
    const alerts = [];
    const sys = Number(exam.sistolik);
    const dia = Number(exam.diastolik);
    const gds = Number(exam.gds);
    const chol = Number(exam.kolesterol);
    const uric = Number(exam.asamUrat);
    const uricThreshold = jenisKelamin === 'P' ? 6.0 : 7.0;

    if (sys >= 140 || dia >= 90) {
      alerts.push({ level: 'danger', text: `Hipertensi / Waspada (${sys}/${dia} mmHg)` });
    } else if (sys >= 130 || dia >= 85) {
      alerts.push({ level: 'warning', text: `Pra-Hipertensi (${sys}/${dia} mmHg)` });
    }

    if (gds >= 200) {
      alerts.push({ level: 'danger', text: `Hiperglikemia / Waspada (GDS ${gds} mg/dL)` });
    } else if (gds >= 140) {
      alerts.push({ level: 'warning', text: `Risiko Diabetes (GDS ${gds} mg/dL)` });
    }

    if (chol >= 200) {
      alerts.push({
        level: chol >= 240 ? 'danger' : 'warning',
        text: `Kolesterol Tinggi (${chol} mg/dL)`
      });
    }

    if (uric > uricThreshold) {
      alerts.push({ level: 'warning', text: `Asam Urat Tinggi (${uric} mg/dL)` });
    }

    return alerts;
  }

  function getLatestExam(patient) {
    if (!patient || !Array.isArray(patient.exams) || patient.exams.length === 0) return null;
    const sorted = [...patient.exams].sort((a, b) => new Date(b.tanggal) - new Date(a.tanggal));
    return sorted[0];
  }

  function classifyExamStatus(exam, jenisKelamin = 'L') {
    if (!exam) return 'Belum Diperiksa';
    const sys = Number(exam.sistolik);
    const dia = Number(exam.diastolik);
    const gds = Number(exam.gds);
    const tindak = String(exam.tindakLanjut || '');

    if (/rujuk/i.test(tindak) || sys >= 160 || dia >= 100 || gds >= 210) {
      return 'Perlu Rujukan';
    }
    const alerts = evaluateClinicalAlerts(exam, jenisKelamin);
    if (alerts.length > 0) {
      return 'Risiko Tinggi';
    }
    return 'Normal';
  }

  function classifyPatientStatus(patient) {
    const latest = getLatestExam(patient);
    return classifyExamStatus(latest, patient.jenisKelamin);
  }

  function getStatusBadgeHtml(status) {
    switch (status) {
      case 'Normal':
        return '<span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200"><span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>Normal</span>';
      case 'Risiko Tinggi':
        return '<span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-amber-50 text-amber-800 border border-amber-300"><span class="w-1.5 h-1.5 rounded-full bg-amber-500"></span>Risiko Tinggi</span>';
      case 'Perlu Rujukan':
        return '<span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-rose-50 text-rose-700 border border-rose-300"><span class="w-1.5 h-1.5 rounded-full bg-rose-600"></span>Perlu Rujukan</span>';
      default:
        return '<span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-600 border border-slate-200">Belum Diperiksa</span>';
    }
  }

  function getCategoryBadgeHtml(kategori) {
    switch (kategori) {
      case 'Lansia':
        return '<span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-purple-50 text-purple-800 border border-purple-200">Lansia (&ge;60 th)</span>';
      case 'Penyandang Disabilitas':
        return '<span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-sky-50 text-sky-800 border border-sky-200">Disabilitas</span>';
      case 'Akses Terbatas':
        return '<span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-50 text-amber-800 border border-amber-200">Akses Terbatas</span>';
      default:
        return '<span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-slate-100 text-slate-700 border border-slate-200">Umum</span>';
    }
  }

  function isPatientIdentityComplete(patient) {
    return Boolean(
      patient.nik &&
      /^\d{16}$/.test(patient.nik) &&
      patient.nama &&
      patient.tglLahir &&
      patient.jenisKelamin &&
      patient.desa &&
      patient.noHp &&
      patient.kategori
    );
  }

  function hasPermission(perm) {
    if (!state.currentUser) return false;
    const perms = ROLE_PERMISSIONS[state.currentUser.role];
    return Boolean(perms && perms[perm]);
  }

  function canAccessView(viewId) {
    if (!state.currentUser) return false;
    const perms = ROLE_PERMISSIONS[state.currentUser.role];
    return Boolean(perms && perms.views.includes(viewId));
  }

  function logAuditForActor(actorUser, action, detail) {
    if (!actorUser) return;
    const entry = {
      id: `LOG-${Date.now().toString().slice(-6)}`,
      timestamp: new Date().toISOString(),
      actor: actorUser.name,
      role: actorUser.roleLabel,
      action,
      detail
    };
    state.auditLogs.unshift(entry);
    writeStorage(STORAGE_KEYS.AUDIT, state.auditLogs);
  }

  function logAudit(action, detail) {
    logAuditForActor(state.currentUser, action, detail);
  }

  function showToast(message, type = 'success') {
    const container = document.getElementById('toastContainer');
    if (!container) return;

    const palette = {
      success: 'bg-emerald-700 text-white border-emerald-500',
      info: 'bg-sky-700 text-white border-sky-500',
      warning: 'bg-amber-600 text-white border-amber-400',
      error: 'bg-rose-700 text-white border-rose-500'
    };

    const toast = document.createElement('div');
    toast.className = `toast-item pointer-events-auto rounded-2xl border px-4 py-3 shadow-xl flex items-start gap-2.5 text-xs sm:text-sm font-semibold ${palette[type] || palette.info}`;
    toast.innerHTML = `
      <span class="flex-1">${escapeHtml(message)}</span>
      <button type="button" class="toast-close-btn px-1.5 py-0.5 rounded-md opacity-80 hover:opacity-100 hover:bg-white/15 font-bold leading-none shrink-0" aria-label="Tutup">&times;</button>
    `;
    toast.querySelector('button').addEventListener('click', () => toast.remove());
    container.appendChild(toast);

    setTimeout(() => {
      toast.remove();
    }, 4200);
  }

  /* ========================================================================
     4. ACCESSIBILITY: MODE RAMAH LANSIA / AKSESIBILITAS
     ======================================================================== */
  function applyElderlyMode() {
    const html = document.documentElement;
    const body = document.body;
    html.classList.toggle('elderly-mode', state.elderlyMode);
    body.classList.toggle('elderly-mode', state.elderlyMode);

    document.querySelectorAll('.elderly-toggle-btn').forEach((btn) => {
      const pill = btn.querySelector('.elderly-status-pill');
      const svg = btn.querySelector('svg');
      if (state.elderlyMode) {
        btn.classList.add('is-active');
        btn.classList.remove('bg-white', 'hover:bg-teal-50', 'text-slate-700', 'text-slate-800');
        if (svg) {
          svg.classList.remove('text-[#0D9488]', 'text-teal-600');
          svg.classList.add('text-white');
        }
        if (pill) {
          pill.textContent = 'ON';
          pill.className = 'elderly-status-pill text-[11px] px-2 py-0.5 rounded-full bg-white text-teal-800 font-extrabold';
        }
      } else {
        btn.classList.remove('is-active');
        btn.classList.add('bg-white', 'hover:bg-teal-50', 'text-slate-800');
        if (svg) {
          svg.classList.remove('text-white');
          svg.classList.add('text-[#0D9488]');
        }
        if (pill) {
          pill.textContent = 'OFF';
          pill.className = 'elderly-status-pill text-[11px] px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 font-extrabold';
        }
      }
    });
  }

  function toggleElderlyMode() {
    state.elderlyMode = !state.elderlyMode;
    writeStorage(STORAGE_KEYS.ELDERLY_MODE, state.elderlyMode);
    applyElderlyMode();
    showToast(
      state.elderlyMode
        ? 'Mode Ramah Lansia AKTIF — Ukuran huruf & kontras tombol diperbesar.'
        : 'Mode Ramah Lansia dinonaktifkan.',
      'info'
    );
  }

  /* ========================================================================
     5. AUTHENTICATION & NAVIGATION
     ======================================================================== */
  function renderQuickLoginCards() {
    const grid = document.getElementById('quickLoginGrid');
    if (!grid) return;

    const colorMap = {
      teal: 'border-teal-200 hover:border-teal-500 hover:bg-teal-50/60',
      sky: 'border-sky-200 hover:border-sky-500 hover:bg-sky-50/60',
      indigo: 'border-indigo-200 hover:border-indigo-500 hover:bg-indigo-50/60',
      amber: 'border-amber-200 hover:border-amber-500 hover:bg-amber-50/60'
    };

    const pillMap = {
      teal: 'bg-teal-100 text-teal-800',
      sky: 'bg-sky-100 text-sky-800',
      indigo: 'bg-indigo-100 text-indigo-800',
      amber: 'bg-amber-100 text-amber-800'
    };

    grid.innerHTML = STAFF_ACCOUNTS.map((acc) => `
      <button type="button" data-quick-login="${acc.id}" class="text-left p-4 rounded-2xl border-2 bg-white transition shadow-sm flex flex-col justify-between gap-2.5 ${colorMap[acc.badgeColor] || colorMap.teal}">
        <div>
          <div class="flex items-center justify-between gap-2 mb-1.5">
            <span class="text-[11px] font-extrabold px-2.5 py-0.5 rounded-full ${pillMap[acc.badgeColor]}">${escapeHtml(acc.roleLabel)}</span>
            <span class="text-[11px] font-mono text-slate-400">@${escapeHtml(acc.username)}</span>
          </div>
          <p class="font-extrabold text-sm text-slate-900">${escapeHtml(acc.name)}</p>
          <p class="text-xs text-slate-500 mt-1 leading-relaxed">${escapeHtml(acc.description)}</p>
        </div>
        <span class="text-xs font-bold text-[#0D9488] flex items-center gap-1">
          <span>Masuk Sekali Klik</span>
          <span>&rarr;</span>
        </span>
      </button>
    `).join('');

    grid.querySelectorAll('[data-quick-login]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const user = STAFF_ACCOUNTS.find((u) => u.id === btn.dataset.quickLogin);
        if (user) startTwoFactorChallenge(user, 'login');
      });
    });
  }

  /* ========================================================================
     5B. CYBERSECURITY: VERIFIKASI DUA LANGKAH (2FA OTP) & LOCK SCREEN
     ======================================================================== */
  function generateSecureOtp() {
    if (window.crypto && typeof window.crypto.getRandomValues === 'function') {
      const buf = new Uint32Array(1);
      window.crypto.getRandomValues(buf);
      return String(100000 + (buf[0] % 900000));
    }
    return String(Math.floor(100000 + Math.random() * 900000));
  }

  function stopTwoFactorTimer() {
    if (state.twoFactor.timerId) {
      clearInterval(state.twoFactor.timerId);
      state.twoFactor.timerId = null;
    }
  }

  function startTwoFactorChallenge(user, mode = 'login') {
    state.twoFactor.pendingUser = user;
    state.twoFactor.mode = mode;
    state.twoFactor.failedAttempts = 0;

    const modal = document.getElementById('twoFactorModal');
    const titleEl = document.getElementById('twoFactorTitle');
    const subEl = document.getElementById('twoFactorSubtitle');
    const userLabelEl = document.getElementById('twoFactorUserLabel');
    const otpInput = document.getElementById('twoFactorOtpInput');
    const errEl = document.getElementById('twoFactorError');
    const cancelBtn = document.getElementById('btnCancelTwoFactor');
    const cancelTopBtn = document.getElementById('btnCancelTwoFactorTop');
    const verifyBtn = document.getElementById('btnVerifyOtp');

    titleEl.textContent = mode === 'unlock' ? 'Buka Kunci Layar (Verifikasi 2FA)' : 'Verifikasi Dua Langkah (2FA)';
    subEl.textContent =
      mode === 'unlock'
        ? 'Sesi layar dikunci untuk melindungi kerahasiaan data medis pasien'
        : 'Keamanan Siber Lapis Kedua — OTP 6-Digit Sekali Pakai';
    userLabelEl.textContent = `${user.name} (${user.roleLabel})`;

    if (mode === 'unlock') {
      cancelBtn.textContent = 'Keluar Akun';
      cancelTopBtn.classList.add('hidden');
      verifyBtn.textContent = 'Buka Kunci Sesi';
    } else {
      cancelBtn.textContent = 'Batal';
      cancelTopBtn.classList.remove('hidden');
      verifyBtn.textContent = 'Verifikasi & Masuk';
    }

    errEl.classList.add('hidden');
    otpInput.value = '';
    issueFreshOtp();
    modal.classList.remove('hidden');
    setTimeout(() => otpInput.focus(), 60);

    stopTwoFactorTimer();
    updateTwoFactorTimer();
    state.twoFactor.timerId = setInterval(updateTwoFactorTimer, 1000);
  }

  function issueFreshOtp() {
    const user = state.twoFactor.pendingUser;
    if (!user) return;
    const code = generateSecureOtp();
    state.twoFactor.otpCode = code;
    state.twoFactor.expiresAt = Date.now() + 120 * 1000; // berlaku 2 menit
    document.getElementById('twoFactorSimCode').textContent = code;
  }

  function updateTwoFactorTimer() {
    const tf = state.twoFactor;
    const user = tf.pendingUser;
    if (!user) return;

    const countdownEl = document.getElementById('twoFactorCountdown');
    const errEl = document.getElementById('twoFactorError');
    const otpInput = document.getElementById('twoFactorOtpInput');
    const verifyBtn = document.getElementById('btnVerifyOtp');
    const fillBtn = document.getElementById('btnFillDemoOtp');

    const lockedUntil = tf.lockedUntilByUser[user.id] || 0;
    const now = Date.now();

    if (lockedUntil > now) {
      const secLeft = Math.ceil((lockedUntil - now) / 1000);
      errEl.textContent = `Proteksi Anti-Brute-Force aktif: terlalu banyak percobaan OTP salah. Tunggu ${secLeft} detik.`;
      errEl.classList.remove('hidden');
      otpInput.disabled = true;
      verifyBtn.disabled = true;
      fillBtn.disabled = true;
      countdownEl.textContent = 'TERKUNCI';
      countdownEl.className = 'text-xs font-mono font-extrabold px-2 py-0.5 rounded-full bg-rose-100 text-rose-800 border border-rose-300';
      return;
    }

    if (otpInput.disabled) {
      otpInput.disabled = false;
      verifyBtn.disabled = false;
      fillBtn.disabled = false;
      errEl.classList.add('hidden');
      tf.failedAttempts = 0;
    }

    const remainingSec = Math.max(0, Math.ceil((tf.expiresAt - now) / 1000));
    const mm = String(Math.floor(remainingSec / 60)).padStart(2, '0');
    const ss = String(remainingSec % 60).padStart(2, '0');
    countdownEl.textContent = `${mm}:${ss}`;

    if (remainingSec === 0) {
      countdownEl.className = 'text-xs font-mono font-extrabold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 border border-amber-300';
    } else {
      countdownEl.className = 'text-xs font-mono font-extrabold px-2 py-0.5 rounded-full bg-white text-teal-800 border border-teal-200';
    }
  }

  function handleVerifyTwoFactor() {
    const tf = state.twoFactor;
    const user = tf.pendingUser;
    if (!user) return;

    const now = Date.now();
    const lockedUntil = tf.lockedUntilByUser[user.id] || 0;
    if (lockedUntil > now) {
      updateTwoFactorTimer();
      return;
    }

    const inputVal = document.getElementById('twoFactorOtpInput').value.trim();
    const errEl = document.getElementById('twoFactorError');

    if (now > tf.expiresAt) {
      errEl.textContent = 'Kode OTP sudah kedaluwarsa. Klik "Kirim Ulang Kode OTP" untuk mendapatkan kode baru.';
      errEl.classList.remove('hidden');
      return;
    }

    if (inputVal !== tf.otpCode) {
      tf.failedAttempts += 1;
      const remaining = 3 - tf.failedAttempts;

      if (remaining <= 0) {
        tf.lockedUntilByUser[user.id] = Date.now() + 30 * 1000;
        logAuditForActor(
          user,
          'AKUN_TERKUNCI_2FA',
          `Proteksi Anti-Brute-Force mengunci akses 30 detik setelah 3x gagal OTP 2FA`
        );
        updateTwoFactorTimer();
        showToast('Akses dikunci sementara 30 detik karena 3x gagal verifikasi OTP.', 'error');
      } else {
        logAuditForActor(
          user,
          'VERIFIKASI_2FA_GAGAL',
          `Percobaan OTP 2FA tidak valid (sisa percobaan ${remaining}/3)`
        );
        errEl.textContent = `Kode OTP tidak sesuai. Sisa percobaan sebelum penguncian otomatis: ${remaining}/3.`;
        errEl.classList.remove('hidden');
      }
      return;
    }

    // Sukses verifikasi 2FA
    stopTwoFactorTimer();
    document.getElementById('twoFactorModal').classList.add('hidden');

    const mode = tf.mode;
    tf.pendingUser = null;
    tf.otpCode = '';
    tf.failedAttempts = 0;

    logAuditForActor(
      user,
      'VERIFIKASI_2FA_BERHASIL',
      `Lolos Verifikasi Dua Langkah (OTP 6-digit) untuk ${mode === 'unlock' ? 'membuka kunci layar' : 'login sesi baru'}`
    );

    if (mode === 'unlock') {
      document.getElementById('appShell').classList.remove('hidden');
      showToast('Kunci layar berhasil dibuka setelah verifikasi 2FA.', 'success');
      if (state.currentView === 'audit') renderAuditView();
    } else {
      completeLogin(user);
    }
  }

  function cancelTwoFactorChallenge() {
    const mode = state.twoFactor.mode;
    stopTwoFactorTimer();
    state.twoFactor.pendingUser = null;
    state.twoFactor.otpCode = '';
    document.getElementById('twoFactorModal').classList.add('hidden');
    if (mode === 'unlock') {
      logout();
    }
  }

  function lockSession() {
    if (!state.currentUser) return;
    logAudit('KUNCI_LAYAR_SESI', `Mengunci layar aplikasi sementara untuk menjaga kerahasiaan data pasien`);
    document.getElementById('appShell').classList.add('hidden');
    startTwoFactorChallenge(state.currentUser, 'unlock');
  }

  function completeLogin(user) {
    state.currentUser = user;
    writeStorage(STORAGE_KEYS.SESSION, { id: user.id });
    logAudit('LOGIN', `Petugas masuk ke sistem sebagai ${user.roleLabel} (Terverifikasi 2FA)`);
    showAppShell();
    navigateTo('dashboard');
    showToast(`Selamat datang, ${user.name} (${user.roleLabel})`, 'success');
  }

  function logout() {
    if (state.currentUser) {
      logAudit('LOGOUT', `Petugas keluar dari sesi ${state.currentUser.roleLabel}`);
    }
    state.currentUser = null;
    localStorage.removeItem(STORAGE_KEYS.SESSION);
    document.getElementById('appShell').classList.add('hidden');
    document.getElementById('loginScreen').classList.remove('hidden');
    document.getElementById('loginForm').reset();
    document.getElementById('loginError').classList.add('hidden');
    const surveyForm = document.getElementById('surveyForm');
    if (surveyForm) surveyForm.reset();
  }

  function showAppShell() {
    document.getElementById('loginScreen').classList.add('hidden');
    document.getElementById('appShell').classList.remove('hidden');

    const user = state.currentUser;
    document.getElementById('sidebarUserName').textContent = user.name;
    document.getElementById('sidebarUserRole').textContent = user.roleLabel;
    document.getElementById('sidebarUserAvatar').textContent = user.name
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((s) => s[0])
      .join('')
      .toUpperCase();

    const dateSpan = document.querySelector('#headerDateBadge span');
    if (dateSpan) {
      dateSpan.textContent = new Date().toLocaleDateString('id-ID', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric'
      });
    }

    renderSidebarNav();
    populateDesaDropdowns();
  }

  function renderSidebarNav() {
    const nav = document.getElementById('sidebarNav');
    if (!nav) return;

    nav.innerHTML = NAV_ITEMS.filter((item) => canAccessView(item.id))
      .map((item) => {
        const activeClass = state.currentView === item.id ? 'active' : 'text-slate-700 hover:bg-teal-50 hover:text-[#0D9488]';
        return `
          <button type="button" data-nav="${item.id}" class="nav-item w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-bold ${activeClass}">
            <svg class="w-5 h-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              ${item.icon}
            </svg>
            <span class="truncate">${escapeHtml(item.label)}</span>
          </button>
        `;
      })
      .join('');

    nav.querySelectorAll('[data-nav]').forEach((btn) => {
      btn.addEventListener('click', () => {
        navigateTo(btn.dataset.nav);
        closeMobileSidebar();
      });
    });
  }

  function navigateTo(viewId, options = {}) {
    if (!canAccessView(viewId)) {
      showToast(`Akses ditolak: Peran ${state.currentUser.roleLabel} tidak memiliki otorisasi untuk modul ini.`, 'error');
      return;
    }

    state.currentView = viewId;
    document.querySelectorAll('.app-view').forEach((sec) => sec.classList.add('hidden'));
    const target = document.getElementById(`view-${viewId}`);
    if (target) target.classList.remove('hidden');

    const meta = VIEW_META[viewId] || VIEW_META.dashboard;
    document.getElementById('pageTitle').textContent = meta.title;
    document.getElementById('pageSubtitle').textContent = meta.subtitle;

    renderSidebarNav();

    // Render view-specific content
    if (viewId === 'dashboard') {
      renderDashboard();
    } else if (viewId === 'patients') {
      renderPatientsView();
    } else if (viewId === 'clinical') {
      renderClinicalView(options.patientId || null);
    } else if (viewId === 'patient-detail') {
      renderPatientDetailView(options.patientId || state.selectedPatientId);
    } else if (viewId === 'reports') {
      renderReportsView();
    } else if (viewId === 'audit') {
      renderAuditView();
    } else if (viewId === 'guide') {
      renderGuideView();
    }
  }

  function openMobileSidebar() {
    document.getElementById('appSidebar').classList.remove('-translate-x-full');
    document.getElementById('sidebarBackdrop').classList.remove('hidden');
  }

  function closeMobileSidebar() {
    document.getElementById('appSidebar').classList.add('-translate-x-full');
    document.getElementById('sidebarBackdrop').classList.add('hidden');
  }

  function populateDesaDropdowns() {
    const ids = ['filterDesa', 'pDesa', 'srvDesa', 'repDesa'];
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const currentVal = el.value;
      const defaultOpt = id === 'filterDesa' || id === 'repDesa' ? '<option value="">Semua Desa / Dusun</option>' : '<option value="">-- Pilih Desa / Dusun --</option>';
      el.innerHTML =
        defaultOpt +
        DESA_KARANGKANCANA.map((d) => `<option value="${escapeHtml(d)}">${escapeHtml(d)}</option>`).join('');
      if (currentVal) el.value = currentVal;
    });
  }

  /* ========================================================================
     6. DASHBOARD EKSEKUTIF, CHART.JS & EVALUASI PARTISIPATIF
     ======================================================================== */
  function renderDashboard() {
    const user = state.currentUser;
    document.getElementById('dashRoleBadge').textContent = `${user.roleLabel} — ${user.unit}`;
    document.getElementById('dashWelcomeTitle').textContent = `Halo, ${user.name}`;
    document.getElementById('dashWelcomeDesc').textContent = user.description;

    // Quick Action Buttons per role
    const quickWrap = document.getElementById('dashQuickActions');
    const buttons = [];
    if (hasPermission('canRegisterPatient')) {
      buttons.push('<button type="button" data-dash-action="new-patient" class="px-4 py-2.5 rounded-xl bg-white text-teal-900 hover:bg-teal-50 font-bold text-xs sm:text-sm shadow-sm transition">+ Registrasi Pasien</button>');
    }
    if (hasPermission('canPosyanduReferral')) {
      buttons.push('<button type="button" data-dash-action="new-referral" class="px-4 py-2.5 rounded-xl bg-white text-amber-900 hover:bg-amber-50 font-bold text-xs sm:text-sm shadow-sm transition">+ Rujukan Warga Posyandu</button>');
    }
    if (hasPermission('canInputClinical')) {
      buttons.push('<button type="button" data-dash-action="go-clinical" class="px-4 py-2.5 rounded-xl bg-slate-900/25 hover:bg-slate-900/35 text-white border border-white/30 font-bold text-xs sm:text-sm transition">+ Input Pemeriksaan CKG</button>');
    }
    if (hasPermission('canExportReport')) {
      buttons.push('<button type="button" data-dash-action="go-reports" class="px-4 py-2.5 rounded-xl bg-slate-900/25 hover:bg-slate-900/35 text-white border border-white/30 font-bold text-xs sm:text-sm transition">Rekap & Cetak Laporan</button>');
    }
    quickWrap.innerHTML = buttons.join('');

    quickWrap.querySelectorAll('[data-dash-action]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const act = btn.dataset.dashAction;
        if (act === 'new-patient') openPatientModal(null, false);
        if (act === 'new-referral') openPatientModal(null, true);
        if (act === 'go-clinical') navigateTo('clinical');
        if (act === 'go-reports') navigateTo('reports');
      });
    });

    // Compute Real-Time KPIs
    const totalPatients = state.patients.length;
    const now = new Date();
    const curYear = now.getFullYear();
    const curMonth = now.getMonth();

    let monthlyExams = 0;
    state.patients.forEach((p) => {
      (p.exams || []).forEach((ex) => {
        const d = new Date(ex.tanggal);
        if (d.getFullYear() === curYear && d.getMonth() === curMonth) {
          monthlyExams += 1;
        }
      });
    });

    const vulnerableCount = state.patients.filter((p) => p.kategori !== 'Umum').length;
    const vulnerablePct = totalPatients ? Math.round((vulnerableCount / totalPatients) * 100) : 0;

    const completeCount = state.patients.filter((p) => isPatientIdentityComplete(p) && p.verifiedByAdmin && (p.exams || []).length > 0).length;
    const completenessPct = totalPatients ? Math.round((completeCount / totalPatients) * 100) : 0;

    document.getElementById('kpiTotalPatients').textContent = totalPatients;
    document.getElementById('kpiTotalPatientsSub').textContent = `${state.patients.filter((p) => p.verifiedByAdmin).length} identitas terverifikasi`;
    document.getElementById('kpiMonthlyExams').textContent = monthlyExams;
    document.getElementById('kpiMonthlyExamsSub').textContent = `Periode ${now.toLocaleDateString('id-ID', { month: 'long', year: 'numeric' })}`;
    document.getElementById('kpiVulnerable').textContent = `${vulnerablePct}%`;
    document.getElementById('kpiVulnerableSub').textContent = `${vulnerableCount} dari ${totalPatients} warga (Lansia/Disabilitas/Terbatas)`;
    document.getElementById('kpiCompleteness').textContent = `${completenessPct}%`;
    document.getElementById('kpiCompletenessSub').textContent = `${completeCount} dari ${totalPatients} berkas lengkap & terperiksa`;

    renderDashboardCharts();
    renderSurveys();

    // Prefill survey sender name with current user for convenience
    const senderInput = document.getElementById('srvSender');
    if (senderInput) {
      senderInput.value = `${user.name} (${user.roleLabel})`;
    }
  }

  function renderDashboardCharts() {
    if (typeof Chart === 'undefined') return;

    // 1. 6-Month CKG Trend
    const now = new Date();
    const labels = [];
    const counts = [];
    for (let offset = -5; offset <= 0; offset++) {
      const d = new Date(now.getFullYear(), now.getMonth() + offset, 1);
      labels.push(d.toLocaleDateString('id-ID', { month: 'short', year: '2-digit' }));
      let c = 0;
      state.patients.forEach((p) => {
        (p.exams || []).forEach((ex) => {
          const ed = new Date(ex.tanggal);
          if (ed.getFullYear() === d.getFullYear() && ed.getMonth() === d.getMonth()) {
            c += 1;
          }
        });
      });
      counts.push(c);
    }

    const trendCtx = document.getElementById('chartMonthlyTrend');
    if (state.charts.monthlyTrend) state.charts.monthlyTrend.destroy();
    state.charts.monthlyTrend = new Chart(trendCtx, {
      type: 'bar',
      data: {
        labels,
        datasets: [
          {
            label: 'Jumlah Pemeriksaan CKG',
            data: counts,
            backgroundColor: 'rgba(13, 148, 136, 0.85)',
            borderColor: '#0F766E',
            borderWidth: 1.5,
            borderRadius: 8,
            maxBarThickness: 42
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false }
        },
        scales: {
          y: {
            beginAtZero: true,
            ticks: { precision: 0 },
            grid: { color: '#F1F5F9' }
          },
          x: {
            grid: { display: false }
          }
        }
      }
    });

    // 2. Health Status Proportion
    let normal = 0;
    let risk = 0;
    let referral = 0;
    let unexamined = 0;
    state.patients.forEach((p) => {
      const st = classifyPatientStatus(p);
      if (st === 'Normal') normal += 1;
      else if (st === 'Risiko Tinggi') risk += 1;
      else if (st === 'Perlu Rujukan') referral += 1;
      else unexamined += 1;
    });

    const statusCtx = document.getElementById('chartHealthStatus');
    if (state.charts.healthStatus) state.charts.healthStatus.destroy();
    state.charts.healthStatus = new Chart(statusCtx, {
      type: 'doughnut',
      data: {
        labels: ['Normal', 'Risiko Tinggi (TD/GDS/Kol)', 'Perlu Rujukan', 'Belum Diperiksa'],
        datasets: [
          {
            data: [normal, risk, referral, unexamined],
            backgroundColor: ['#10B981', '#F59E0B', '#EF4444', '#94A3B8'],
            borderWidth: 2,
            borderColor: '#FFFFFF'
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '62%',
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              boxWidth: 12,
              padding: 14,
              font: { size: 11, weight: '600' }
            }
          }
        }
      }
    });
  }

  function renderSurveys() {
    const listEl = document.getElementById('surveyList');
    const avgEl = document.getElementById('surveyAvgScore');
    const countEl = document.getElementById('surveyCountBadge');

    if (!listEl) return;

    const total = state.surveys.length;
    const avg = total ? (state.surveys.reduce((acc, s) => acc + Number(s.rating || 0), 0) / total).toFixed(1) : '0.0';
    avgEl.textContent = `${avg} / 5.0`;
    countEl.textContent = `${total} masukan`;

    if (total === 0) {
      listEl.innerHTML = '<p class="text-sm text-slate-500 p-4 rounded-xl bg-slate-50">Belum ada umpan balik masyarakat.</p>';
      return;
    }

    listEl.innerHTML = state.surveys
      .map((srv) => {
        const stars = '★'.repeat(Number(srv.rating)) + '☆'.repeat(5 - Number(srv.rating));
        return `
          <div class="p-4 rounded-2xl border border-slate-200 bg-slate-50/70 space-y-1.5">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <p class="text-sm font-extrabold text-slate-900">${escapeHtml(srv.pengirim)}</p>
              <span class="text-amber-500 font-bold text-sm tracking-wider">${stars}</span>
            </div>
            <div class="flex flex-wrap gap-2 text-[11px] text-slate-500 font-semibold">
              <span>${escapeHtml(formatDateId(srv.tanggal))}</span>
              <span>&bull;</span>
              <span>${escapeHtml(srv.desa)}</span>
              ${srv.namaPasien ? `<span>&bull; Terkait: ${escapeHtml(srv.namaPasien)}</span>` : ''}
            </div>
            <p class="text-xs sm:text-sm text-slate-700 leading-relaxed">"${escapeHtml(srv.komentar)}"</p>
            <div class="flex flex-wrap gap-2 pt-1">
              <span class="text-[11px] font-bold px-2 py-0.5 rounded-full bg-sky-50 text-sky-800 border border-sky-200">${escapeHtml(srv.kecepatanLayanan)}</span>
              <span class="text-[11px] font-bold px-2 py-0.5 rounded-full bg-teal-50 text-teal-800 border border-teal-200">${escapeHtml(srv.aksesibilitasRamah)}</span>
            </div>
          </div>
        `;
      })
      .join('');
  }

  /* ========================================================================
     7. MANAJEMEN PASIEN & PENCARIAN KILAT (< 2 DETIK)
     ======================================================================== */
  function renderPatientsView() {
    const actionsWrap = document.getElementById('patientTopActions');
    const btns = [];
    if (hasPermission('canRegisterPatient')) {
      btns.push('<button type="button" id="btnAddPatient" class="px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#0D9488] to-[#0284C7] hover:from-[#0F766E] hover:to-[#0369A1] text-white font-bold text-sm shadow-md transition">+ Registrasi Pasien Baru</button>');
    }
    if (hasPermission('canPosyanduReferral')) {
      btns.push('<button type="button" id="btnAddReferral" class="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-sm shadow-md transition">+ Rujukan Awal Posyandu</button>');
    }
    actionsWrap.innerHTML = btns.join('');

    const addBtn = document.getElementById('btnAddPatient');
    if (addBtn) addBtn.addEventListener('click', () => openPatientModal(null, false));
    const refBtn = document.getElementById('btnAddReferral');
    if (refBtn) refBtn.addEventListener('click', () => openPatientModal(null, true));

    filterAndRenderPatientTable();
  }

  function filterAndRenderPatientTable() {
    const t0 = performance.now();
    const query = (document.getElementById('patientSearchInput')?.value || '').trim().toLowerCase();
    const desa = document.getElementById('filterDesa')?.value || '';
    const kategori = document.getElementById('filterKategori')?.value || '';
    const status = document.getElementById('filterStatus')?.value || '';

    const filtered = state.patients.filter((p) => {
      if (query) {
        const hay = `${p.nik} ${p.nama} ${p.desa} ${p.kategori}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }
      if (desa && p.desa !== desa) return false;
      if (kategori && p.kategori !== kategori) return false;
      if (status && classifyPatientStatus(p) !== status) return false;
      return true;
    });

    const elapsed = Math.max(0.1, performance.now() - t0).toFixed(1);
    const latencyBadge = document.getElementById('searchLatencyBadge');
    if (latencyBadge) {
      latencyBadge.innerHTML = `
        <span class="w-2 h-2 rounded-full bg-emerald-500"></span>
        <span>${filtered.length} pasien ditemukan dalam ${elapsed} md (&lt; 2 detik)</span>
      `;
    }

    const tbody = document.getElementById('patientTableBody');
    if (!tbody) return;

    if (filtered.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="7" class="py-10 text-center text-slate-500">
            <p class="font-bold text-base text-slate-700">Data pasien tidak ditemukan</p>
            <p class="text-xs mt-1">Coba ubah kata kunci pencarian atau klik "Reset Filter".</p>
          </td>
        </tr>
      `;
      return;
    }

    tbody.innerHTML = filtered
      .map((p) => {
        const age = calculateAge(p.tglLahir);
        const st = classifyPatientStatus(p);
        const latest = getLatestExam(p);
        const verifyBadge = p.verifiedByAdmin
          ? '<span class="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">Terverifikasi</span>'
          : hasPermission('canVerifyData')
          ? `<button type="button" data-verify-patient="${p.id}" class="text-xs font-bold text-amber-800 bg-amber-50 hover:bg-amber-100 border border-amber-300 px-2.5 py-1 rounded-full transition">Verifikasi Data</button>`
          : '<span class="inline-flex items-center text-xs font-bold text-amber-700 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-full">Menunggu Verifikasi</span>';

        return `
          <tr class="hover:bg-teal-50/30 transition">
            <td class="py-3.5 px-4 font-mono text-xs font-bold text-slate-700 whitespace-nowrap">
              ${escapeHtml(maskNik(p.nik))}
            </td>
            <td class="py-3.5 px-4">
              <p class="font-extrabold text-slate-900">${escapeHtml(p.nama)}</p>
              <p class="text-xs text-slate-500">${p.jenisKelamin === 'L' ? 'Laki-laki' : 'Perempuan'} &bull; ${age} tahun</p>
            </td>
            <td class="py-3.5 px-4 text-xs font-medium text-slate-700">
              ${escapeHtml(p.desa)}
            </td>
            <td class="py-3.5 px-4 whitespace-nowrap">
              ${getCategoryBadgeHtml(p.kategori)}
            </td>
            <td class="py-3.5 px-4 whitespace-nowrap">
              ${verifyBadge}
            </td>
            <td class="py-3.5 px-4 whitespace-nowrap">
              <div class="flex flex-col items-start gap-1">
                ${getStatusBadgeHtml(st)}
                ${latest ? `<span class="text-[11px] text-slate-400">Terakhir: ${escapeHtml(formatDateId(latest.tanggal))}</span>` : ''}
              </div>
            </td>
            <td class="py-3.5 px-4 text-right whitespace-nowrap">
              <div class="inline-flex items-center gap-1.5">
                <button type="button" data-view-detail="${p.id}" class="px-3 py-1.5 rounded-lg bg-sky-50 hover:bg-sky-100 text-sky-800 font-bold text-xs border border-sky-200 transition">Riwayat</button>
                ${
                  hasPermission('canInputClinical')
                    ? `<button type="button" data-examine-patient="${p.id}" class="px-3 py-1.5 rounded-lg bg-teal-50 hover:bg-teal-100 text-teal-800 font-bold text-xs border border-teal-200 transition">Periksa</button>`
                    : ''
                }
                ${
                  hasPermission('canEditPatient')
                    ? `<button type="button" data-edit-patient="${p.id}" class="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs transition">Edit</button>`
                    : ''
                }
              </div>
            </td>
          </tr>
        `;
      })
      .join('');

    tbody.querySelectorAll('[data-view-detail]').forEach((btn) => {
      btn.addEventListener('click', () => openPatientDetail(btn.dataset.viewDetail));
    });
    tbody.querySelectorAll('[data-examine-patient]').forEach((btn) => {
      btn.addEventListener('click', () => navigateTo('clinical', { patientId: btn.dataset.examinePatient }));
    });
    tbody.querySelectorAll('[data-edit-patient]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const p = state.patients.find((x) => x.id === btn.dataset.editPatient);
        if (p) openPatientModal(p, false);
      });
    });
    tbody.querySelectorAll('[data-verify-patient]').forEach((btn) => {
      btn.addEventListener('click', () => verifyPatientIdentity(btn.dataset.verifyPatient));
    });
  }

  function verifyPatientIdentity(patientId) {
    if (!hasPermission('canVerifyData')) return;
    const patient = state.patients.find((p) => p.id === patientId);
    if (!patient) return;

    if (!isPatientIdentityComplete(patient)) {
      showToast('Identitas pasien belum lengkap (periksa NIK 16 digit & seluruh field wajib).', 'warning');
      openPatientModal(patient, false);
      return;
    }

    patient.verifiedByAdmin = true;
    writeStorage(STORAGE_KEYS.PATIENTS, state.patients);
    logAudit('VERIFIKASI_DATA', `Memverifikasi kelengkapan identitas pasien ${patient.nama} (${maskNik(patient.nik)})`);
    showToast(`Data identitas ${patient.nama} berhasil diverifikasi!`, 'success');
    filterAndRenderPatientTable();
  }

  function openPatientModal(patient = null, isReferral = false) {
    const modal = document.getElementById('patientModal');
    const form = document.getElementById('patientForm');
    form.reset();

    document.getElementById('pEditId').value = patient ? patient.id : '';
    document.getElementById('patientModalTitle').textContent = patient
      ? `Edit Identitas: ${patient.nama}`
      : isReferral
      ? 'Rujukan Awal Warga Rentan (Kader Posyandu)'
      : 'Registrasi Identitas Pasien Baru';
    document.getElementById('patientModalSubtitle').textContent = isReferral
      ? 'Pendaftaran cepat dari Posyandu agar lansia/disabilitas mendapat prioritas layanan di Puskesmas.'
      : 'Lengkapi seluruh kolom bertanda (*) sesuai SOP Kelengkapan & Akurasi Input.';

    if (patient) {
      document.getElementById('pNik').value = patient.nik;
      document.getElementById('pNama').value = patient.nama;
      document.getElementById('pTglLahir').value = patient.tglLahir;
      document.getElementById('pJk').value = patient.jenisKelamin;
      document.getElementById('pDesa').value = patient.desa;
      document.getElementById('pNoHp').value = patient.noHp;
      document.getElementById('pKategori').value = patient.kategori;
      document.getElementById('pCatatanAkses').value = patient.catatanAkses || '';
      updateBirthdateAgePreview(false);
    } else {
      document.getElementById('pAgePreview').textContent = 'Pilih tanggal lahir';
      document.getElementById('pAgePreview').className = 'px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-bold text-slate-600';
      if (isReferral) {
        document.getElementById('pKategori').value = 'Lansia';
      }
    }

    modal.classList.remove('hidden');
  }

  function updateBirthdateAgePreview(autoSelectLansia = true) {
    const tgl = document.getElementById('pTglLahir').value;
    const preview = document.getElementById('pAgePreview');
    const kategoriSel = document.getElementById('pKategori');
    if (!tgl) {
      preview.textContent = 'Pilih tanggal lahir';
      return;
    }
    const age = calculateAge(tgl);
    if (age >= 60) {
      preview.textContent = `${age} tahun — Otomatis Kategori Lansia`;
      preview.className = 'px-3.5 py-2.5 rounded-xl border border-purple-300 bg-purple-50 text-xs font-extrabold text-purple-800';
      if (autoSelectLansia && kategoriSel.value === 'Umum') {
        kategoriSel.value = 'Lansia';
      }
    } else {
      preview.textContent = `${age} tahun`;
      preview.className = 'px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-bold text-slate-700';
    }
  }

  /* ========================================================================
     8. MODUL PEMERIKSAAN KLINIS CKG & VERIFIKASI GANDA (DOUBLE-CHECK SOP)
     ======================================================================== */
  function renderClinicalView(preselectPatientId = null) {
    const searchInput = document.getElementById('clinicalPatientSearch');
    if (searchInput) searchInput.value = '';
    populateClinicalPatientSelect(preselectPatientId);

    const dateInput = document.getElementById('exDate');
    if (dateInput && !dateInput.value) {
      dateInput.value = new Date().toISOString().slice(0, 10);
    }
    updateSelectedClinicalPatientCard();
    updateLiveClinicalFeedback();
  }

  function populateClinicalPatientSelect(preselectId = null) {
    const select = document.getElementById('clinicalPatientSelect');
    const filter = (document.getElementById('clinicalPatientSearch')?.value || '').trim().toLowerCase();

    const list = state.patients.filter((p) => {
      if (!filter) return true;
      return `${p.nama} ${p.desa} ${maskNik(p.nik)}`.toLowerCase().includes(filter);
    });

    const targetId = preselectId || select.value;

    if (list.length === 0) {
      select.innerHTML = '<option value="">-- Tidak ada pasien cocok --</option>';
      updateSelectedClinicalPatientCard();
      return;
    }

    select.innerHTML = list
      .map((p) => `<option value="${p.id}">${escapeHtml(p.nama)} (${calculateAge(p.tglLahir)} th) — ${escapeHtml(p.desa)}</option>`)
      .join('');

    if (targetId && list.some((p) => p.id === targetId)) {
      select.value = targetId;
    }
    updateSelectedClinicalPatientCard();
  }

  function updateSelectedClinicalPatientCard() {
    const select = document.getElementById('clinicalPatientSelect');
    const summaryEl = document.getElementById('clinicalPatientSummary');
    const patient = state.patients.find((p) => p.id === select.value);

    if (!patient) {
      summaryEl.innerHTML = '<p class="text-slate-500">Pilih pasien terlebih dahulu.</p>';
      return;
    }

    const age = calculateAge(patient.tglLahir);
    const latest = getLatestExam(patient);

    summaryEl.innerHTML = `
      <div class="flex items-center justify-between gap-2 pb-2 border-b border-slate-200">
        <span class="font-extrabold text-sm text-slate-900">${escapeHtml(patient.nama)}</span>
        ${getCategoryBadgeHtml(patient.kategori)}
      </div>
      <p><span class="text-slate-500">NIK:</span> <strong class="font-mono">${escapeHtml(maskNik(patient.nik))}</strong></p>
      <p><span class="text-slate-500">Usia / JK:</span> <strong>${age} tahun (${patient.jenisKelamin === 'L' ? 'Laki-laki' : 'Perempuan'})</strong></p>
      <p><span class="text-slate-500">Wilayah:</span> <strong>${escapeHtml(patient.desa)}</strong></p>
      ${
        patient.catatanAkses && patient.catatanAkses !== '-'
          ? `<div class="p-2 rounded-lg bg-amber-50 border border-amber-200 text-amber-900 font-semibold mt-1">Catatan Akses: ${escapeHtml(patient.catatanAkses)}</div>`
          : ''
      }
      <p class="pt-1 text-slate-500">
        ${
          latest
            ? `Kunjungan terakhir (${escapeHtml(formatDateId(latest.tanggal))}): TD <strong>${latest.sistolik}/${latest.diastolik}</strong>, GDS <strong>${latest.gds}</strong>`
            : 'Belum pernah melakukan pemeriksaan CKG sebelumnya.'
        }
      </p>
    `;
    updateLiveClinicalFeedback();
  }

  function updateLiveClinicalFeedback() {
    const weight = document.getElementById('exWeight').value;
    const height = document.getElementById('exHeight').value;
    const bmi = calculateBmi(weight, height);

    const bmiValEl = document.getElementById('liveBmiValue');
    const bmiCatEl = document.getElementById('liveBmiCategory');
    bmiValEl.textContent = bmi.value ? `${bmi.value} kg/m²` : '- kg/m²';
    bmiCatEl.textContent = bmi.label;
    bmiCatEl.className = `text-xs font-bold px-2.5 py-1 rounded-full border ${bmi.badgeClass}`;

    const sys = document.getElementById('exSys').value;
    const dia = document.getElementById('exDia').value;
    const gds = document.getElementById('exGds').value;
    const chol = document.getElementById('exChol').value;
    const uric = document.getElementById('exUric').value;

    const select = document.getElementById('clinicalPatientSelect');
    const patient = state.patients.find((p) => p.id === select.value);

    const alertsBox = document.getElementById('liveClinicalAlerts');
    if (!sys && !dia && !gds && !chol && !uric) {
      alertsBox.innerHTML = '<p class="text-slate-500">Masukkan angka vital untuk melihat deteksi dini risiko kesehatan secara otomatis.</p>';
      return;
    }

    const alerts = evaluateClinicalAlerts(
      { sistolik: sys || 0, diastolik: dia || 0, gds: gds || 0, kolesterol: chol || 0, asamUrat: uric || 0 },
      patient ? patient.jenisKelamin : 'L'
    );

    if (alerts.length === 0) {
      alertsBox.innerHTML = '<div class="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 font-bold">Seluruh parameter yang diisi berada dalam batas normal.</div>';
    } else {
      alertsBox.innerHTML = alerts
        .map((a) => {
          const cls =
            a.level === 'danger'
              ? 'bg-rose-50 border-rose-300 text-rose-800'
              : 'bg-amber-50 border-amber-300 text-amber-900';
          return `<div class="p-2.5 rounded-xl border font-bold flex items-center gap-2 ${cls}"><span>&#9888;</span><span>${escapeHtml(a.text)}</span></div>`;
        })
        .join('');
    }
  }

  function openDoubleCheckModal(payload) {
    state.pendingClinicalPayload = payload;
    const { patient, exam } = payload;
    const bmi = calculateBmi(exam.beratBadan, exam.tinggiBadan);
    const alerts = evaluateClinicalAlerts(exam, patient.jenisKelamin);
    const status = classifyExamStatus(exam, patient.jenisKelamin);

    const summaryEl = document.getElementById('doubleCheckSummary');
    summaryEl.innerHTML = `
      <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200">
        <p class="text-xs font-bold uppercase text-slate-500 mb-1">Identitas Pasien</p>
        <p class="font-extrabold text-slate-900 text-base">${escapeHtml(patient.nama)} (${calculateAge(patient.tglLahir)} th)</p>
        <p class="text-xs text-slate-600">NIK: <span class="font-mono font-bold">${escapeHtml(maskNik(patient.nik))}</span> &bull; ${escapeHtml(patient.desa)}</p>
      </div>

      <div class="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
        <div class="p-3 rounded-xl border border-slate-200 bg-white">
          <p class="text-[11px] text-slate-500 font-bold">Tekanan Darah</p>
          <p class="text-base font-extrabold text-slate-900">${exam.sistolik}/${exam.diastolik} <span class="text-xs font-normal">mmHg</span></p>
        </div>
        <div class="p-3 rounded-xl border border-slate-200 bg-white">
          <p class="text-[11px] text-slate-500 font-bold">Gula Darah (GDS)</p>
          <p class="text-base font-extrabold text-slate-900">${exam.gds} <span class="text-xs font-normal">mg/dL</span></p>
        </div>
        <div class="p-3 rounded-xl border border-slate-200 bg-white">
          <p class="text-[11px] text-slate-500 font-bold">Kolesterol Total</p>
          <p class="text-base font-extrabold text-slate-900">${exam.kolesterol} <span class="text-xs font-normal">mg/dL</span></p>
        </div>
        <div class="p-3 rounded-xl border border-slate-200 bg-white">
          <p class="text-[11px] text-slate-500 font-bold">Asam Urat</p>
          <p class="text-base font-extrabold text-slate-900">${exam.asamUrat} <span class="text-xs font-normal">mg/dL</span></p>
        </div>
        <div class="p-3 rounded-xl border border-slate-200 bg-white">
          <p class="text-[11px] text-slate-500 font-bold">BB / TB</p>
          <p class="text-base font-extrabold text-slate-900">${exam.beratBadan} kg / ${exam.tinggiBadan} cm</p>
        </div>
        <div class="p-3 rounded-xl border border-slate-200 bg-white">
          <p class="text-[11px] text-slate-500 font-bold">IMT / BMI</p>
          <p class="text-base font-extrabold text-slate-900">${bmi.value} <span class="text-[11px] font-bold text-[#0D9488]">(${escapeHtml(bmi.label)})</span></p>
        </div>
      </div>

      <div class="p-3.5 rounded-xl border border-slate-200 bg-white space-y-1.5 text-xs">
        <div class="flex items-center justify-between">
          <span class="font-bold text-slate-600">Klasifikasi Status Klinis:</span>
          ${getStatusBadgeHtml(status)}
        </div>
        <p><span class="font-bold text-slate-600">Keluhan:</span> ${escapeHtml(exam.keluhan)}</p>
        <p><span class="font-bold text-slate-600">Tindak Lanjut:</span> ${escapeHtml(exam.tindakLanjut)}</p>
      </div>

      ${
        alerts.length > 0
          ? `<div class="space-y-1.5">${alerts
              .map(
                (a) =>
                  `<div class="px-3 py-2 rounded-xl text-xs font-bold ${
                    a.level === 'danger' ? 'bg-rose-50 text-rose-800 border border-rose-200' : 'bg-amber-50 text-amber-900 border border-amber-200'
                  }">Peringatan Klinis: ${escapeHtml(a.text)}</div>`
              )
              .join('')}</div>`
          : ''
      }
    `;

    const checkbox = document.getElementById('doubleCheckAgree');
    const confirmBtn = document.getElementById('btnConfirmSaveExam');
    checkbox.checked = false;
    confirmBtn.disabled = true;

    document.getElementById('doubleCheckModal').classList.remove('hidden');
  }

  function confirmSaveExam() {
    if (!state.pendingClinicalPayload) return;
    const { patient, exam } = state.pendingClinicalPayload;
    const targetPatient = state.patients.find((p) => p.id === patient.id);
    if (!targetPatient) return;

    targetPatient.exams.push(exam);
    writeStorage(STORAGE_KEYS.PATIENTS, state.patients);

    logAudit(
      'SIMPAN_PEMERIKSAAN_CKG',
      `Menyimpan pemeriksaan CKG ${targetPatient.nama} (TD ${exam.sistolik}/${exam.diastolik}, GDS ${exam.gds}) — Verifikasi Ganda (Double-Check) Terkonfirmasi`
    );

    document.getElementById('doubleCheckModal').classList.add('hidden');
    document.getElementById('clinicalForm').reset();
    document.getElementById('exDate').value = new Date().toISOString().slice(0, 10);
    state.pendingClinicalPayload = null;

    showToast(`Rekam pemeriksaan CKG ${targetPatient.nama} berhasil disimpan!`, 'success');
    openPatientDetail(targetPatient.id);
  }

  /* ========================================================================
     9. RIWAYAT LONGITUDINAL PASIEN & PRIVACY UNMASKING
     ======================================================================== */
  function openPatientDetail(patientId) {
    state.selectedPatientId = patientId;
    state.unmaskedNikInDetail = false;
    navigateTo('patient-detail', { patientId });
  }

  function renderPatientDetailView(patientId) {
    const patient = state.patients.find((p) => p.id === patientId);
    if (!patient) {
      navigateTo('patients');
      return;
    }

    const actionsWrap = document.getElementById('detailActionButtons');
    const actionBtns = [];
    if (hasPermission('canInputClinical')) {
      actionBtns.push(`<button type="button" id="btnDetailAddExam" class="px-4 py-2 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white font-bold text-sm shadow-sm transition">+ Tambah Pemeriksaan CKG</button>`);
    }
    actionsWrap.innerHTML = actionBtns.join('');
    const addExamBtn = document.getElementById('btnDetailAddExam');
    if (addExamBtn) {
      addExamBtn.addEventListener('click', () => navigateTo('clinical', { patientId: patient.id }));
    }

    const age = calculateAge(patient.tglLahir);
    const status = classifyPatientStatus(patient);
    const displayedNik = state.unmaskedNikInDetail ? patient.nik : maskNik(patient.nik);

    const profileCard = document.getElementById('detailProfileCard');
    profileCard.innerHTML = `
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div class="space-y-1.5">
          <div class="flex flex-wrap items-center gap-2">
            <h2 class="text-xl sm:text-2xl font-extrabold text-slate-900">${escapeHtml(patient.nama)}</h2>
            ${getCategoryBadgeHtml(patient.kategori)}
            ${getStatusBadgeHtml(status)}
          </div>
          <div class="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs sm:text-sm text-slate-600">
            <span>NIK: <strong id="detailNikValue" class="font-mono text-slate-900">${escapeHtml(displayedNik)}</strong></span>
            ${
              hasPermission('canUnmaskNik')
                ? `<button type="button" id="btnToggleNikDetail" class="px-2.5 py-0.5 rounded-lg border border-sky-300 bg-sky-50 hover:bg-sky-100 text-sky-800 font-bold text-xs transition">
                    ${state.unmaskedNikInDetail ? 'Sembunyikan NIK' : 'Buka NIK Lengkap (Audit)'}
                   </button>`
                : '<span class="text-[11px] font-semibold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full">NIK Disensor (SOP Kerahasiaan Kader)</span>'
            }
          </div>
          <p class="text-xs text-slate-500">
            ${patient.jenisKelamin === 'L' ? 'Laki-laki' : 'Perempuan'} &bull; Lahir ${escapeHtml(formatDateId(patient.tglLahir))} (${age} tahun) &bull; ${escapeHtml(patient.desa)} &bull; Telp: ${escapeHtml(patient.noHp)}
          </p>
        </div>

        <div class="text-left md:text-right text-xs text-slate-500 space-y-1">
          <p>Terdaftar: <strong>${escapeHtml(formatDateId(patient.registeredAt))}</strong></p>
          <p>Oleh: <strong>${escapeHtml(patient.registeredBy || '-')}</strong></p>
          ${
            patient.catatanAkses && patient.catatanAkses !== '-'
              ? `<p class="text-amber-800 font-bold bg-amber-50 border border-amber-200 px-3 py-1.5 rounded-xl mt-1">Pendampingan: ${escapeHtml(patient.catatanAkses)}</p>`
              : ''
          }
        </div>
      </div>
    `;

    const toggleNikBtn = document.getElementById('btnToggleNikDetail');
    if (toggleNikBtn) {
      toggleNikBtn.addEventListener('click', () => {
        state.unmaskedNikInDetail = !state.unmaskedNikInDetail;
        if (state.unmaskedNikInDetail) {
          logAudit('BUKA_NIK_LENGKAP', `Membuka sensor NIK lengkap pasien ${patient.nama} pada tampilan detail rekam medis`);
          showToast('NIK lengkap ditampilkan dan dicatat ke dalam Log Audit.', 'info');
        }
        renderPatientDetailView(patient.id);
      });
    }

    const sortedAsc = [...(patient.exams || [])].sort((a, b) => new Date(a.tanggal) - new Date(b.tanggal));
    const sortedDesc = [...sortedAsc].reverse();

    document.getElementById('detailVisitCountBadge').textContent = `${sortedDesc.length} kunjungan`;

    // Render Longitudinal Chart
    if (typeof Chart !== 'undefined') {
      const ctx = document.getElementById('chartPatientLongitudinal');
      if (state.charts.longitudinal) state.charts.longitudinal.destroy();

      if (sortedAsc.length > 0) {
        state.charts.longitudinal = new Chart(ctx, {
          type: 'line',
          data: {
            labels: sortedAsc.map((e) => formatDateId(e.tanggal)),
            datasets: [
              {
                label: 'TD Sistolik (mmHg)',
                data: sortedAsc.map((e) => e.sistolik),
                borderColor: '#EF4444',
                backgroundColor: 'rgba(239, 68, 68, 0.1)',
                tension: 0.3,
                borderWidth: 2.5,
                pointRadius: 4
              },
              {
                label: 'TD Diastolik (mmHg)',
                data: sortedAsc.map((e) => e.diastolik),
                borderColor: '#0284C7',
                backgroundColor: 'rgba(2, 132, 199, 0.1)',
                tension: 0.3,
                borderWidth: 2.5,
                pointRadius: 4
              },
              {
                label: 'Gula Darah Sewaktu (mg/dL)',
                data: sortedAsc.map((e) => e.gds),
                borderColor: '#0D9488',
                backgroundColor: 'rgba(13, 148, 136, 0.1)',
                borderDash: [5, 4],
                tension: 0.3,
                borderWidth: 2.5,
                pointRadius: 4
              }
            ]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: {
                position: 'bottom',
                labels: { boxWidth: 12, font: { size: 11 } }
              }
            },
            scales: {
              y: { beginAtZero: false, grid: { color: '#F1F5F9' } },
              x: { grid: { display: false } }
            }
          }
        });
      }
    }

    // Render Timeline
    const timelineEl = document.getElementById('patientTimelineList');
    if (sortedDesc.length === 0) {
      timelineEl.innerHTML = '<div class="p-5 rounded-2xl bg-slate-50 border border-slate-200 text-sm text-slate-500">Pasien belum memiliki riwayat pemeriksaan klinis CKG.</div>';
      return;
    }

    timelineEl.innerHTML = sortedDesc
      .map((ex) => {
        const bmi = calculateBmi(ex.beratBadan, ex.tinggiBadan);
        const alerts = evaluateClinicalAlerts(ex, patient.jenisKelamin);
        const exStatus = classifyExamStatus(ex, patient.jenisKelamin);
        return `
          <div class="relative pl-5 border-l-2 border-teal-300 space-y-2">
            <span class="w-3 h-3 rounded-full bg-[#0D9488] ring-4 ring-teal-50 absolute -left-[7px] top-1.5"></span>
            <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2.5">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span class="text-sm font-extrabold text-slate-900">${escapeHtml(formatDateId(ex.tanggal))}</span>
                  <span class="text-xs text-slate-500 ml-2">Pemeriksa: ${escapeHtml(ex.pemeriksa)}</span>
                </div>
                <div class="flex items-center gap-2">
                  ${ex.doubleChecked ? '<span class="text-[11px] font-bold px-2 py-0.5 rounded-full bg-teal-50 text-teal-700 border border-teal-200">SOP Double-Check &#10003;</span>' : ''}
                  ${getStatusBadgeHtml(exStatus)}
                </div>
              </div>

              <div class="grid grid-cols-2 sm:grid-cols-5 gap-2 text-xs">
                <div class="p-2 rounded-xl bg-white border border-slate-200">
                  <span class="text-slate-400 block">Tekanan Darah</span>
                  <strong class="text-slate-900">${ex.sistolik}/${ex.diastolik} mmHg</strong>
                </div>
                <div class="p-2 rounded-xl bg-white border border-slate-200">
                  <span class="text-slate-400 block">GDS</span>
                  <strong class="text-slate-900">${ex.gds} mg/dL</strong>
                </div>
                <div class="p-2 rounded-xl bg-white border border-slate-200">
                  <span class="text-slate-400 block">Kolesterol</span>
                  <strong class="text-slate-900">${ex.kolesterol} mg/dL</strong>
                </div>
                <div class="p-2 rounded-xl bg-white border border-slate-200">
                  <span class="text-slate-400 block">Asam Urat</span>
                  <strong class="text-slate-900">${ex.asamUrat} mg/dL</strong>
                </div>
                <div class="p-2 rounded-xl bg-white border border-slate-200">
                  <span class="text-slate-400 block">IMT (${ex.beratBadan}kg/${ex.tinggiBadan}cm)</span>
                  <strong class="text-slate-900">${bmi.value ?? '-'} kg/m²</strong>
                </div>
              </div>

              ${
                alerts.length > 0
                  ? `<div class="flex flex-wrap gap-1.5">${alerts
                      .map(
                        (a) =>
                          `<span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                            a.level === 'danger' ? 'bg-rose-100 text-rose-800' : 'bg-amber-100 text-amber-900'
                          }">${escapeHtml(a.text)}</span>`
                      )
                      .join('')}</div>`
                  : ''
              }

              <div class="text-xs text-slate-700 space-y-1">
                <p><strong>Keluhan:</strong> ${escapeHtml(ex.keluhan)}</p>
                <p><strong>Tindak Lanjut:</strong> ${escapeHtml(ex.tindakLanjut)}</p>
              </div>
            </div>
          </div>
        `;
      })
      .join('');
  }

  /* ========================================================================
     10. REKAPITULASI, EXPORT EXCEL/CSV & CETAK RESMI (WINDOW.PRINT)
     ======================================================================== */
  function getFilteredReportRows() {
    const period = document.getElementById('repMonth')?.value || 'all';
    const desa = document.getElementById('repDesa')?.value || '';
    const kategori = document.getElementById('repKategori')?.value || '';
    const statusFilter = document.getElementById('repStatus')?.value || '';

    const now = new Date();
    const rows = [];

    state.patients.forEach((p) => {
      if (desa && p.desa !== desa) return;
      if (kategori && p.kategori !== kategori) return;

      (p.exams || []).forEach((ex) => {
        const d = new Date(ex.tanggal);
        if (period === 'current' && (d.getFullYear() !== now.getFullYear() || d.getMonth() !== now.getMonth())) {
          return;
        }
        const st = classifyExamStatus(ex, p.jenisKelamin);
        if (statusFilter && st !== statusFilter) return;

        rows.push({
          patient: p,
          exam: ex,
          status: st,
          bmi: calculateBmi(ex.beratBadan, ex.tinggiBadan)
        });
      });
    });

    rows.sort((a, b) => new Date(b.exam.tanggal) - new Date(a.exam.tanggal));
    return rows;
  }

  function renderReportsView() {
    const rows = getFilteredReportRows();
    const summaryEl = document.getElementById('reportSummaryBar');
    const tbody = document.getElementById('reportTableBody');

    const normalCount = rows.filter((r) => r.status === 'Normal').length;
    const riskCount = rows.filter((r) => r.status === 'Risiko Tinggi').length;
    const refCount = rows.filter((r) => r.status === 'Perlu Rujukan').length;

    summaryEl.innerHTML = `
      <div class="bg-white rounded-xl border border-slate-200 p-3.5 card-surface">
        <p class="text-[11px] font-bold text-slate-500 uppercase">Total Kunjungan</p>
        <p class="text-2xl font-extrabold text-slate-900">${rows.length}</p>
      </div>
      <div class="bg-white rounded-xl border border-emerald-200 p-3.5 card-surface">
        <p class="text-[11px] font-bold text-emerald-700 uppercase">Status Normal</p>
        <p class="text-2xl font-extrabold text-emerald-700">${normalCount}</p>
      </div>
      <div class="bg-white rounded-xl border border-amber-200 p-3.5 card-surface">
        <p class="text-[11px] font-bold text-amber-700 uppercase">Risiko Tinggi</p>
        <p class="text-2xl font-extrabold text-amber-700">${riskCount}</p>
      </div>
      <div class="bg-white rounded-xl border border-rose-200 p-3.5 card-surface">
        <p class="text-[11px] font-bold text-rose-700 uppercase">Perlu Rujukan</p>
        <p class="text-2xl font-extrabold text-rose-700">${refCount}</p>
      </div>
    `;

    if (rows.length === 0) {
      tbody.innerHTML = '<tr><td colspan="11" class="py-8 text-center text-slate-500">Tidak ada data pemeriksaan yang sesuai dengan filter laporan.</td></tr>';
      return;
    }

    tbody.innerHTML = rows
      .map(
        (r, idx) => `
        <tr class="hover:bg-slate-50">
          <td class="py-2.5 px-3 font-semibold text-slate-500">${idx + 1}</td>
          <td class="py-2.5 px-3 whitespace-nowrap">${escapeHtml(formatDateId(r.exam.tanggal))}</td>
          <td class="py-2.5 px-3 font-mono text-xs">${escapeHtml(maskNik(r.patient.nik))}</td>
          <td class="py-2.5 px-3 font-bold text-slate-900">${escapeHtml(r.patient.nama)}</td>
          <td class="py-2.5 px-3">${escapeHtml(r.patient.kategori)}</td>
          <td class="py-2.5 px-3 font-bold">${r.exam.sistolik}/${r.exam.diastolik}</td>
          <td class="py-2.5 px-3">${r.exam.gds}</td>
          <td class="py-2.5 px-3">${r.exam.kolesterol} / ${r.exam.asamUrat}</td>
          <td class="py-2.5 px-3">${r.bmi.value ?? '-'}</td>
          <td class="py-2.5 px-3 whitespace-nowrap">${getStatusBadgeHtml(r.status)}</td>
          <td class="py-2.5 px-3 text-xs text-slate-600 max-w-xs">${escapeHtml(r.exam.tindakLanjut)}</td>
        </tr>
      `
      )
      .join('');
  }

  function exportReportsToCsv() {
    if (!hasPermission('canExportReport')) return;
    const rows = getFilteredReportRows();
    if (rows.length === 0) {
      showToast('Tidak ada data untuk diekspor.', 'warning');
      return;
    }

    const headers = [
      'No',
      'Tanggal Pemeriksaan',
      'NIK (Tersensor)',
      'Nama Pasien',
      'Usia (Tahun)',
      'Jenis Kelamin',
      'Desa / Dusun',
      'Kategori Khusus',
      'TD Sistolik (mmHg)',
      'TD Diastolik (mmHg)',
      'GDS (mg/dL)',
      'Kolesterol (mg/dL)',
      'Asam Urat (mg/dL)',
      'Berat Badan (kg)',
      'Tinggi Badan (cm)',
      'IMT',
      'Status Kesehatan',
      'Keluhan Utama',
      'Tindak Lanjut Medis',
      'Pemeriksa'
    ];

    const csvSafe = (val) => {
      const str = String(val ?? '').replace(/"/g, '""');
      return `"${str}"`;
    };

    const lines = [headers.map(csvSafe).join(',')];
    rows.forEach((r, idx) => {
      lines.push(
        [
          idx + 1,
          r.exam.tanggal,
          maskNik(r.patient.nik),
          r.patient.nama,
          calculateAge(r.patient.tglLahir),
          r.patient.jenisKelamin,
          r.patient.desa,
          r.patient.kategori,
          r.exam.sistolik,
          r.exam.diastolik,
          r.exam.gds,
          r.exam.kolesterol,
          r.exam.asamUrat,
          r.exam.beratBadan,
          r.exam.tinggiBadan,
          r.bmi.value ?? '-',
          r.status,
          r.exam.keluhan,
          r.exam.tindakLanjut,
          r.exam.pemeriksa
        ]
          .map(csvSafe)
          .join(',')
      );
    });

    const blob = new Blob(['\uFEFF' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Rekap_CKG_Karangkancana_${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);

    logAudit('EXPORT_LAPORAN', `Mengekspor laporan rekapitulasi CKG ke CSV (${rows.length} baris pemeriksaan)`);
    showToast(`Berhasil mengunduh CSV (${rows.length} data pemeriksaan).`, 'success');
  }

  function printOfficialReport() {
    if (!hasPermission('canExportReport')) return;
    const rows = getFilteredReportRows();
    const printSheet = document.getElementById('printSheet');

    const periodLabel = document.getElementById('repMonth').value === 'current'
      ? `Bulan ${new Date().toLocaleDateString('id-ID', { month: 'long', year: 'numeric' })}`
      : 'Semua Periode Tercatat';

    const normalCount = rows.filter((r) => r.status === 'Normal').length;
    const riskCount = rows.filter((r) => r.status === 'Risiko Tinggi').length;
    const refCount = rows.filter((r) => r.status === 'Perlu Rujukan').length;

    printSheet.innerHTML = `
      <div style="font-family: 'Plus Jakarta Sans', Arial, sans-serif; color: #000;">
        <!-- Kop Surat Resmi -->
        <div style="display:flex; align-items:center; gap:16px; border-bottom: 3px double #0F172A; padding-bottom: 10px; margin-bottom: 14px;">
          <img src="assets/logo-puskesmas.png" alt="Logo Puskesmas" style="height:62px; width:auto;" onerror="this.style.display='none'" />
          <div style="flex:1; text-align:center;">
            <div style="font-size:11pt; font-weight:700; letter-spacing:0.5px;">PEMERINTAH KABUPATEN KUNINGAN</div>
            <div style="font-size:11pt; font-weight:700;">DINAS KESEHATAN</div>
            <div style="font-size:14pt; font-weight:800; color:#0F766E;">UPTD PUSKESMAS KARANGKANCANA</div>
            <div style="font-size:8.5pt; color:#334155;">Jl. Raya Karangkancana Kec. Karangkancana, Kab. Kuningan, Jawa Barat &bull; Sistem Digital CKG-CARE</div>
          </div>
        </div>

        <!-- Judul Laporan -->
        <div style="text-align:center; margin-bottom:12px;">
          <div style="font-size:12pt; font-weight:800; text-transform:uppercase; text-decoration:underline;">LAPORAN REKAPITULASI PEMERIKSAAN CEK KESEHATAN GRATIS (CKG)</div>
          <div style="font-size:9.5pt; margin-top:3px;">Periode: <strong>${escapeHtml(periodLabel)}</strong> &bull; Dicetak pada: ${escapeHtml(formatDateTimeId(new Date().toISOString()))}</div>
        </div>

        <!-- Ringkasan -->
        <div style="display:flex; gap:10px; margin-bottom:12px; font-size:9pt;">
          <div style="flex:1; border:1px solid #334155; padding:6px 8px;">Total Kunjungan: <strong>${rows.length}</strong></div>
          <div style="flex:1; border:1px solid #334155; padding:6px 8px;">Normal: <strong>${normalCount}</strong></div>
          <div style="flex:1; border:1px solid #334155; padding:6px 8px;">Risiko Tinggi: <strong>${riskCount}</strong></div>
          <div style="flex:1; border:1px solid #334155; padding:6px 8px;">Perlu Rujukan: <strong>${refCount}</strong></div>
        </div>

        <!-- Tabel Data -->
        <table>
          <thead>
            <tr>
              <th>No</th>
              <th>Tanggal</th>
              <th>NIK (Tersensor)</th>
              <th>Nama Pasien</th>
              <th>Desa</th>
              <th>Kategori</th>
              <th>TD</th>
              <th>GDS</th>
              <th>Kol/AU</th>
              <th>IMT</th>
              <th>Status & Tindak Lanjut</th>
            </tr>
          </thead>
          <tbody>
            ${
              rows.length === 0
                ? '<tr><td colspan="11" style="text-align:center; padding:12px;">Tidak ada data pemeriksaan.</td></tr>'
                : rows
                    .map(
                      (r, i) => `
                  <tr>
                    <td style="text-align:center;">${i + 1}</td>
                    <td>${escapeHtml(formatDateId(r.exam.tanggal))}</td>
                    <td style="font-family:monospace;">${escapeHtml(maskNik(r.patient.nik))}</td>
                    <td><strong>${escapeHtml(r.patient.nama)}</strong> (${calculateAge(r.patient.tglLahir)} th)</td>
                    <td>${escapeHtml(r.patient.desa.split(' (')[0])}</td>
                    <td>${escapeHtml(r.patient.kategori)}</td>
                    <td>${r.exam.sistolik}/${r.exam.diastolik}</td>
                    <td>${r.exam.gds}</td>
                    <td>${r.exam.kolesterol}/${r.exam.asamUrat}</td>
                    <td>${r.bmi.value ?? '-'}</td>
                    <td><strong>${escapeHtml(r.status)}</strong> — ${escapeHtml(r.exam.tindakLanjut)}</td>
                  </tr>
                `
                    )
                    .join('')
            }
          </tbody>
        </table>

        <!-- Blok Tanda Tangan Resmi -->
        <div class="avoid-break" style="display:flex; justify-content:space-between; margin-top:26px; font-size:9.5pt;">
          <div style="width:45%; text-align:center;">
            <div>Mengetahui,</div>
            <div style="font-weight:700;">Kepala UPTD Puskesmas Karangkancana</div>
            <div style="height:58px;"></div>
            <div style="font-weight:800; text-decoration:underline;">dr. H. Wahyu Hidayat, M.Kes.</div>
            <div>NIP. 19760412 200501 1 008</div>
          </div>
          <div style="width:45%; text-align:center;">
            <div>Karangkancana, ${escapeHtml(formatDateId(new Date().toISOString()))}</div>
            <div style="font-weight:700;">Petugas Pencatat / Koordinator CKG</div>
            <div style="height:58px;"></div>
            <div style="font-weight:800; text-decoration:underline;">${escapeHtml(state.currentUser.name)}</div>
            <div>${escapeHtml(state.currentUser.roleLabel)}</div>
          </div>
        </div>
      </div>
    `;

    logAudit('EXPORT_LAPORAN', `Mencetak laporan resmi kop surat UPTD Puskesmas Karangkancana (${rows.length} baris)`);
    setTimeout(() => {
      window.print();
    }, 150);
  }

  /* ========================================================================
     11. LOG AUDIT AKTIVITAS (AUDIT TRAIL)
     ======================================================================== */
  function renderAuditView() {
    const query = (document.getElementById('auditSearch')?.value || '').trim().toLowerCase();
    const actFilter = document.getElementById('auditActionFilter')?.value || '';

    const filtered = state.auditLogs.filter((log) => {
      if (actFilter && log.action !== actFilter) return false;
      if (query) {
        const hay = `${log.actor} ${log.role} ${log.action} ${log.detail}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });

    document.getElementById('auditCountBadge').textContent = `${filtered.length} log tercatat`;
    const tbody = document.getElementById('auditTableBody');
    if (!tbody) return;

    if (filtered.length === 0) {
      tbody.innerHTML = '<tr><td colspan="5" class="py-8 text-center text-slate-500">Belum ada log aktivitas yang sesuai filter.</td></tr>';
      return;
    }

    tbody.innerHTML = filtered
      .map(
        (log) => `
        <tr class="hover:bg-slate-50">
          <td class="py-3 px-4 whitespace-nowrap text-xs text-slate-600">${escapeHtml(formatDateTimeId(log.timestamp))}</td>
          <td class="py-3 px-4 font-bold text-slate-900">${escapeHtml(log.actor)}</td>
          <td class="py-3 px-4 text-xs text-slate-600">${escapeHtml(log.role)}</td>
          <td class="py-3 px-4 whitespace-nowrap">
            <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-teal-50 text-teal-800 border border-teal-200">${escapeHtml(log.action)}</span>
          </td>
          <td class="py-3 px-4 text-xs sm:text-sm text-slate-700">${escapeHtml(log.detail)}</td>
        </tr>
      `
      )
      .join('');
  }

  /* ========================================================================
     12. PANDUAN PENGGUNAAN & SOP DIGITAL (PEMBERDAYAAN PETUGAS)
     ======================================================================== */
  const GUIDE_STEPS_BY_ROLE = {
    admin: [
      'Login menggunakan akun Petugas Administrasi di halaman awal (atau gunakan tombol Quick Login).',
      'Buka menu Manajemen Pasien untuk mencari riwayat warga dalam hitungan < 2 detik berdasarkan NIK, Nama, atau Dusun.',
      'Klik "+ Registrasi Pasien Baru" apabila warga belum terdaftar; sistem otomatis menandai kategori Lansia saat usia >= 60 tahun.',
      'Klik tombol "Verifikasi Data" pada pasien rujukan Kader Posyandu untuk memastikan kelengkapan administrasi kependudukan.',
      'Buka menu Rekapitulasi & Laporan untuk mengunduh file Excel/CSV atau mencetak laporan bulanan dengan kop surat resmi.'
    ],
    nakes: [
      'Login sebagai Petugas Kesehatan / Nakes untuk membuka akses penuh pencatatan medis klinis.',
      'Pilih pasien dari menu Manajemen Pasien (klik "Periksa") atau langsung melalui menu Pemeriksaan Klinis CKG.',
      'Input Tekanan Darah, GDS, Kolesterol, Asam Urat, Berat Badan, dan Tinggi Badan — IMT & Peringatan Klinis otomatis muncul.',
      'Klik "Tinjau & Verifikasi Ganda (SOP)", periksa ulang ringkasan angka pada jendela Double-Check, centang pernyataan verifikasi, lalu simpan.',
      'Pantau grafik perkembangan tekanan darah dan gula darah pasien secara longitudinal melalui tombol "Riwayat".'
    ],
    kader: [
      'Login sebagai Kader Posyandu untuk menjembatani warga rentan (Lansia, Disabilitas, Akses Terbatas) dengan Puskesmas.',
      'Gunakan tombol "+ Rujukan Awal Posyandu" di menu Manajemen Pasien untuk mendaftarkan warga agar memperoleh prioritas layanan di loket.',
      'Isi catatan pendampingan khusus (misal: butuh kursi roda atau pendengaran menurun) agar petugas Puskesmas siap menyambut.',
      'Setelah pelayanan, isi "Panel Survei Kepuasan & Umpan Balik" di Dashboard untuk menyuarakan evaluasi mutu layanan masyarakat.',
      'Aktifkan "Mode Ramah Lansia / Aksesibilitas" di header saat mendampingi warga membaca informasi di layar.'
    ],
    kepala: [
      'Login sebagai Kepala UPTD Puskesmas untuk mengawasi seluruh indikator keberhasilan program CKG-CARE.',
      'Pantau 4 KPI real-time di Dashboard Eksekutif serta grafik tren kunjungan bulanan dan proporsi risiko kesehatan warga.',
      'Tinjau aspirasi dan skor kepuasan masyarakat pada Panel Evaluasi Partisipatif sebagai bahan rapat koordinasi internal.',
      'Audit kepatuhan SOP dan keamanan pembukaan NIK pasien secara berkala melalui menu Log Audit (Audit Trail).',
      'Cetak laporan rekapitulasi resmi dengan tanda tangan Kepala UPTD Puskesmas langsung dari menu Rekapitulasi & Laporan.'
    ]
  };

  const CHECKLIST_ITEMS = [
    'Saya mampu login sesuai peran resmi dan menjaga kerahasiaan akun serta data pasien.',
    'Saya mampu mencari riwayat pasien kurang dari 2 detik tanpa membuka buku register kertas.',
    'Saya memahami kewajiban Double-Check (Verifikasi Ganda) sebelum menyimpan data medis CKG.',
    'Saya mampu mengaktifkan Mode Ramah Lansia serta mencetak atau mengekspor rekap laporan CSV.'
  ];

  function renderGuideView() {
    // Role tabs
    document.querySelectorAll('.guide-tab-btn').forEach((btn) => {
      const active = btn.dataset.guideRole === state.activeGuideRole;
      btn.className = `guide-tab-btn px-3.5 py-2 rounded-xl text-xs font-bold transition ${
        active ? 'bg-[#0D9488] text-white shadow-sm' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
      }`;
    });

    const steps = GUIDE_STEPS_BY_ROLE[state.activeGuideRole] || [];
    document.getElementById('guideRoleContent').innerHTML = `
      <ol class="space-y-2.5 list-decimal list-inside text-slate-800">
        ${steps.map((s) => `<li class="leading-relaxed font-medium">${escapeHtml(s)}</li>`).join('')}
      </ol>
    `;

    document.getElementById('sopRulesList').innerHTML = SOP_RULES.map(
      (r) => `
      <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-3">
        <span class="w-7 h-7 rounded-lg bg-[#0D9488] text-white font-extrabold text-xs flex items-center justify-center shrink-0">${escapeHtml(r.number)}</span>
        <div>
          <h4 class="text-sm font-extrabold text-slate-900">${escapeHtml(r.title)}</h4>
          <p class="text-xs text-slate-600 mt-0.5 leading-relaxed">${escapeHtml(r.description)}</p>
        </div>
      </div>
    `
    ).join('');

    document.getElementById('mitigationList').innerHTML = MITIGATION_STRATEGIES.map(
      (m) => `
      <div class="p-3 rounded-xl bg-sky-50/70 border border-sky-200">
        <h4 class="text-xs sm:text-sm font-extrabold text-sky-950">${escapeHtml(m.title)}</h4>
        <p class="text-xs text-slate-700 mt-0.5 leading-relaxed">${escapeHtml(m.desc)}</p>
      </div>
    `
    ).join('');

    const doneCount = state.checklist.filter(Boolean).length;
    document.getElementById('checklistProgress').textContent = `${doneCount}/${CHECKLIST_ITEMS.length} selesai`;
    document.getElementById('guideChecklist').innerHTML = CHECKLIST_ITEMS.map(
      (label, idx) => `
      <label class="flex items-start gap-2.5 cursor-pointer select-none">
        <input type="checkbox" data-check-idx="${idx}" ${state.checklist[idx] ? 'checked' : ''} class="mt-0.5 w-4 h-4 accent-[#0D9488] rounded cursor-pointer shrink-0" />
        <span class="${state.checklist[idx] ? 'line-through text-slate-500' : 'text-slate-800'}">${escapeHtml(label)}</span>
      </label>
    `
    ).join('');

    document.querySelectorAll('[data-check-idx]').forEach((cb) => {
      cb.addEventListener('change', () => {
        const i = Number(cb.dataset.checkIdx);
        state.checklist[i] = cb.checked;
        writeStorage(STORAGE_KEYS.CHECKLIST, state.checklist);
        renderGuideView();
      });
    });
  }

  /* ========================================================================
     13. EVENT BINDINGS & BOOTSTRAP
     ======================================================================== */
  function bindEvents() {
    // Elderly accessibility buttons (header + login screen)
    document.querySelectorAll('[data-action="toggle-elderly"]').forEach((btn) => {
      btn.addEventListener('click', toggleElderlyMode);
    });

    // Login Form (Tahap 1 -> memicu Verifikasi Dua Langkah 2FA)
    document.getElementById('loginForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const uname = document.getElementById('loginUsername').value.trim().toLowerCase();
      const pwd = document.getElementById('loginPassword').value;
      const errEl = document.getElementById('loginError');

      const matched = STAFF_ACCOUNTS.find((u) => u.username === uname && u.password === pwd);
      if (!matched) {
        errEl.textContent = 'Username atau kata sandi tidak valid. Gunakan akun demo (kepala / nakes / admin / kader) dengan sandi: 123.';
        errEl.classList.remove('hidden');
        return;
      }
      errEl.classList.add('hidden');
      startTwoFactorChallenge(matched, 'login');
    });

    // Two-Factor Authentication (2FA) Controls & Lock Session
    document.getElementById('twoFactorForm').addEventListener('submit', (e) => {
      e.preventDefault();
      handleVerifyTwoFactor();
    });
    document.getElementById('btnFillDemoOtp').addEventListener('click', () => {
      if (state.twoFactor.otpCode) {
        document.getElementById('twoFactorOtpInput').value = state.twoFactor.otpCode;
        document.getElementById('twoFactorError').classList.add('hidden');
      }
    });
    document.getElementById('btnResendOtp').addEventListener('click', () => {
      const user = state.twoFactor.pendingUser;
      if (!user) return;
      const lockedUntil = state.twoFactor.lockedUntilByUser[user.id] || 0;
      if (lockedUntil > Date.now()) {
        updateTwoFactorTimer();
        return;
      }
      issueFreshOtp();
      updateTwoFactorTimer();
      document.getElementById('twoFactorOtpInput').value = '';
      document.getElementById('twoFactorError').classList.add('hidden');
      showToast('Kode OTP 6-digit baru telah dikirim ke Authenticator.', 'info');
    });
    document.getElementById('btnCancelTwoFactor').addEventListener('click', cancelTwoFactorChallenge);
    document.getElementById('btnCancelTwoFactorTop').addEventListener('click', cancelTwoFactorChallenge);
    document.getElementById('btnLockSession').addEventListener('click', lockSession);

    // Logout & Sidebar Mobile Controls
    document.getElementById('btnLogout').addEventListener('click', logout);
    document.getElementById('btnSidebarToggle').addEventListener('click', openMobileSidebar);
    document.getElementById('btnCloseSidebar').addEventListener('click', closeMobileSidebar);
    document.getElementById('sidebarBackdrop').addEventListener('click', closeMobileSidebar);

    // Survey Form (Participatory Evaluation)
    document.getElementById('surveyForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const newSurvey = {
        id: `SRV-${Date.now().toString().slice(-5)}`,
        tanggal: new Date().toISOString().slice(0, 10),
        pengirim: document.getElementById('srvSender').value.trim(),
        desa: document.getElementById('srvDesa').value,
        namaPasien: document.getElementById('srvPatientRef').value.trim(),
        rating: Number(document.getElementById('srvRating').value),
        kecepatanLayanan: document.getElementById('srvSpeed').value,
        aksesibilitasRamah: document.getElementById('srvAccess').value,
        komentar: document.getElementById('srvComment').value.trim()
      };
      state.surveys.unshift(newSurvey);
      writeStorage(STORAGE_KEYS.SURVEYS, state.surveys);
      logAudit('UMPAN_BALIK_MASYARAKAT', `Mencatat survei kepuasan masyarakat dari ${newSurvey.pengirim} (Rating ${newSurvey.rating}/5)`);
      e.target.reset();
      document.getElementById('srvSender').value = `${state.currentUser.name} (${state.currentUser.roleLabel})`;
      renderSurveys();
      showToast('Terima kasih! Umpan balik masyarakat berhasil dicatat.', 'success');
    });

    // Patient Search & Filters
    ['patientSearchInput', 'filterDesa', 'filterKategori', 'filterStatus'].forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.addEventListener(id === 'patientSearchInput' ? 'input' : 'change', filterAndRenderPatientTable);
    });

    document.getElementById('btnResetFilters').addEventListener('click', () => {
      document.getElementById('patientSearchInput').value = '';
      document.getElementById('filterDesa').value = '';
      document.getElementById('filterKategori').value = '';
      document.getElementById('filterStatus').value = '';
      filterAndRenderPatientTable();
    });

    // Patient Modal Form (Register / Edit / Referral)
    document.getElementById('pTglLahir').addEventListener('change', () => updateBirthdateAgePreview(true));

    document.getElementById('patientForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const editId = document.getElementById('pEditId').value;
      const nik = document.getElementById('pNik').value.trim();

      if (!/^\d{16}$/.test(nik)) {
        showToast('NIK harus terdiri dari tepat 16 digit angka.', 'error');
        return;
      }

      const duplicateNik = state.patients.find((p) => p.nik === nik && p.id !== editId);
      if (duplicateNik) {
        showToast(`NIK sudah terdaftar atas nama ${duplicateNik.nama}.`, 'warning');
        return;
      }

      const payload = {
        nik,
        nama: document.getElementById('pNama').value.trim(),
        tglLahir: document.getElementById('pTglLahir').value,
        jenisKelamin: document.getElementById('pJk').value,
        desa: document.getElementById('pDesa').value,
        noHp: document.getElementById('pNoHp').value.trim(),
        kategori: document.getElementById('pKategori').value,
        catatanAkses: document.getElementById('pCatatanAkses').value.trim() || '-'
      };

      if (editId) {
        const idx = state.patients.findIndex((p) => p.id === editId);
        if (idx !== -1) {
          state.patients[idx] = { ...state.patients[idx], ...payload };
          logAudit('EDIT_PASIEN', `Memperbarui identitas pasien ${payload.nama} (${maskNik(payload.nik)})`);
          showToast(`Data ${payload.nama} berhasil diperbarui.`, 'success');
        }
      } else {
        const isKader = state.currentUser.role === 'kader';
        const newPatient = {
          id: `PSN-${Date.now().toString().slice(-5)}`,
          ...payload,
          verifiedByAdmin: !isKader,
          registeredAt: new Date().toISOString().slice(0, 10),
          registeredBy: state.currentUser.name,
          exams: []
        };
        state.patients.unshift(newPatient);
        logAudit(
          isKader ? 'RUJUKAN_POSYANDU' : 'REGISTRASI_PASIEN',
          `${isKader ? 'Mengirim rujukan awal Posyandu' : 'Mendaftarkan pasien baru'}: ${newPatient.nama} (${newPatient.kategori}, ${newPatient.desa})`
        );
        showToast(
          isKader
            ? `Rujukan Posyandu untuk ${newPatient.nama} berhasil dikirim ke loket Puskesmas!`
            : `Pasien baru ${newPatient.nama} berhasil didaftarkan.`,
          'success'
        );
      }

      writeStorage(STORAGE_KEYS.PATIENTS, state.patients);
      document.getElementById('patientModal').classList.add('hidden');
      if (state.currentView === 'patients') filterAndRenderPatientTable();
      if (state.currentView === 'dashboard') renderDashboard();
    });

    // Clinical View Listeners
    document.getElementById('clinicalPatientSearch').addEventListener('input', () => populateClinicalPatientSelect());
    document.getElementById('clinicalPatientSelect').addEventListener('change', updateSelectedClinicalPatientCard);

    ['exSys', 'exDia', 'exGds', 'exChol', 'exUric', 'exWeight', 'exHeight'].forEach((id) => {
      document.getElementById(id).addEventListener('input', updateLiveClinicalFeedback);
    });

    document.getElementById('btnResetClinicalForm').addEventListener('click', () => {
      setTimeout(() => {
        document.getElementById('exDate').value = new Date().toISOString().slice(0, 10);
        updateLiveClinicalFeedback();
      }, 10);
    });

    document.getElementById('clinicalForm').addEventListener('submit', (e) => {
      e.preventDefault();
      if (!hasPermission('canInputClinical')) {
        showToast('Anda tidak memiliki izin untuk menginput pemeriksaan klinis.', 'error');
        return;
      }

      const patientId = document.getElementById('clinicalPatientSelect').value;
      const patient = state.patients.find((p) => p.id === patientId);
      if (!patient) {
        showToast('Silakan pilih pasien terlebih dahulu.', 'warning');
        return;
      }

      const followUpMain = document.getElementById('exFollowUp').value;
      const followUpNote = document.getElementById('exFollowUpNote').value.trim();

      const exam = {
        id: `EXM-${Date.now().toString().slice(-5)}`,
        tanggal: document.getElementById('exDate').value,
        sistolik: Number(document.getElementById('exSys').value),
        diastolik: Number(document.getElementById('exDia').value),
        gds: Number(document.getElementById('exGds').value),
        kolesterol: Number(document.getElementById('exChol').value),
        asamUrat: Number(document.getElementById('exUric').value),
        beratBadan: Number(document.getElementById('exWeight').value),
        tinggiBadan: Number(document.getElementById('exHeight').value),
        keluhan: document.getElementById('exComplaint').value.trim(),
        tindakLanjut: followUpNote ? `${followUpMain} — ${followUpNote}` : followUpMain,
        pemeriksa: state.currentUser.name,
        doubleChecked: true
      };

      openDoubleCheckModal({ patient, exam });
    });

    // Double Check Modal Controls
    document.getElementById('doubleCheckAgree').addEventListener('change', (e) => {
      document.getElementById('btnConfirmSaveExam').disabled = !e.target.checked;
    });
    document.getElementById('btnConfirmSaveExam').addEventListener('click', confirmSaveExam);

    // Patient Detail Back
    document.getElementById('btnBackToPatients').addEventListener('click', () => navigateTo('patients'));

    // Reports View Controls
    ['repMonth', 'repDesa', 'repKategori', 'repStatus'].forEach((id) => {
      document.getElementById(id).addEventListener('change', renderReportsView);
    });
    document.getElementById('btnExportCsv').addEventListener('click', exportReportsToCsv);
    document.getElementById('btnPrintReport').addEventListener('click', printOfficialReport);

    // Audit Filters
    document.getElementById('auditSearch').addEventListener('input', renderAuditView);
    document.getElementById('auditActionFilter').addEventListener('change', renderAuditView);

    // Guide Role Tabs & Reset Demo Data
    document.querySelectorAll('.guide-tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activeGuideRole = btn.dataset.guideRole;
        renderGuideView();
      });
    });

    document.getElementById('btnResetDemoData').addEventListener('click', () => {
      state.patients = structuredCloneSafe(INITIAL_PATIENTS);
      state.surveys = structuredCloneSafe(INITIAL_SURVEYS);
      state.auditLogs = structuredCloneSafe(INITIAL_AUDIT_LOGS);
      state.checklist = [false, false, false, false];
      writeStorage(STORAGE_KEYS.PATIENTS, state.patients);
      writeStorage(STORAGE_KEYS.SURVEYS, state.surveys);
      writeStorage(STORAGE_KEYS.AUDIT, state.auditLogs);
      writeStorage(STORAGE_KEYS.CHECKLIST, state.checklist);
      logAudit('RESET_DEMO_DATA', 'Mengembalikan data simulasi awal Puskesmas Karangkancana');
      renderGuideView();
      showToast('Seluruh data demo berhasil dikembalikan ke kondisi awal!', 'info');
    });

    // Close Modal Buttons & Backdrop Click
    document.querySelectorAll('[data-close-modal]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.getElementById(btn.dataset.closeModal).classList.add('hidden');
      });
    });

    document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
      backdrop.addEventListener('click', (e) => {
        if (e.target !== backdrop) return;
        if (backdrop.id === 'twoFactorModal') {
          if (state.twoFactor.mode === 'login') cancelTwoFactorChallenge();
          return;
        }
        backdrop.classList.add('hidden');
      });
    });
  }

  function init() {
    loadInitialState();
    applyElderlyMode();
    renderQuickLoginCards();
    populateDesaDropdowns();
    bindEvents();

    if (state.currentUser) {
      showAppShell();
      navigateTo('dashboard');
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})();
