import { useState } from 'react';
import { useCourseProgress } from '../hooks/useCourseProgress';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';
import { VirtualLab } from '../components/chemistry/VirtualLab';
import { ModuleQuiz } from '../components/chemistry/ModuleQuiz';

/**
 * Module2Page Component - ChemVerse
 * Halaman Khusus Mandiri untuk Modul 2: Teori Tumbukan & Faktor yang Memengaruhi Laju.
 * Sesuai PRD: Memuat 4 faktor kinetika (konsentrasi, luas permukaan, suhu, katalis)
 * serta pratinjau simulator dan lab virtual yang dijadwalkan pada tahap berikutnya.
 */
export function Module2Page({ onNavigate }) {
  const { isSubchapterComplete, toggleSubchapter } = useCourseProgress();
  const [activeTab, setActiveTab] = useState('2.1');

  return (
    <div className="module-page-container">
      {/* Baris Navigasi / Breadcrumb Halaman */}
      <nav className="page-breadcrumb-bar" aria-label="Navigasi Halaman Modul 2">
        <div className="breadcrumb-links">
          <button type="button" className="breadcrumb-btn" onClick={() => onNavigate('home')}>
            Beranda
          </button>
          <span className="breadcrumb-sep">/</span>
          <span className="breadcrumb-current">Modul 2: Teori Tumbukan & Faktor Laju</span>
        </div>
        <div className="page-nav-actions">
          <Button variant="secondary" size="sm" onClick={() => onNavigate('home')}>
            ← Kembali ke Beranda
          </Button>
          <Button variant="secondary" size="sm" onClick={() => onNavigate('modul-1')}>
            ← Ke Modul 1: Konsep Laju
          </Button>
        </div>
      </nav>

      {/* Header Halaman Modul 2 */}
      <header className="module-page-hero">
        <div className="hero-badge-row">
          <Badge variant="cyan">MODUL DIGITAL #02</Badge>
          <Badge variant="primary">Halaman Modul 2</Badge>
          <span className="hero-time-estimate">⏱ Estimasi Belajar: 30 Menit</span>
        </div>
        <h1 className="module-page-title">
          Modul 2: Teori Tumbukan & Faktor-Faktor yang Memengaruhi Laju Reaksi
        </h1>
        <p className="module-page-desc">
          Mengupas kinetika kimia dari sudut pandang mikroskopis: bagaimana partikel-partikel pereaksi 
          saling bertumbukan, syarat terbentuknya tumbukan efektif, serta pengaruh 4 faktor lingkungan reaksi.
        </p>
      </header>

      {/* Konten Utama Modul 2 */}
      <main className="module-page-content">
        <div className="module-study-view">
          {/* Navigasi Tab Subbab Modul 2 */}
          <div className="study-tabs-nav" role="tablist" aria-label="Bagian Belajar Modul 2">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === '2.1'}
              className={`study-tab-btn ${activeTab === '2.1' ? 'active' : ''}`}
              onClick={() => setActiveTab('2.1')}
            >
              <span className="tab-num">2.1</span>
              <span className="tab-label">Teori Tumbukan</span>
              {isSubchapterComplete('2.1') && <span className="tab-check">✓</span>}
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === '2.2'}
              className={`study-tab-btn ${activeTab === '2.2' ? 'active' : ''}`}
              onClick={() => setActiveTab('2.2')}
            >
              <span className="tab-num">2.2</span>
              <span className="tab-label">Konsentrasi & Luas</span>
              {isSubchapterComplete('2.2') && <span className="tab-check">✓</span>}
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === '2.3'}
              className={`study-tab-btn ${activeTab === '2.3' ? 'active' : ''}`}
              onClick={() => setActiveTab('2.3')}
            >
              <span className="tab-num">2.3</span>
              <span className="tab-label">Pengaruh Suhu</span>
              {isSubchapterComplete('2.3') && <span className="tab-check">✓</span>}
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === '2.4'}
              className={`study-tab-btn ${activeTab === '2.4' ? 'active' : ''}`}
              onClick={() => setActiveTab('2.4')}
            >
              <span className="tab-num">2.4</span>
              <span className="tab-label">Peran Katalis</span>
              {isSubchapterComplete('2.4') && <span className="tab-check">✓</span>}
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === '2.5'}
              className={`study-tab-btn ${activeTab === '2.5' ? 'active' : ''}`}
              onClick={() => setActiveTab('2.5')}
            >
              <span className="tab-num">2.5</span>
              <span className="tab-label">Simulator Partikel</span>
              {isSubchapterComplete('2.5') && <span className="tab-check">✓</span>}
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === '2.6'}
              className={`study-tab-btn ${activeTab === '2.6' ? 'active' : ''}`}
              onClick={() => setActiveTab('2.6')}
            >
              <span className="tab-num">2.6</span>
              <span className="tab-label">Lab Virtual</span>
              {isSubchapterComplete('2.6') && <span className="tab-check">✓</span>}
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === '2.7'}
              className={`study-tab-btn ${activeTab === '2.7' ? 'active' : ''}`}
              onClick={() => setActiveTab('2.7')}
            >
              <span className="tab-num">2.7</span>
              <span className="tab-label">Rangkuman Pembelajaran</span>
              {isSubchapterComplete('2.7') && <span className="tab-check">✓</span>}
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === '2.8'}
              className={`study-tab-btn ${activeTab === '2.8' ? 'active' : ''}`}
              onClick={() => setActiveTab('2.8')}
            >
              <span className="tab-num">2.8</span>
              <span className="tab-label">Kuis Modul 2 (5 Soal)</span>
              {isSubchapterComplete('2.8') && <span className="tab-check">✓</span>}
            </button>
          </div>

          <div className="study-content-panel">
            {/* 2.1 TEORI TUMBUKAN */}
            {activeTab === '2.1' && (
              <article className="subchapter-card">
                <div className="subchapter-header">
                  <div>
                    <span className="section-label">Bagian 2.1 • Tingkat Mikroskopis</span>
                    <h3 className="section-heading">Teori Tumbukan & Syarat Tumbukan Efektif</h3>
                  </div>
                  <button
                    type="button"
                    className={`check-completion-btn ${isSubchapterComplete('2.1') ? 'completed' : ''}`}
                    onClick={() => toggleSubchapter('2.1')}
                  >
                    {isSubchapterComplete('2.1') ? '✓ Selesai Dipelajari' : 'Tandai Selesai'}
                  </button>
                </div>

                <div className="subchapter-body">
                  <p>
                    Reaksi kimia hanya dapat terjadi jika partikel-partikel reaktan saling bertumbukan. 
                    Namun, <strong>tidak semua tumbukan menghasilkan reaksi kimia</strong>. Tumbukan yang berhasil 
                    menghasilkan zat produk disebut sebagai <strong>tumbukan efektif</strong>.
                  </p>

                  <div className="two-columns-comparison">
                    <div className="compare-box reactant-side">
                      <span className="compare-title">Syarat 1: Orientasi Molekul yang Tepat</span>
                      <p>
                        Partikel harus bertumbukan dengan posisi dan sudut ruang yang memungkinkan 
                        terjadinya pemutusan ikatan lama dan pembentukan ikatan baru.
                      </p>
                    </div>

                    <div className="compare-box product-side">
                      <span className="compare-title">Syarat 2: Energi Kinetik Cukup (E ≥ Eₐ)</span>
                      <p>
                        Partikel harus memiliki energi kinetik minimum yang sama atau lebih besar dari 
                        <strong> Energi Aktivasi (Eₐ)</strong> agar dapat melampaui kompleks teraktivasi.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="subchapter-footer">
                  <Button variant="primary" onClick={() => setActiveTab('2.2')}>
                    Lanjut ke Bagian 2.2: Pengaruh Konsentrasi & Luas Permukaan →
                  </Button>
                </div>
              </article>
            )}

            {/* 2.2 KONSENTRASI & LUAS PERMUKAAN */}
            {activeTab === '2.2' && (
              <article className="subchapter-card">
                <div className="subchapter-header">
                  <div>
                    <span className="section-label">Bagian 2.2 • Faktor Reaksi</span>
                    <h3 className="section-heading">Pengaruh Konsentrasi & Luas Permukaan Bidang Sentuh</h3>
                  </div>
                  <button
                    type="button"
                    className={`check-completion-btn ${isSubchapterComplete('2.2') ? 'completed' : ''}`}
                    onClick={() => toggleSubchapter('2.2')}
                  >
                    {isSubchapterComplete('2.2') ? '✓ Selesai Dipelajari' : 'Tandai Selesai'}
                  </button>
                </div>

                <div className="subchapter-body">
                  <div className="rate-types-grid">
                    <div className="rate-card">
                      <h4>A. Pengaruh Konsentrasi Pereaksi</h4>
                      <p>
                        Semakin tinggi konsentrasi reaktan, jumlah partikel per satuan volume semakin banyak. 
                        Hal ini menyebabkan partikel saling berdekatan sehingga <strong>frekuensi tumbukan antarpartikel per detik meningkat</strong>, 
                        yang berujung pada meningkatnya laju reaksi (r).
                      </p>
                    </div>

                    <div className="rate-card">
                      <h4>B. Pengaruh Luas Permukaan Bidang Sentuh</h4>
                      <p>
                        Pada zat padat, reaksi hanya berlangsung pada permukaan partikel yang bersentuhan dengan zat lain. 
                        Jika padatan dihaluskan menjadi <strong>serbuk</strong>, luas bidang sentuh total menjadi jauh lebih besar 
                        daripada bentuk <strong>kepingan</strong>, sehingga frekuensi tumbukan jauh lebih tinggi.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="subchapter-footer">
                  <Button variant="secondary" onClick={() => setActiveTab('2.1')}>
                    ← Kembali ke Bagian 2.1
                  </Button>
                  <Button variant="primary" onClick={() => setActiveTab('2.3')}>
                    Lanjut ke Bagian 2.3: Pengaruh Suhu →
                  </Button>
                </div>
              </article>
            )}

            {/* 2.3 PENGARUH SUHU */}
            {activeTab === '2.3' && (
              <article className="subchapter-card">
                <div className="subchapter-header">
                  <div>
                    <span className="section-label">Bagian 2.3 • Termodinamika & Kinetika</span>
                    <h3 className="section-heading">Pengaruh Suhu & Distribusi Energi Kinetik</h3>
                  </div>
                  <button
                    type="button"
                    className={`check-completion-btn ${isSubchapterComplete('2.3') ? 'completed' : ''}`}
                    onClick={() => toggleSubchapter('2.3')}
                  >
                    {isSubchapterComplete('2.3') ? '✓ Selesai Dipelajari' : 'Tandai Selesai'}
                  </button>
                </div>

                <div className="subchapter-body">
                  <p>
                    Ketika suhu suatu sistem dinaikkan, energi kinetik rata-rata seluruh partikel meningkat 
                    dan partikel bergerak lebih cepat.
                  </p>
                  <div className="concept-callout info">
                    <h4>Prinsip Distribusi Maxwell-Boltzmann:</h4>
                    <p>
                      Kenaikan suhu tidak hanya mempercepat gerak partikel, tetapi yang paling utama adalah 
                      <strong> melipatgandakan fraksi partikel yang energinya mampu melampaui energi aktivasi (E ≥ Eₐ)</strong>.
                      Secara empiris, kenaikan suhu sebesar 10 °C umumnya melipatgandakan laju reaksi sebesar 2 hingga 3 kali lipat.
                    </p>
                  </div>
                </div>

                <div className="subchapter-footer">
                  <Button variant="secondary" onClick={() => setActiveTab('2.2')}>
                    ← Kembali ke Bagian 2.2
                  </Button>
                  <Button variant="primary" onClick={() => setActiveTab('2.4')}>
                    Lanjut ke Bagian 2.4: Peran Katalis →
                  </Button>
                </div>
              </article>
            )}

            {/* 2.4 PERAN KATALIS */}
            {activeTab === '2.4' && (
              <article className="subchapter-card">
                <div className="subchapter-header">
                  <div>
                    <span className="section-label">Bagian 2.4 • Katalisis Kimia</span>
                    <h3 className="section-heading">Peran Katalis & Penurunan Energi Aktivasi (Eₐ)</h3>
                  </div>
                  <button
                    type="button"
                    className={`check-completion-btn ${isSubchapterComplete('2.4') ? 'completed' : ''}`}
                    onClick={() => toggleSubchapter('2.4')}
                  >
                    {isSubchapterComplete('2.4') ? '✓ Selesai Dipelajari' : 'Tandai Selesai'}
                  </button>
                </div>

                <div className="subchapter-body">
                  <p>
                    <strong>Katalis</strong> adalah zat yang mampu mempercepat laju reaksi kimia tanpa 
                    mengalami perubahan kimia permanen di akhir reaksi.
                  </p>
                  <div className="concept-callout success">
                    <h4>Mekanisme Kerja Katalis:</h4>
                    <p>
                      Katalis bekerja dengan cara <strong>menyediakan rute reaksi alternatif</strong> yang memiliki 
                      <strong> energi aktivasi (Eₐ) lebih rendah</strong> dibandingkan reaksi tanpa katalis.
                      Dengan ambang batas energi yang lebih rendah, semakin banyak partikel yang mampu bertumbukan secara efektif.
                    </p>
                  </div>
                </div>

                <div className="subchapter-footer">
                  <Button variant="secondary" onClick={() => setActiveTab('2.3')}>
                    ← Kembali ke Bagian 2.3
                  </Button>
                  <Button variant="primary" onClick={() => setActiveTab('2.5')}>
                    Lanjut ke Bagian 2.5: Simulator Partikel →
                  </Button>
                </div>
              </article>
            )}

            {/* 2.5 SIMULATOR PARTIKEL 2D */}
            {activeTab === '2.5' && (
              <article className="subchapter-card">
                <div className="subchapter-header">
                  <div>
                    <span className="section-label">Bagian 2.5 • Simulator Interaktif</span>
                    <h3 className="section-heading">Laboratorium Tumbukan Partikel 2D</h3>
                  </div>
                  <button
                    type="button"
                    className={`check-completion-btn ${isSubchapterComplete('2.5') ? 'completed' : ''}`}
                    onClick={() => toggleSubchapter('2.5')}
                  >
                    {isSubchapterComplete('2.5') ? '✓ Selesai Dipelajari' : 'Tandai Selesai'}
                  </button>
                </div>

                <div className="subchapter-body">
                  <p>
                    Simulator interaktif 2D ini menampilkan gerakan partikel gas secara mikroskopis.
                    Amati bagaimana partikel bergerak acak, saling bertumbukan, dan memantul jika energinya tidak cukup (tumbukan tidak efektif), 
                    serta membentuk produk berwarna emerald saat melampaui <em>E</em><sub>a</sub> (tumbukan efektif).
                  </p>

                  <div className="phet-embed-card">
                    <div className="phet-embed-header">
                      <div className="phet-title-group">
                        <Badge variant="cyan">SIMULASI EKSTERNAL PhET</Badge>
                        <h4 className="phet-sim-title">Simulasi Tumbukan & Difusi Partikel Gas (PhET Interactive Simulations)</h4>
                      </div>
                      <a
                        href="https://phet.colorado.edu/sims/html/diffusion/latest/diffusion_en.html"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="phet-external-link"
                      >
                        Buka di Tab Baru ↗
                      </a>
                    </div>

                    <div className="phet-iframe-wrapper">
                      <iframe
                        src="https://phet.colorado.edu/sims/html/diffusion/latest/diffusion_en.html"
                        title="Laboratorium Tumbukan Partikel 2D PhET"
                        className="phet-iframe"
                        allowFullScreen
                      />
                    </div>

                    <div className="phet-guide-tips">
                      <h5>💡 Panduan Praktik Tumbukan Partikel:</h5>
                      <ul>
                        <li><strong>Eksperimen Konsentrasi:</strong> Naikkan jumlah partikel biru dan merah. Amati bagaimana frekuensi tumbukan per detik meningkat drastis!</li>
                        <li><strong>Eksperimen Suhu:</strong> Naikkan suhu sistem untuk meningkatkan kecepatan dan energi kinetik partikel.</li>
                        <li><strong>Pengamatan Mikroskopis:</strong> Tumbukan hanya menghasilkan reaksi jika energi tumbukan melampaui ambang batas energi aktivasi (<em>E</em><sub>a</sub>) dengan orientasi yang tepat.</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="subchapter-footer">
                  <Button variant="secondary" onClick={() => setActiveTab('2.4')}>
                    ← Kembali ke Bagian 2.4
                  </Button>
                  <Button variant="primary" onClick={() => setActiveTab('2.6')}>
                    Lanjut ke Bagian 2.6: Lab Virtual →
                  </Button>
                </div>
              </article>
            )}

            {/* 2.6 LAB VIRTUAL */}
            {activeTab === '2.6' && (
              <article className="subchapter-card">
                <div className="subchapter-header">
                  <div>
                    <span className="section-label">Bagian 2.6 • Praktikum Laboratorium Digital</span>
                    <h3 className="section-heading">Lab Virtual Eksperimen Faktor Laju Reaksi</h3>
                  </div>
                  <button
                    type="button"
                    className={`check-completion-btn ${isSubchapterComplete('2.6') ? 'completed' : ''}`}
                    onClick={() => toggleSubchapter('2.6')}
                  >
                    {isSubchapterComplete('2.6') ? '✓ Selesai Dipelajari' : 'Tandai Selesai'}
                  </button>
                </div>

                <div className="subchapter-body">
                  <VirtualLab />
                </div>

                <div className="subchapter-footer">
                  <Button variant="secondary" onClick={() => setActiveTab('2.5')}>
                    ← Kembali ke Bagian 2.5
                  </Button>
                  <Button variant="primary" onClick={() => setActiveTab('2.7')}>
                    Lanjut ke Bagian 2.7: Rangkuman Pembelajaran →
                  </Button>
                </div>
              </article>
            )}

            {/* 2.7 RANGKUMAN */}
            {activeTab === '2.7' && (
              <article className="subchapter-card">
                <div className="subchapter-header">
                  <div>
                    <span className="section-label">Bagian 2.7 • Cek Pemahaman</span>
                    <h3 className="section-heading">Rangkuman Pembelajaran</h3>
                  </div>
                  <button
                    type="button"
                    className={`check-completion-btn ${isSubchapterComplete('2.7') ? 'completed' : ''}`}
                    onClick={() => toggleSubchapter('2.7')}
                  >
                    {isSubchapterComplete('2.7') ? '✓ Selesai Dipelajari' : 'Tandai Selesai'}
                  </button>
                </div>

                <div className="subchapter-body">
                  <div className="summary-checklist">
                    <div className="check-item">
                      <span className="check-icon">✓</span>
                      <div>
                        <strong>Tumbukan Efektif:</strong> Memerlukan orientasi ruang yang tepat serta energi kinetik partikel <em>E</em> ≥ <em>E</em><sub>a</sub>.
                      </div>
                    </div>
                    <div className="check-item">
                      <span className="check-icon">✓</span>
                      <div>
                        <strong>Konsentrasi &amp; Luas Permukaan:</strong> Meningkatkan frekuensi tumbukan per detik antarpartikel pereaksi.
                      </div>
                    </div>
                    <div className="check-item">
                      <span className="check-icon">✓</span>
                      <div>
                        <strong>Suhu:</strong> Menambah energi kinetik dan melipatgandakan fraksi partikel dengan energi melampaui <em>E</em><sub>a</sub>.
                      </div>
                    </div>
                    <div className="check-item">
                      <span className="check-icon">✓</span>
                      <div>
                        <strong>Katalis:</strong> Menyediakan lintasan reaksi alternatif dengan energi aktivasi yang lebih rendah.
                      </div>
                    </div>
                  </div>
                </div>

                <div className="subchapter-footer">
                  <Button variant="secondary" onClick={() => setActiveTab('2.6')}>
                    ← Kembali ke Bagian 2.6
                  </Button>
                  <Button variant="primary" onClick={() => setActiveTab('2.8')}>
                    Lanjut ke Kuis Modul 2 (5 Soal) →
                  </Button>
                </div>
              </article>
            )}

            {/* 2.8 KUIS MODUL 2 (5 SOAL) */}
            {activeTab === '2.8' && (
              <article className="subchapter-card">
                <div className="subchapter-header">
                  <div>
                    <span className="section-label">Bagian 2.8 • Kuis Latihan Bab 2</span>
                    <h3 className="section-heading">Kuis Modul 2: Teori Tumbukan &amp; Faktor Laju (5 Soal)</h3>
                  </div>
                  <button
                    type="button"
                    className={`check-completion-btn ${isSubchapterComplete('2.8') ? 'completed' : ''}`}
                    onClick={() => toggleSubchapter('2.8')}
                  >
                    {isSubchapterComplete('2.8') ? '✓ Selesai Dipelajari' : 'Tandai Selesai'}
                  </button>
                </div>

                <div className="subchapter-body">
                  <ModuleQuiz
                    moduleId="modul-2"
                    moduleLabel="Modul 2"
                    onCompleteQuiz={() => {
                      if (!isSubchapterComplete('2.8')) toggleSubchapter('2.8');
                    }}
                  />
                </div>

                <div className="subchapter-footer">
                  <Button variant="secondary" onClick={() => setActiveTab('2.7')}>
                    ← Kembali ke Bagian 2.7
                  </Button>
                  <Button variant="primary" onClick={() => onNavigate('modul-3')}>
                    Lanjut ke Modul 3: Persamaan Laju →
                  </Button>
                </div>
              </article>
            )}
          </div>
        </div>
      </main>

      {/* Navigasi Bawah Halaman */}
      <footer className="page-bottom-nav">
        <Button variant="secondary" size="lg" onClick={() => onNavigate('modul-1')}>
          ← Kembali ke Modul 1
        </Button>
        <Button variant="primary" size="lg" onClick={() => onNavigate('home')}>
          🏠 Kembali ke Beranda ChemVerse
        </Button>
      </footer>
    </div>
  );
}

