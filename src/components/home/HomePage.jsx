import { useCourseProgress } from '../../hooks/useCourseProgress';
import { useAuth } from '../../hooks/useAuth';
import { ChemistryLabDecor } from '../chemistry/ChemistryLabDecor';
import { Button } from '../common/Button';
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
    title: 'Pahami Struktur Materi & Pilih Modul',
    desc: 'Pelajari materi secara berurutan lewat sidebar kiri dari Modul 1 hingga Modul 5. Tandai tiap subbab yang sudah dipahami.'
  },
  {
    step: 3,
    title: 'Lakukan Simulasi & Lab Virtual',
    desc: 'Eksplorasi tumbukan partikel 2D PhET, 3 eksperimen Lab Virtual, kalkulator stoikiometri, dan solver orde reaksi.'
  },
  {
    step: 4,
    title: 'Kerjakan Kuis 5 Soal di Setiap Modul',
    desc: 'Di akhir tiap modul (Modul 1–5), kerjakan kuis latihan 5 soal pilihan ganda untuk menguji penguasaan bab.'
  },
  {
    step: 5,
    title: 'Evaluasi Akhir (20 Soal C3–C5) & Sertifikat',
    desc: 'Selesaikan Kuis Komprehensif 20 soal berlevel HOTS (C3–C5), lalu klaim dan cetak Sertifikat Kelulusan Digital di Modul 5 (KKM ≥ 70).'
  }
];

/**
 * HomePage (Dashboard Beranda) Component - ChemVerse
 * Menampilkan Hero dengan animasi laboratorium kimia, petunjuk penggunaan runtut,
 * dan diagram struktur pengetahuan (peta konsep laju reaksi tanpa judul berlebihan).
 * Bagian daftar modul & banner evaluasi komprehensif di beranda telah dirapikan ke sidebar kiri.
 */
