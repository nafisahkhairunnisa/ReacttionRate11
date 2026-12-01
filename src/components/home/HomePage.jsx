import { useRef } from 'react';
import { COURSE_CHAPTERS } from '../../data/courseChapters';
import { useCourseProgress } from '../../hooks/useCourseProgress';
import { useAuth } from '../../hooks/useAuth';
import { ChemistryLabDecor } from '../chemistry/ChemistryLabDecor';
import { Button } from '../common/Button';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';
import { ProgressBar } from '../common/ProgressBar';

const USAGE_STEPS = [
  {
    step: 1,
    title: 'Masuk dengan Akun Terdaftar',
    desc: 'Login menggunakan Email atau Akun Google (Siswa memilih kelas, Guru memasukkan kode khusus guru).'
  },
  {
    step: 2,
    title: 'Ikuti Peta Konsep & Pilih Modul 1 s.d. 5',
    desc: 'Pelajari materi secara berurutan mulai dari Modul 1 hingga Modul 5. Setiap subbab dilengkapi penanda "Tandai Selesai".'
  },
  {
    step: 3,
    title: 'Lakukan Simulasi & Lab Virtual',
    desc: 'Eksplorasi tumbukan partikel 2D PhET, 3 eksperimen Lab Virtual, kalkulator stoikiometri, dan solver orde reaksi.'
  },
  {
    step: 4,
    title: 'Kerjakan Kuis 5 Soal di Setiap Modul',
    desc: 'Di akhir tiap modul (Modul 1–5), kerjakan kuis latihan 5 soal pilihan ganda untuk menguji penguasaan materi bab tersebut.'
  },
  {
    step: 5,
    title: 'Evaluasi Akhir (20 Soal C3–C5) & Sertifikat',
    desc: 'Selesaikan Kuis Komprehensif 20 soal berlevel HOTS (C3–C5), lalu klaim dan cetak Sertifikat Kelulusan Digital di Modul 5 (KKM ≥ 70).'
  }
];

const MODULE_LEARNING_INFO = {
  1: {
    badge: 'Dasar Kinetika',
    icon: '🧪',
    topics: [
      'Definisi laju reaksi (r) dan tanda perubahan reaktan (−) vs produk (+)',
      'Perbedaan laju rata-rata dan laju sesaat (gradien garis singgung)',
      'Hubungan perbandingan koefisien stoikiometri 2N₂O₅ → 4NO₂ + O₂',
      'Kuis Latihan Modul 1 (5 Soal Pilihan Ganda)'
    ]
  },
  2: {
    badge: 'Mikroskopis & Praktikum',
    icon: '⚗️',
    topics: [
      'Syarat tumbukan efektif: orientasi molekul tepat & energi kinetik E ≥ Eₐ',
      'Pengaruh konsentrasi, luas permukaan, suhu, dan katalis terhadap laju',
      'Simulator Tumbukan Partikel 2D (PhET) & Lab Virtual 3 Eksperimen',
      'Kuis Latihan Modul 2 (5 Soal Pilihan Ganda)'
    ]
  },
  3: {
    badge: 'Analisis Matematis',
    icon: '📊',
    topics: [
      'Hukum laju r = k[A]ᵐ[B]ⁿ dan penentuan satuan tetapan laju k',
      'Menghitung orde reaksi dari data percobaan awal & grafik Orde 0, 1, 2',
      'Solver 4 langkah & Prediktor Laju Reaksi Interaktif',
      'Kuis Latihan Modul 3 (5 Soal Pilihan Ganda)'
    ]
  },
  4: {
    badge: 'Energetika & Industri',
    icon: '⚡',
    topics: [
      'Diagram profil energi reaksi eksoterm vs endoterm & kompleks teraktivasi',
      'Jalur reaksi alternatif berkatalis dan tahap penentu laju (RDS)',
      'Penerapan kinetika kimia pada proses Haber-Bosch & enzim biologis',
      'Kuis Latihan Modul 4 (5 Soal Pilihan Ganda)'
    ]
  },
  5: {
    badge: 'Evaluasi & Sertifikasi',
    icon: '🎓',
    topics: [
      'Rekap hasil Evaluasi Komprehensif (20 Soal Level C3–C5)',
      'Analisis diagnostik penguasaan konsep & rekomendasi remedial per bab',
      'Kuis Sintesis Modul 5 (5 Soal) & Penerbitan Sertifikat Kelulusan Digital',
      'Verifikasi ketuntasan belajar KKM (nilai minimal 70)'
    ]
  }
};

