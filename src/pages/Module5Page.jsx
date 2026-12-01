import { useState } from 'react';
import { useCourseProgress } from '../hooks/useCourseProgress';
import { useAuth } from '../hooks/useAuth';
import { getStorageItem, setStorageItem, STORAGE_KEYS } from '../utils/storage';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';
import { ModuleQuiz } from '../components/chemistry/ModuleQuiz';

/**
 * Module5Page Component - ChemVerse
 * Halaman Khusus Mandiri untuk Modul 5: Evaluasi Akhir & Penghargaan Prestasi.
 * Dilengkapi Sertifikat Kelulusan Digital Interaktif (bisa dicetak/disimpan PDF).
 */
export function Module5Page({ onNavigate }) {
  const { isSubchapterComplete, toggleSubchapter, progressPercent } = useCourseProgress();
  const { currentUser } = useAuth();
  const [activeTab, setActiveTab] = useState('5.1');

  // Ambil riwayat kuis dari localStorage
  const quizHistory = getStorageItem(STORAGE_KEYS.QUIZ, null);
  // S2-05-01: bestScore dari riwayat attempts, bukan langsung score yang bisa tertimpa
  const bestScore = quizHistory?.bestScore ?? quizHistory?.score ?? null;
  const hasValidScore = typeof bestScore === 'number';
  // Sertifikat hanya layak dicetak jika ada skor kuis yang valid
  const isCertificateEarned = hasValidScore && bestScore >= 75;

  // Nama siswa untuk sertifikat — sinkron dengan login jika ada
  // S2-05-01: nama disimpan ke localStorage agar tidak hilang setelah reload
  const [studentName, setStudentName] = useState(() => {
    return currentUser?.name || getStorageItem(STORAGE_KEYS.PROFILE, { name: '' })?.name || 'Pelajar Kimia Hebat';
  });

  // Simpan nama ke localStorage setiap kali berubah (fix: nama hilang setelah reload)
  const handleStudentNameChange = (e) => {
    const newName = e.target.value;
    setStudentName(newName);
    const existingProfile = getStorageItem(STORAGE_KEYS.PROFILE, {});
    setStorageItem(STORAGE_KEYS.PROFILE, { ...existingProfile, name: newName });
  };

  // Tanggal sertifikat
  const [issueDate] = useState(() =>
    new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })
  );

  const handlePrintCertificate = () => {
    window.print();
  };

  // Predikat berdasarkan skor terbaik
  const getPredikat = (score) => {
    if (score >= 90) return 'Master Kinetika Kimia';
    if (score >= 75) return 'Lulus — Pelajar Kinetika';
    return 'Perlu Peningkatan';
  };

  return (
    <div className="module-page-container">
      {/* Navigasi Breadcrumb */}
      <nav className="page-breadcrumb-bar" aria-label="Navigasi Halaman Modul 5">
        <div className="breadcrumb-links">
          <button type="button" className="breadcrumb-btn" onClick={() => onNavigate('home')}>
            Beranda
          </button>
          <span className="breadcrumb-sep">/</span>
          <span className="breadcrumb-current">Modul 5: Evaluasi Akhir & Sertifikat</span>
        </div>
        <div className="page-nav-actions">
          <Button variant="secondary" size="sm" onClick={() => onNavigate('modul-4')}>
            ← Ke Modul 4
          </Button>
          <Button variant="primary" size="sm" onClick={() => onNavigate('kuis')}>
            📝 Buka Kuis (20 Soal) →
          </Button>
        </div>
      </nav>

      {/* Hero Header Modul 5 */}
      <header className="module-page-hero">
        <div className="hero-badge-row">
          <Badge variant="primary">LKPD DIGITAL #05</Badge>
          <Badge variant="cyan">Kelulusan &amp; Sertifikasi</Badge>
          <span className="hero-time-estimate">⏱ Evaluasi Mandiri</span>
        </div>
        <h1 className="module-page-title">
          Modul 5: Evaluasi Akhir &amp; Klaim Sertifikat Kelulusan
        </h1>
        <p className="module-page-desc">
          Uji pemahaman komprehensif Anda melalui arena kuis 20 soal HOTS (C3–C5), kerjakan kuis latihan Modul 5, tinjau analisis diagnostik per bab, 
          dan klaim sertifikat digital kelulusan resmi ChemVerse.
        </p>
      </header>

      {/* Konten Tab Modul 5 */}
      <main className="module-page-content">
        <div className="module-study-view">
          <div className="study-tabs-nav" role="tablist" aria-label="Bagian Belajar Modul 5">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === '5.1'}
              className={`study-tab-btn ${activeTab === '5.1' ? 'active' : ''}`}
              onClick={() => setActiveTab('5.1')}
            >
              <span className="tab-num">5.1</span>
              <span className="tab-label">Ujian Komprehensif</span>
              {isSubchapterComplete('5.1') && <span className="tab-check">✓</span>}
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === '5.2'}
              className={`study-tab-btn ${activeTab === '5.2' ? 'active' : ''}`}
              onClick={() => setActiveTab('5.2')}
            >
              <span className="tab-num">5.2</span>
              <span className="tab-label">Analisis Diagnostik</span>
              {isSubchapterComplete('5.2') && <span className="tab-check">✓</span>}
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === '5.3'}
              className={`study-tab-btn ${activeTab === '5.3' ? 'active' : ''}`}
              onClick={() => setActiveTab('5.3')}
            >
              <span className="tab-num">5.3</span>
              <span className="tab-label">Sertifikat Digital</span>
              {isSubchapterComplete('5.3') && <span className="tab-check">✓</span>}
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === '5.4'}
              className={`study-tab-btn ${activeTab === '5.4' ? 'active' : ''}`}
              onClick={() => setActiveTab('5.4')}
            >
              <span className="tab-num">5.4</span>
              <span className="tab-label">Kuis Modul 5 (5 Soal)</span>
              {isSubchapterComplete('5.4') && <span className="tab-check">✓</span>}
            </button>
          </div>

          <div className="study-content-panel">
            {/* SUBBAB 5.1 UJIAN KOMPREHENSIF */}
            {activeTab === '5.1' && (
              <article className="subchapter-card">
                <div className="subchapter-header">
                  <div>
                    <span className="section-label">Bagian 5.1 • Evaluasi Pengetahuan</span>
                    <h3 className="section-heading">Ujian Komprehensif Kinetika Kimia Kelas 11</h3>
                  </div>
                  <button
                    type="button"
                    className={`check-completion-btn ${isSubchapterComplete('5.1') ? 'completed' : ''}`}
                    onClick={() => toggleSubchapter('5.1')}
                  >
                    {isSubchapterComplete('5.1') ? '✓ Selesai Dipelajari' : 'Tandai Selesai'}
                  </button>
                </div>

                <div className="subchapter-body">
                  <p>
                    Ujian komprehensif terdiri atas <strong>20 soal pilihan ganda berstandar HOTS (C3–C5)</strong> yang menguji 
                    pemahaman Anda pada Modul 1 (Konsep &amp; Stoikiometri Laju), Modul 2 (Teori Tumbukan &amp; 4 Faktor), 
                    Modul 3 (Persamaan Laju &amp; Orde), serta Modul 4 (Energi Aktivasi &amp; Katalis).
                  </p>

                  <div className="exam-card-cta">
                    <div className="exam-status-box">
                      <span className="status-label">Status Pengerjaan Kuis Anda:</span>
                      {bestScore !== null ? (
                        <div className="score-summary-badge">
                          <span className="score-num">{bestScore}/100</span>
                          <span className="score-text">
                            {bestScore >= 70 ? '🎉 LULUS (Memenuhi Standar KKM)' : '⚠️ Belum Mencapai KKM (Disarankan Ulangi)'}
                          </span>
                        </div>
                      ) : (
                        <div className="score-empty-badge">
                          <span>Belum Ada Skor Kuis Tersimpan</span>
                        </div>
                      )}
                    </div>

                    <div className="exam-action-buttons">
                      <Button
                        variant="primary"
                        size="lg"
                        className="btn-launch-quiz"
                        onClick={() => onNavigate('kuis')}
                      >
                        📝 {bestScore !== null ? 'Kerjakan Ulang Kuis (20 Soal C3–C5)' : 'Mulai Kerjakan Kuis Sekarang (20 Soal C3–C5)'}
                      </Button>
                      <span className="exam-hint">
                        Dilengkapi pembahasan lengkap dan umpan balik langsung setelah submit.
                      </span>
                    </div>
                  </div>
                </div>

                <div className="subchapter-footer">
                  <Button variant="primary" onClick={() => setActiveTab('5.2')}>
                    Lanjut ke Bagian 5.2: Analisis Diagnostik →
                  </Button>
                </div>
              </article>
            )}

            {/* SUBBAB 5.2 ANALISIS DIAGNOSTIK */}
            {activeTab === '5.2' && (
              <article className="subchapter-card">
                <div className="subchapter-header">
                  <div>
                    <span className="section-label">Bagian 5.2 • Refleksi Belajar</span>
                    <h3 className="section-heading">Analisis Diagnostik & Rekomendasi Remedial</h3>
                  </div>
                  <button
                    type="button"
                    className={`check-completion-btn ${isSubchapterComplete('5.2') ? 'completed' : ''}`}
                    onClick={() => toggleSubchapter('5.2')}
                  >
                    {isSubchapterComplete('5.2') ? '✓ Selesai Dipelajari' : 'Tandai Selesai'}
                  </button>
                </div>

                <div className="subchapter-body">
                  <p>
                    Tinjau penguasaan materi kinetika kimia Anda per modul. Klik tombol modul terkait jika Anda ingin 
                    mempelajari kembali subbab yang belum optimal:
                  </p>

                  <div className="diagnostic-grid">
                    <div className="diag-item">
                      <div className="diag-header">
                        <span className="diag-title">Modul 1: Konsep Laju Reaksi</span>
                        <Badge variant="cyan">Modul 1</Badge>
                      </div>
                      <p>Definisi r, tanda (+/−), satuan M/s, dan perbandingan koefisien reaksi.</p>
                      <Button variant="secondary" size="sm" onClick={() => onNavigate('modul-1')}>
                        Buka Modul 1 ↗
                      </Button>
                    </div>

                    <div className="diag-item">
                      <div className="diag-header">
                        <span className="diag-title">Modul 2: Teori Tumbukan & Faktor</span>
                        <Badge variant="cyan">Modul 2</Badge>
                      </div>
                      <p>Syarat tumbukan efektif, pengaruh konsentrasi, luas permukaan, suhu, dan katalis.</p>
                      <Button variant="secondary" size="sm" onClick={() => onNavigate('modul-2')}>
                        Buka Modul 2 ↗
                      </Button>
                    </div>

                    <div className="diag-item">
                      <div className="diag-header">
                        <span className="diag-title">Modul 3: Persamaan Laju & Orde</span>
                        <Badge variant="cyan">Modul 3</Badge>
                      </div>
                      <p>Menentukan orde dari data tabel eksperimen, grafik kinetika, dan menghitung k.</p>
                      <Button variant="secondary" size="sm" onClick={() => onNavigate('modul-3')}>
                        Buka Modul 3 ↗
                      </Button>
                    </div>

                    <div className="diag-item">
                      <div className="diag-header">
                        <span className="diag-title">Modul 4: Energi Aktivasi & Aplikasi</span>
                        <Badge variant="cyan">Modul 4</Badge>
                      </div>
                      <p>Diagram profil energi eksoterm/endoterm, kompleks teraktivasi, dan katalis.</p>
                      <Button variant="secondary" size="sm" onClick={() => onNavigate('modul-4')}>
                        Buka Modul 4 ↗
                      </Button>
                    </div>
                  </div>
                </div>

                <div className="subchapter-footer">
                  <Button variant="secondary" onClick={() => setActiveTab('5.1')}>
                    ← Kembali ke Bagian 5.1
                  </Button>
                  <Button variant="primary" onClick={() => setActiveTab('5.3')}>
                    Lanjut ke Bagian 5.3: Klaim Sertifikat Digital →
                  </Button>
                </div>
              </article>
            )}

            {/* SUBBAB 5.3 SERTIFIKAT DIGITAL */}
            {activeTab === '5.3' && (
              <article className="subchapter-card">
                <div className="subchapter-header">
                  <div>
                    <span className="section-label">Bagian 5.3 • Penghargaan Resmi</span>
                    <h3 className="section-heading">Sertifikat Kelulusan Digital ChemVerse</h3>
                  </div>
                  <button
                    type="button"
                    className={`check-completion-btn ${isSubchapterComplete('5.3') ? 'completed' : ''}`}
                    onClick={() => toggleSubchapter('5.3')}
                  >
                    {isSubchapterComplete('5.3') ? '✓ Selesai Dipelajari' : 'Tandai Selesai'}
                  </button>
                </div>

                <div className="subchapter-body">
                  <p>
                    Ketikkan nama lengkap Anda pada formulir di bawah ini untuk dicetak pada sertifikat kelulusan. 
                    Nama Anda disimpan secara aman hanya di perangkat lokal peramban Anda.
                  </p>

                  {/* S2-05-01: Tampilkan status kelayakan penerbitan sertifikat */}
                  {!isCertificateEarned && (
                    <div
                      className="cert-not-earned-banner"
                      role="alert"
                      style={{
                        background: '#fef3c7',
                        border: '1px solid #f59e0b',
                        color: '#92400e',
                        padding: '1rem 1.25rem',
                        borderRadius: '0.5rem',
                        marginBottom: '1.25rem',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.5rem'
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 'bold' }}>
                        <span>🔒</span>
                        <span>Sertifikat Kelulusan Belum Diterbitkan</span>
                      </div>
                      <p style={{ margin: 0, fontSize: '0.92rem' }}>
                        {!hasValidScore
                          ? 'Anda belum mengerjakan kuis evaluasi. Selesaikan kuis komprehensif 20 soal dengan nilai minimal 70 (Standar KKM) untuk menerbitkan dan mencetak sertifikat resmi.'
                          : `Nilai kuis Anda saat ini adalah ${bestScore}/100 (belum mencapai batas KKM minimal 70). Silakan ulangi kuis untuk memperbaiki nilai Anda.`}
                      </p>
                      <div>
                        <Button variant="primary" size="sm" onClick={() => onNavigate('kuis')}>
                          📝 {!hasValidScore ? 'Mulai Kerjakan Kuis Sekarang' : 'Ulangi Kuis Evaluasi'}
                        </Button>
                      </div>
                    </div>
                  )}

                  <div className="certificate-input-row">
                    <label htmlFor="student-name-input" className="cert-label">
                      Nama Lengkap Siswa / Pelajar:
                    </label>
                    <input
                      id="student-name-input"
                      type="text"
                      value={studentName}
                      onChange={handleStudentNameChange}
                      placeholder="Masukkan nama Anda..."
                      className="cert-text-input"
                    />
                  </div>

                  {/* TAMPILAN FISIK SERTIFIKAT DIGITAL */}
                  <div
                    className={`certificate-frame ${!isCertificateEarned ? 'certificate-frame--preview' : ''}`}
                    id="printable-certificate"
                    style={!isCertificateEarned ? { opacity: 0.82, position: 'relative' } : {}}
                  >
                    {!isCertificateEarned && (
                      <div
                        style={{
                          position: 'absolute',
                          top: '16px',
                          right: '16px',
                          background: '#f59e0b',
                          color: '#ffffff',
                          padding: '0.35rem 0.85rem',
                          borderRadius: '9999px',
                          fontWeight: '800',
                          fontSize: '0.75rem',
                          letterSpacing: '0.05em',
                          zIndex: 10,
                          boxShadow: '0 2px 6px rgba(0,0,0,0.15)'
                        }}
                      >
                        PRATINJAU — BELUM VALID
                      </div>
                    )}
                    <div className="cert-inner-border">
                      <div className="cert-watermark">CHEMVERSE</div>
                      
                      <div className="cert-header">
                        <div className="cert-logo-circle">🔬</div>
                        <h2 className="cert-main-title">SERTIFIKAT KELULUSAN</h2>
                        <span className="cert-subtitle">KURSUS & LABORATORIUM VIRTUAL KINETIKA KIMIA</span>
                      </div>

                      <div className="cert-body">
                        <p className="cert-statement">Diberikan dengan bangga kepada:</p>
                        <h3 className="cert-recipient-name">{studentName || 'Pelajar Kimia Hebat'}</h3>
                        <p className="cert-description">
                          Telah berhasil menyelesaikan seluruh rangkaian materi lembar belajar laboratorium 
                          <strong> Laju Reaksi Kimia (Modul 1 s.d. Modul 5)</strong> sesuai Capaian Pembelajaran 
                          Fase F Kurikulum Merdeka dengan pencapaian modul <strong>{progressPercent}%</strong>.
                        </p>
                      </div>

                      <div className="cert-details-row">
                        <div className="cert-detail-item">
                          <span className="detail-label">Nilai Kuis:</span>
                          <strong className="detail-val">
                            {hasValidScore ? `${bestScore} / 100` : '— / 100'}
                          </strong>
                        </div>
                        <div className="cert-detail-item">
                          <span className="detail-label">Predikat:</span>
                          <strong className="detail-val">
                            {hasValidScore ? getPredikat(bestScore) : '—'}
                          </strong>
                        </div>
                        <div className="cert-detail-item">
                          <span className="detail-label">Tanggal:</span>
                          <strong className="detail-val">{issueDate}</strong>
                        </div>
                      </div>

                      <div className="cert-footer">
                        <div className="cert-signature-box">
                          <div className="sign-line"></div>
                          <span className="sign-name">ChemVerse Digital Academic</span>
                          <span className="sign-role">Platform Bahan Ajar Digital Kimia SMA</span>
                        </div>
                        <div className="cert-seal">
                          <span>VERIFIED</span>
                          <span>Fase F</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="certificate-actions">
                    <Button
                      variant="primary"
                      size="lg"
                      onClick={isCertificateEarned ? handlePrintCertificate : undefined}
                      disabled={!isCertificateEarned}
                      title={!isCertificateEarned ? 'Sertifikat belum memenuhi syarat kelulusan (KKM minimal 70)' : 'Cetak atau simpan sertifikat PDF'}
                    >
                      🖨️ Cetak / Simpan PDF Sertifikat
                    </Button>
                    <Button variant="secondary" size="lg" onClick={() => onNavigate('kuis')}>
                      📝 Buka Arena Kuis
                    </Button>
                  </div>
                </div>

                <div className="subchapter-footer">
                  <Button variant="secondary" onClick={() => setActiveTab('5.2')}>
                    ← Kembali ke Bagian 5.2
                  </Button>
                  <Button variant="primary" onClick={() => setActiveTab('5.4')}>
                    Lanjut ke Kuis Modul 5 (5 Soal) →
                  </Button>
                </div>
              </article>
            )}

            {/* SUBBAB 5.4 KUIS MODUL 5 (5 SOAL) */}
            {activeTab === '5.4' && (
              <article className="subchapter-card">
                <div className="subchapter-header">
                  <div>
                    <span className="section-label">Bagian 5.4 • Kuis Latihan Bab 5</span>
                    <h3 className="section-heading">Kuis Modul 5: Sintesis &amp; Aplikasi Kinetika Kimia (5 Soal)</h3>
                  </div>
                  <button
                    type="button"
                    className={`check-completion-btn ${isSubchapterComplete('5.4') ? 'completed' : ''}`}
                    onClick={() => toggleSubchapter('5.4')}
                  >
                    {isSubchapterComplete('5.4') ? '✓ Selesai Dipelajari' : 'Tandai Selesai'}
                  </button>
                </div>

                <div className="subchapter-body">
                  <ModuleQuiz
                    moduleId="modul-5"
                    moduleLabel="Modul 5"
                    onCompleteQuiz={() => {
                      if (!isSubchapterComplete('5.4')) toggleSubchapter('5.4');
                    }}
                  />
                </div>

                <div className="subchapter-footer">
                  <Button variant="secondary" onClick={() => setActiveTab('5.3')}>
                    ← Kembali ke Bagian 5.3
                  </Button>
                  <Button variant="primary" onClick={() => onNavigate('home')}>
                    🏠 Selesai &amp; Kembali ke Dashboard
                  </Button>
                </div>
              </article>
            )}
          </div>
        </div>
      </main>

      {/* Navigasi Bawah */}
      <footer className="page-bottom-nav">
        <Button variant="secondary" size="lg" onClick={() => onNavigate('modul-4')}>
          ← Kembali ke Modul 4
        </Button>
        <Button variant="primary" size="lg" onClick={() => onNavigate('home')}>
          🏠 Kembali ke Beranda ChemVerse
        </Button>
      </footer>
    </div>
  );
}