export function HomePage({ onNavigate }) {
  const { progressPercent } = useCourseProgress();
  const { currentUser, isLoggedIn } = useAuth();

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
              struktur pengetahuan, Modul 1 sampai Modul 5, laboratorium virtual, dan evaluasi kuis.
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
            <ChemistryLabDecor variant="flasks" />
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="home-page-container">
      {/* 1. HERO DASHBOARD: Identitas, Animasi 3 Labu Kimia, & Progres */}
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
            Selamat datang di pusat belajar kinetika kimia. Gunakan sidebar di sebelah kiri untuk membuka
            Modul 1 sampai Modul 5 serta Kuis Evaluasi, dan ikuti panduan di bawah ini secara bertahap.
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
              variant="secondary"
              size="lg"
              className="btn-hero-outline"
              onClick={() => onNavigate('kuis')}
            >
              📝 Kuis Evaluasi (20 Soal C3–C5)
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
          <ChemistryLabDecor variant="flasks" />
        </div>
      </section>

      {/* 2. PETUNJUK PENGGUNAAN WEBSITE SECARA RUNTUT */}
      <section className="usage-guide-section" aria-labelledby="guide-title">
        <div className="guide-header-with-decor">
          <div className="section-title-wrap section-title-wrap--left">
            <span className="section-eyebrow">PANDUAN LANGKAH DEMI LANGKAH</span>
            <h2 id="guide-title" className="section-main-title">Petunjuk Penggunaan Website Secara Runtut</h2>
            <p className="section-lead-text">
              Ikuti urutan belajar berikut agar pemahaman konsep makroskopis, mikroskopis, dan matematis laju reaksi terbentuk secara utuh:
            </p>
          </div>
          <div className="guide-decor-slot">
            <ChemistryLabDecor variant="molecules" compact />
          </div>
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

      {/* 3. STRUKTUR PENGETAHUAN (Tanpa Judul "Peta Konsep Materi Laju Reaksi") */}
      <section className="concept-map-section" aria-label="Struktur Pengetahuan Laju Reaksi">
        <div className="section-title-wrap">
          <span className="section-eyebrow">STRUKTUR PENGETAHUAN</span>
        </div>

        <div className="concept-map-canvas">
          {/* Simpul Puncak: Laju Reaksi */}
          <div className="cmap-root-wrapper">
            <div className="cmap-root-node">
              <h3>Laju Reaksi (r)</h3>
            </div>
          </div>

          <div className="cmap-connector-stem" aria-hidden="true" />

          {/* 3 Kolom Utama sesuai Struktur Konsep Referensi */}
          <div className="cmap-three-columns">
            {/* KOLOM 1: PENGERTIAN, PERSAMAAN, HUKUM, & ORDE REAKSI */}
            <div className="cmap-column-box">
              <button
                type="button"
                className="cmap-node-btn cmap-node-primary"
                onClick={() => onNavigate('modul-1')}
                title="Klik untuk mempelajari Pengertian & Persamaan Laju di Modul 1"
              >
                <strong>Pengertian Laju Reaksi</strong>
              </button>

              <span className="cmap-rel-label">berhubungan dengan</span>

              <div className="cmap-dual-pair">
                <button type="button" className="cmap-node-btn cmap-node-peach" onClick={() => onNavigate('modul-1')}>
                  Perubahan Konsentrasi (Δ[Zat])
                </button>
                <span className="cmap-bi-arrow" aria-hidden="true">↔</span>
                <button type="button" className="cmap-node-btn cmap-node-peach" onClick={() => onNavigate('modul-1')}>
                  Perubahan Waktu (Δt)
                </button>
              </div>

              <span className="cmap-rel-label">↓ dinyatakan dalam</span>

              <button type="button" className="cmap-node-btn cmap-node-coral" onClick={() => onNavigate('modul-1')}>
                Persamaan Laju Reaksi
              </button>

              <span className="cmap-rel-label">↓</span>

              <button type="button" className="cmap-node-btn cmap-node-coral" onClick={() => onNavigate('modul-3')}>
                Hukum Laju Reaksi (r = k[A]ᵐ[B]ⁿ)
              </button>

              <div className="cmap-dual-pair" style={{ marginTop: '0.5rem' }}>
                <div className="cmap-sub-stack">
                  <button type="button" className="cmap-node-btn cmap-node-primary" onClick={() => onNavigate('modul-3')}>
                    Orde Reaksi
                  </button>
                  <div className="cmap-order-pills">
                    <span className="cmap-mini-pill">Orde Nol (0)</span>
                    <span className="cmap-mini-pill">Orde Satu (1)</span>
                    <span className="cmap-mini-pill">Orde Dua (2)</span>
                  </div>
                </div>
                <button type="button" className="cmap-node-btn cmap-node-soft" onClick={() => onNavigate('modul-3')}>
                  Tetapan Laju (k)
                </button>
              </div>
            </div>

            {/* KOLOM 2: FAKTOR YANG MEMENGARUHI LAJU REAKSI */}
            <div className="cmap-column-box">
              <button
                type="button"
                className="cmap-node-btn cmap-node-primary"
                onClick={() => onNavigate('modul-2')}
                title="Klik untuk mempelajari Faktor Laju di Modul 2"
              >
                <strong>Faktor yang Memengaruhi Laju Reaksi</strong>
              </button>

              <span className="cmap-rel-label">meliputi 4 faktor utama</span>

              <div className="cmap-factors-list">
                <button type="button" className="cmap-node-btn cmap-node-peach" onClick={() => onNavigate('modul-2')}>
                  🌡️ Suhu
                </button>
                <button type="button" className="cmap-node-btn cmap-node-peach" onClick={() => onNavigate('modul-2')}>
                  🧪 Konsentrasi
                </button>
                <button type="button" className="cmap-node-btn cmap-node-peach" onClick={() => onNavigate('modul-2')}>
                  🪨 Luas Permukaan
                </button>
                <button type="button" className="cmap-node-btn cmap-node-coral" onClick={() => onNavigate('modul-4')}>
                  ⚡ Katalis
                </button>
                <div className="cmap-catalyst-split">
                  <span className="cmap-mini-pill">Katalis Homogen</span>
                  <span className="cmap-mini-pill">Katalis Heterogen</span>
                </div>
              </div>
            </div>

            {/* KOLOM 3: TEORI TUMBUKAN & ENERGI AKTIVASI */}
            <div className="cmap-column-box">
              <span className="cmap-rel-label cmap-rel-bridge">Dapat dijelaskan oleh →</span>
              <button
                type="button"
                className="cmap-node-btn cmap-node-primary"
                onClick={() => onNavigate('modul-2')}
                title="Klik untuk mempelajari Teori Tumbukan di Modul 2"
              >
                <strong>Teori Tumbukan</strong>
              </button>

              <div className="cmap-dual-pair" style={{ marginTop: '0.65rem', alignItems: 'stretch' }}>
                <div className="cmap-sub-stack">
                  <button type="button" className="cmap-node-btn cmap-node-effective" onClick={() => onNavigate('modul-2')}>
                    Tumbukan Efektif
                  </button>
                  <span className="cmap-rel-label">↓ maka</span>
                  <div className="cmap-outcome-box effective">Reaksi Berlangsung</div>
                </div>

                <div className="cmap-sub-stack">
                  <button type="button" className="cmap-node-btn cmap-node-ineffective" onClick={() => onNavigate('modul-2')}>
                    Tumbukan Tidak Efektif
                  </button>
                  <span className="cmap-rel-label">↓ maka</span>
                  <div className="cmap-outcome-box ineffective">Reaksi Tidak Berlangsung</div>
                </div>
              </div>

              <span className="cmap-rel-label" style={{ marginTop: '0.6rem' }}>membutuhkan ambang minimum</span>

              <button type="button" className="cmap-node-btn cmap-node-coral" onClick={() => onNavigate('modul-4')}>
                🔥 Energi Aktivasi (Eₐ)
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