/**
 * HomePage Component - ChemVerse
 * Dashboard utama pembelajaran Kinetika Kimia Kelas 11 SMA.
 * Tanpa mode tamu — seluruh modul dan dashboard belajar mensyaratkan login.
 */
export function HomePage({ onNavigate }) {
  const { progressPercent, isSubchapterComplete } = useCourseProgress();
  const { currentUser, isLoggedIn } = useAuth();
  const moduleSectionRef = useRef(null);

  const handleScrollToModules = () => {
    if (moduleSectionRef.current) {
      moduleSectionRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Jika belum login, tampilkan gerbang masuk terpusat (tanpa mode tamu)
  if (!isLoggedIn) {
    return (
      <div className="home-page-container">
        <section className="hero-section hero-section--split" aria-labelledby="hero-title">
          <div className="hero-main-col">
            <div className="hero-badge-row hero-badge-row--left">
              <Badge variant="primary" className="hero-tag">CHEMVERSE • KINETIKALAB 11</Badge>
              <span className="hero-phase">Fase F • Kurikulum Merdeka</span>
            </div>

            <h1 id="hero-title" className="hero-main-title hero-main-title--left">
              Kuasai Konsep <span className="highlight-text">Laju Reaksi Kimia</span> Secara Interaktif
            </h1>

            <p className="hero-description hero-description--left">
              Platform pembelajaran digital Laju Reaksi Kimia SMA Kelas 11. Silakan masuk dengan
              <strong> Akun Google</strong> atau <strong>Email</strong> Anda untuk mengakses dashboard,
              peta konsep, Modul 1 sampai Modul 5, laboratorium virtual, dan kuis evaluasi.
            </p>

            <div className="hero-cta-center-login hero-cta-left">
              <Button
                variant="primary"
                size="lg"
                className="btn-hero-login-center"
                onClick={() => onNavigate('login')}
              >
                🔐 Masuk ke ChemVerse (Email / Akun Google) →
              </Button>
              <p className="hero-login-subtext">
                Akses belajar dan pencatatan skor tersedia setelah Anda masuk sebagai Siswa atau Guru.
              </p>
            </div>
          </div>

          <div className="hero-decor-col">
            <ChemistryLabDecor />
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="home-page-container">
      {/* 1. HERO DASHBOARD: Identitas, Animasi Kimia, & Progres */}
      <section className="hero-section hero-section--split" aria-labelledby="hero-title">
        <div className="hero-main-col">
          <div className="hero-badge-row hero-badge-row--left">
            <Badge variant="primary" className="hero-tag">DASHBOARD BELAJAR • CHEMVERSE</Badge>
            <span className="hero-phase">Fase F • Kelas 11 SMA</span>
            <Badge variant="effective">Aktif: {currentUser?.name}</Badge>
          </div>

          <h1 id="hero-title" className="hero-main-title hero-main-title--left">
            Dashboard Pembelajaran <span className="highlight-text">Laju Reaksi Kimia</span>
          </h1>

          <p className="hero-description hero-description--left">
            Selamat datang di pusat kendali belajar kinetika kimia. Ikuti petunjuk penggunaan di bawah ini,
            pelajari peta konsep, dan jelajahi Modul 1 hingga Modul 5 secara bertahap.
          </p>

          <div className="hero-cta-group hero-cta-group--left">
            <Button
              variant="primary"
              size="lg"
              className="btn-hero-start"
              onClick={() => onNavigate('modul-1')}
            >
              🚀 Mulai Belajar Modul 1
            </Button>
            <Button
              variant="primary"
              size="lg"
              className="btn-hero-quiz"
              onClick={() => onNavigate('kuis')}
            >
              📝 Kuis Evaluasi (20 Soal C3–C5)
            </Button>
            <Button
              variant="secondary"
              size="lg"
              className="btn-hero-outline"
              onClick={handleScrollToModules}
            >
              📋 Pilih Modul 1–5
            </Button>
          </div>

          {/* Ringkasan Progres Belajar */}
          <div className="hero-progress-card">
            <div className="progress-info-row">
              <span className="progress-title">Progres Ketuntasan Kursus Anda:</span>
              <span className="progress-percentage">{progressPercent}%</span>
            </div>
            <ProgressBar percent={progressPercent} />
            <div className="progress-meta">
              <span>Progres tersimpan otomatis di akun &amp; perangkat Anda</span>
              <span>Notasi Laju Reaksi Baku: r (M · s⁻¹)</span>
            </div>
          </div>
        </div>

        {/* Dekorasi Animasi Peralatan Lab Kimia */}
        <div className="hero-decor-col">
          <ChemistryLabDecor />
        </div>
      </section>

      {/* 2. PETUNJUK PENGGUNAAN WEBSITE SECARA RUNTUT */}
      <section className="usage-guide-section" aria-labelledby="guide-title">
        <div className="section-title-wrap">
          <span className="section-eyebrow">PANDUAN LANGKAH DEMI LANGKAH</span>
          <h2 id="guide-title" className="section-main-title">Petunjuk Penggunaan Website Secara Runtut</h2>
          <p className="section-lead-text">
            Ikuti urutan belajar berikut agar pemahaman konsep makroskopis, mikroskopis, dan matematis laju reaksi terbentuk secara utuh:
          </p>
        </div>

        <div className="usage-steps-grid">
          {USAGE_STEPS.map((item) => (
            <div key={item.step} className="usage-step-card">
              <div className="usage-step-num" aria-hidden="true">0{item.step}</div>
              <div className="usage-step-body">
                <h3 className="usage-step-title">{item.title}</h3>
                <p className="usage-step-desc">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. PETA KONSEP MATERI LAJU REAKSI */}
      <section className="concept-map-section" aria-labelledby="concept-map-title">
        <div className="section-title-wrap">
          <span className="section-eyebrow">STRUKTUR PENGETAHUAN</span>
          <h2 id="concept-map-title" className="section-main-title">Peta Konsep Materi Laju Reaksi</h2>
          <p className="section-lead-text">
            Klik setiap cabang pada peta konsep di bawah ini untuk langsung membuka modul terkait:
          </p>
        </div>

        <div className="concept-map-canvas">
          {/* Simpul Pusat Peta Konsep */}
          <div className="cmap-root-wrapper">
            <div className="cmap-root-node">
              <span className="cmap-root-badge">TOPIK UTAMA FASE F</span>
              <h3>LAJU REAKSI KIMIA (r)</h3>
              <p>Perubahan konsentrasi pereaksi (−Δ[R]/Δt) atau hasil reaksi (+Δ[P]/Δt) per satuan waktu</p>
            </div>
          </div>

          <div className="cmap-connector-line" aria-hidden="true" />

          {/* 5 Cabang Utama Peta Konsep */}
          <div className="cmap-branches-grid">
            <button type="button" className="cmap-branch-node" onClick={() => onNavigate('modul-1')}>
              <span className="cmap-branch-tag">Modul 1 • Konsep &amp; Stoikiometri</span>
              <h4>Cara Menyatakan Laju</h4>
              <ul>
                <li>Laju rata-rata vs sesaat (tangen)</li>
                <li>Tanda (−) Reaktan &amp; (+) Produk</li>
                <li>Perbandingan koefisien setara</li>
              </ul>
            </button>

            <button type="button" className="cmap-branch-node" onClick={() => onNavigate('modul-2')}>
              <span className="cmap-branch-tag">Modul 2 • Teori Tumbukan</span>
              <h4>4 Faktor Penentu Laju</h4>
              <ul>
                <li>Orientasi tepat &amp; E ≥ Eₐ</li>
                <li>Konsentrasi &amp; Luas Permukaan</li>
                <li>Suhu &amp; Katalis (Lab Virtual)</li>
              </ul>
            </button>

            <button type="button" className="cmap-branch-node" onClick={() => onNavigate('modul-3')}>
              <span className="cmap-branch-tag">Modul 3 • Persamaan Laju</span>
              <h4>Orde Reaksi &amp; Tetapan k</h4>
              <ul>
                <li>Hukum laju r = k[A]ᵐ[B]ⁿ</li>
                <li>Grafik &amp; sifat Orde 0, 1, dan 2</li>
                <li>Analisis data percobaan tabel</li>
              </ul>
            </button>

            <button type="button" className="cmap-branch-node" onClick={() => onNavigate('modul-4')}>
              <span className="cmap-branch-tag">Modul 4 • Energetika</span>
              <h4>Energi Aktivasi &amp; Mekanisme</h4>
              <ul>
                <li>Kurva Eksoterm &amp; Endoterm</li>
                <li>Kompleks teraktivasi &amp; jalur katalis</li>
                <li>Tahap penentu laju &amp; industri</li>
              </ul>
            </button>

            <button type="button" className="cmap-branch-node" onClick={() => onNavigate('modul-5')}>
              <span className="cmap-branch-tag">Modul 5 • Evaluasi Akhir</span>
              <h4>Penguasaan &amp; Sertifikasi</h4>
              <ul>
                <li>Uji komprehensif 20 soal C3–C5</li>
                <li>Analisis diagnostik per modul</li>
                <li>Sertifikat kelulusan resmi</li>
              </ul>
            </button>
          </div>
        </div>
      </section>

      {/* 4. TOMBOL & DAFTAR MODUL 1 S.D. 5 BESERTA INFORMASI MATERI */}
      <section className="all-modules-section" ref={moduleSectionRef} aria-labelledby="modules-title">
        <div className="section-title-wrap">
          <span className="section-eyebrow">NAVIGASI MODUL PEMBELAJARAN</span>
          <h2 id="modules-title" className="section-main-title">Pilih Modul Pembelajaran (Modul 1 s.d. Modul 5)</h2>
          <p className="section-lead-text">
            Setiap modul dilengkapi materi terstruktur, simulasi/visualisasi, dan <strong>kuis khusus 5 soal</strong> di akhir modul:
          </p>
        </div>

        <div className="modules-catalog-grid">
          {COURSE_CHAPTERS.map((module) => {
            const pageTarget = `modul-${module.number}`;
            const isCompleted = module.subchapters.every((s) => isSubchapterComplete(s.id));
            const info = MODULE_LEARNING_INFO[module.number];

            return (
              <Card key={module.id} className="catalog-module-card">
                <div className="catalog-card-header">
                  <div className="catalog-badge-strip">
                    <span className="catalog-mod-num">{info.icon} MODUL 0{module.number}</span>
                    <Badge variant={isCompleted ? 'effective' : 'warning'}>
                      {isCompleted ? '✓ Selesai' : info.badge}
                    </Badge>
                  </div>
                  <h3 className="catalog-mod-title">{module.title}</h3>
                  <p className="catalog-mod-desc">{module.description}</p>
                </div>

                <div className="catalog-subchapters-list">
                  <span className="list-label">Yang Akan Dipelajari di Modul {module.number}:</span>
                  <ul>
                    {info.topics.map((topic) => (
                      <li key={topic}>{topic}</li>
                    ))}
                  </ul>
                </div>

                <div className="catalog-card-actions">
                  <Button
                    variant="primary"
                    size="md"
                    className="btn-open-catalog"
                    onClick={() => onNavigate(pageTarget)}
                  >
                    Buka Modul {module.number} — {module.shortTitle} →
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      </section>

      {/* 5. BANNER KUIS EVALUASI MENYELURUH (20 SOAL C3-C5) */}
      <section className="quiz-highlight-banner" aria-labelledby="quiz-banner-title">
        <div className="quiz-banner-content">
          <div className="quiz-banner-badge">
            <span className="star-icon">⭐</span>
            <span>EVALUASI KOMPREHENSIF • TINGKAT C3–C5</span>
          </div>
          <h2 id="quiz-banner-title" className="quiz-banner-title">
            Kuis Evaluasi Keseluruhan Laju Reaksi (20 Soal Pilihan Ganda)
          </h2>
          <p className="quiz-banner-desc">
            Mengukur kemampuan penerapan (C3), analisis data &amp; grafik (C4), serta evaluasi mekanisme kimia (C5) 
            dari seluruh Modul 1 sampai Modul 5 sebagai syarat penerbitan Sertifikat Kelulusan.
          </p>
        </div>
        <div className="quiz-banner-action">
          <Button
            variant="primary"
            size="lg"
            className="btn-banner-quiz"
            onClick={() => onNavigate('kuis')}
          >
            Mulai Kuis 20 Soal (C3–C5) →
          </Button>
        </div>
      </section>
    </div>
  );
}
