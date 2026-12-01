import { useState } from 'react';
import { QUIZ_QUESTIONS } from '../data/quizQuestions';
import { setStorageItem, getStorageItem, STORAGE_KEYS } from '../utils/storage';
import { useGamification } from '../hooks/useGamification';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';

// Versi soal — bump ini jika bank soal berubah agar attempt lama tidak bercampur
const QUESTION_VERSION = 'v2-20-c3c5';

/**
 * QuizPage Component - ChemVerse
 * Halaman Kuis Evaluasi Komprehensif 20 Soal Pilihan Ganda (Tingkat C3–C5)
 * Kinetika Kimia Kelas 11 SMA.
 * Dilengkapi navigasi nomor soal, petunjuk rumus, lencana level kognitif C3–C5,
 * umpan balik instan, pembahasan kimia mendalam, penyimpanan draf & riwayat lokal,
 * dan integrasi poin XP.
 *
 * Fix S2-05-02: Draf disimpan per butir ke localStorage; riwayat tidak tertimpa.
 * Fix S2-05-04: Pesan gagal simpan ditampilkan ke pengguna.
 */
export function QuizPage({ onNavigate }) {
  const { addXP } = useGamification();

  // Muat draf tersimpan (S2-05-02: pulihkan jawaban setelah reload)
  const [selectedAnswers, setSelectedAnswers] = useState(() => {
    const draft = getStorageItem(`${STORAGE_KEYS.QUIZ}_draft`, null);
    if (draft && draft.questionVersion === QUESTION_VERSION && typeof draft.answers === 'object') {
      return draft.answers;
    }
    return {};
  });

  // State kuis
  const [currentIdx, setCurrentIdx] = useState(0);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showHint, setShowHint] = useState({});
  // S2-05-04: status penyimpanan hasil
  const [saveError, setSaveError] = useState(false);

  const currentQ = QUIZ_QUESTIONS[currentIdx];
  const totalQuestions = QUIZ_QUESTIONS.length;

  // Tangani pemilihan opsi — simpan draf per butir ke localStorage (S2-05-02)
  const handleSelectOption = (optionId) => {
    if (isSubmitted) return;
    setSelectedAnswers((prev) => {
      const next = { ...prev, [currentQ.id]: optionId };
      // Simpan draf secara aman agar dapat dipulihkan setelah reload
      setStorageItem(`${STORAGE_KEYS.QUIZ}_draft`, {
        answers: next,
        questionVersion: QUESTION_VERSION,
        savedAt: new Date().toISOString()
      });
      return next;
    });
  };

  // Toggle petunjuk rumus
  const toggleHintForCurrent = () => {
    setShowHint((prev) => ({
      ...prev,
      [currentQ.id]: !prev[currentQ.id]
    }));
  };

  // Hitung skor saat disubmit
  const handleSubmitQuiz = () => {
    let correctCount = 0;
    QUIZ_QUESTIONS.forEach((q) => {
      if (selectedAnswers[q.id] === q.correctAnswer) {
        correctCount++;
      }
    });

    const finalScore = Math.round((correctCount / totalQuestions) * 100);
    const attemptId = `attempt-${Date.now()}`;

    // Baca riwayat lama (S2-05-02: jangan timpa, tambahkan ke array riwayat)
    const prevHistory = getStorageItem(STORAGE_KEYS.QUIZ, null);
    const prevAttempts = Array.isArray(prevHistory?.attempts) ? prevHistory.attempts : [];
    const prevBest = typeof prevHistory?.bestScore === 'number' ? prevHistory.bestScore : null;

    const newAttempt = {
      attemptId,
      questionVersion: QUESTION_VERSION,
      score: finalScore,
      correctCount,
      total: totalQuestions,
      answers: { ...selectedAnswers },
      completedAt: new Date().toISOString()
    };

    const newBestScore = prevBest !== null ? Math.max(prevBest, finalScore) : finalScore;

    const historyPayload = {
      // Skor terbaru & terbaik
      score: finalScore,
      bestScore: newBestScore,
      correctCount,
      total: totalQuestions,
      questionVersion: QUESTION_VERSION,
      completedAt: new Date().toISOString(),
      // Riwayat semua percobaan (S2-05-02: skor lama tidak hilang)
      attempts: [newAttempt, ...prevAttempts]
    };

    // Simpan riwayat kuis — tangani kegagalan simpan (S2-05-04)
    const quizSaved = setStorageItem(STORAGE_KEYS.QUIZ, historyPayload);

    // Simpan otomatis ke daftar rekapitulasi nilai untuk Panel Guru
    const studentUser = getStorageItem(STORAGE_KEYS.AUTH, { name: 'Siswa Belajar Mandiri', className: 'XI MIPA 1' });
    const existingScores = getStorageItem(STORAGE_KEYS.STUDENT_SCORES, []);
    const newScoreEntry = {
      id: `quiz-${Date.now()}`,
      name: studentUser.name || 'Siswa Mandiri',
      className: studentUser.className || 'XI MIPA 1',
      score: finalScore,
      correctCount,
      total: totalQuestions,
      passed: finalScore >= 75,
      date: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })
    };
    const otherScores = Array.isArray(existingScores) ? existingScores.filter((s) => s.name !== newScoreEntry.name) : [];
    setStorageItem(STORAGE_KEYS.STUDENT_SCORES, [newScoreEntry, ...otherScores]);

    // Hapus draf setelah submit berhasil (S2-05-02)
    if (quizSaved) {
      setStorageItem(`${STORAGE_KEYS.QUIZ}_draft`, null);
    }

    // Beri tahu pengguna jika penyimpanan gagal (S2-05-04)
    setSaveError(!quizSaved);

    // Tambah XP gamifikasi
    addXP(finalScore);

    setIsSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Ulangi kuis — hapus draf, reset state (S2-05-02: riwayat di storage tetap aman)
  const handleResetQuiz = () => {
    setStorageItem(`${STORAGE_KEYS.QUIZ}_draft`, null);
    setSelectedAnswers({});
    setIsSubmitted(false);
    setSaveError(false);
    setCurrentIdx(0);
    setShowHint({});
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Hitung statistik jika sudah submit
  const correctCount = isSubmitted
    ? QUIZ_QUESTIONS.filter((q) => selectedAnswers[q.id] === q.correctAnswer).length
    : 0;
  const scorePercent = Math.round((correctCount / totalQuestions) * 100);
  const answeredCount = Object.keys(selectedAnswers).length;

  return (
    <div className="quiz-page-container">
      {/* Breadcrumb Navigasi */}
      <nav className="page-breadcrumb-bar" aria-label="Navigasi Halaman Kuis">
        <div className="breadcrumb-links">
          <button type="button" className="breadcrumb-btn" onClick={() => onNavigate('home')}>
            Beranda
          </button>
          <span className="breadcrumb-sep">/</span>
          <span className="breadcrumb-current">Kuis Komprehensif (20 Soal C3–C5)</span>
        </div>
        <div className="page-nav-actions">
          <Button variant="secondary" size="sm" onClick={() => onNavigate('home')}>
            ← Ke Dashboard
          </Button>
          <Button variant="secondary" size="sm" onClick={() => onNavigate('modul-5')}>
            Ke Modul 5 →
          </Button>
        </div>
      </nav>

      {/* Header Kuis */}
      <header className="quiz-page-hero">
        <div className="hero-badge-row">
          <Badge variant="primary">EVALUASI KOMPREHENSIF</Badge>
          <Badge variant="cyan">20 Soal Pilihan Ganda • Level C3–C5</Badge>
          <span className="hero-time-estimate">⏱ Tanpa Batas Waktu • Umpan Balik Instan</span>
        </div>
        <h1 className="quiz-page-title">
          Kuis Evaluasi Keseluruhan: Laju Reaksi Kimia (20 Soal C3–C5)
        </h1>
        <p className="quiz-page-desc">
          Uji kemampuan penerapan (C3), analisis data &amp; grafik (C4), serta evaluasi desain kinetika kimia (C5) 
          mencakup seluruh Modul 1 sampai Modul 5.
        </p>
      </header>

      {/* TAMPILAN JIKA SUDAH DISUBMIT: KARTU HASIL & PEMBAHASAN */}
      {isSubmitted ? (
        <section className="quiz-results-section" aria-labelledby="results-title">
          <div className="results-summary-card">
            {/* S2-05-04: Peringatan jika penyimpanan localStorage gagal (misal QuotaExceededError) */}
            {saveError && (
              <div
                className="quiz-save-error-banner"
                role="alert"
                style={{
                  background: '#fef2f2',
                  border: '1px solid #ef4444',
                  color: '#991b1b',
                  padding: '0.85rem 1.15rem',
                  borderRadius: '0.5rem',
                  marginBottom: '1.25rem',
                  fontSize: '0.92rem',
                  lineHeight: '1.5'
                }}
              >
                ⚠️ <strong>Peringatan Penyimpanan:</strong> Skor kuis Anda ({scorePercent}/100) berhasil dihitung dan pembahasan dapat Anda pelajari di bawah. Namun, sistem <em>gagal menyimpan riwayat skor</em> ke peramban (misal karena kuota penyimpanan peramban penuh atau dibatasi). Silakan pastikan penyimpanan lokal peramban Anda aktif.
              </div>
            )}

            <div className="results-badge-strip">
              <Badge variant={scorePercent >= 70 ? 'effective' : 'warning'}>
                {scorePercent >= 70 ? '🎉 LULUS STANDAR KKM' : '📚 BUTUH LATIHAN LAGI'}
              </Badge>
            </div>

            <h2 id="results-title" className="results-main-title">
              Skor Akhir Anda: <span className="highlight-score">{scorePercent} / 100</span>
            </h2>

            <p className="results-desc-text">
              Anda menjawab dengan benar <strong>{correctCount} dari {totalQuestions} soal</strong>. 
              {scorePercent >= 70
                ? ' Selamat! Pemahaman kinetika kimia Anda telah sangat solid. Anda berhak mengklaim sertifikat kelulusan digital!'
                : ' Jangan berkecil hati! Silakan pelajari kembali pembahasan di bawah ini dan ulangi kuis untuk hasil maksimal.'}
            </p>

            <div className="results-action-buttons">
              <Button variant="secondary" size="lg" onClick={handleResetQuiz}>
                🔄 Ulangi Pengerjaan Kuis
              </Button>
              <Button variant="primary" size="lg" onClick={() => onNavigate('modul-5')}>
                🎓 Klaim Sertifikat di Modul 5 →
              </Button>
            </div>
          </div>

          {/* PEMBAHASAN LENGKAP TIAP SOAL (1-20) */}
          <div className="quiz-review-wrapper">
            <h3 className="review-title">Pembahasan Mendalam Langkah demi Langkah ({totalQuestions} Soal C3–C5)</h3>
            <div className="review-list">
              {QUIZ_QUESTIONS.map((q, index) => {
                const userAns = selectedAnswers[q.id];
                const isCorrect = userAns === q.correctAnswer;
                const pointPerQuestion = Math.round(100 / totalQuestions);
                return (
                  <article key={q.id} className={`review-item-card ${isCorrect ? 'correct' : 'incorrect'}`}>
                    <div className="review-item-header">
                      <div className="review-num-badge">
                        <span className="q-badge">Soal #{index + 1}</span>
                        {q.level && <Badge variant="warning">Level {q.level}</Badge>}
                        <span className="q-cat">{q.category}</span>
                      </div>
                      <Badge variant={isCorrect ? 'effective' : 'ineffective'}>
                        {isCorrect ? `✓ Jawaban Benar (+${pointPerQuestion})` : '✗ Jawaban Salah (0)'}
                      </Badge>
                    </div>

                    <p className="review-question-text">{q.question}</p>

                    <div className="review-answer-status">
                      <div className="status-row">
                        <span className="status-label">Pilihan Jawaban Anda:</span>
                        <strong className={`status-val ${isCorrect ? 'text-green' : 'text-red'}`}>
                          {userAns ? `${userAns}. ${q.options.find(o => o.id === userAns)?.text}` : 'Tidak dijawab'}
                        </strong>
                      </div>
                      {!isCorrect && (
                        <div className="status-row">
                          <span className="status-label">Kunci Jawaban yang Benar:</span>
                          <strong className="status-val text-green">
                            {q.correctAnswer}. {q.options.find(o => o.id === q.correctAnswer)?.text}
                          </strong>
                        </div>
                      )}
                    </div>

                    <div className="review-explanation-box">
                      <strong>💡 Pembahasan Kimia:</strong>
                      <p>{q.explanation}</p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      ) : (
        /* TAMPILAN PENGERJAAN SOAL (AKTIF) */
        <section className="quiz-working-section">
          {/* Baris Navigasi Nomor Soal (1 - 10) */}
          <div className="question-nav-strip" aria-label="Daftar Nomor Soal">
            <span className="nav-strip-label">Nomor Soal:</span>
            <div className="bubbles-row">
              {QUIZ_QUESTIONS.map((q, idx) => {
                const isAnswered = !!selectedAnswers[q.id];
                const isCurrent = idx === currentIdx;
                return (
                  <button
                    key={q.id}
                    type="button"
                    className={`q-bubble-btn ${isCurrent ? 'current' : ''} ${isAnswered ? 'answered' : ''}`}
                    onClick={() => setCurrentIdx(idx)}
                    title={`Lompat ke Soal ${idx + 1}`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
            <span className="nav-strip-progress">
              Terjawab: <strong>{answeredCount} / {totalQuestions}</strong>
            </span>
          </div>

          {/* Kartu Pertanyaan Aktif */}
          <article className="question-main-card">
            <div className="q-card-header">
              <div className="q-header-meta">
                <span className="q-sequence">SOAL {currentIdx + 1} DARI {totalQuestions}</span>
                {currentQ.level && <Badge variant="warning">Level {currentQ.level}</Badge>}
                <Badge variant="cyan">{currentQ.category}</Badge>
              </div>
              <button
                type="button"
                className="btn-toggle-hint"
                onClick={toggleHintForCurrent}
              >
                {showHint[currentQ.id] ? 'Tutup Petunjuk' : '💡 Butuh Petunjuk Rumus?'}
              </button>
            </div>

            {/* Kotak Petunjuk jika dibuka */}
            {showHint[currentQ.id] && (
              <div className="hint-callout-box">
                <span className="hint-tag">PETUNJUK KIMIA:</span>
                <p>{currentQ.hint}</p>
              </div>
            )}

            <div className="q-card-body">
              <h3 className="q-text">{currentQ.question}</h3>

              {/* Opsi Pilihan Ganda (A, B, C, D, E) */}
              <div className="options-list" role="radiogroup" aria-label={`Pilihan Jawaban Soal ${currentIdx + 1}`}>
                {currentQ.options.map((opt) => {
                  const isSelected = selectedAnswers[currentQ.id] === opt.id;
                  return (
                    <div
                      key={opt.id}
                      role="radio"
                      aria-checked={isSelected}
                      tabIndex={0}
                      className={`option-choice-item ${isSelected ? 'selected' : ''}`}
                      onClick={() => handleSelectOption(opt.id)}
                      onKeyDown={(e) => {
                        if (e.key === ' ' || e.key === 'Enter') handleSelectOption(opt.id);
                      }}
                    >
                      <div className="option-letter">{opt.id}</div>
                      <div className="option-text">{opt.text}</div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Navigasi Bawah Kartu Soal */}
            <div className="q-card-footer">
              <Button
                variant="secondary"
                disabled={currentIdx === 0}
                onClick={() => setCurrentIdx((prev) => Math.max(0, prev - 1))}
              >
                ← Soal Sebelumnya
              </Button>

              {currentIdx < totalQuestions - 1 ? (
                <Button
                  variant="primary"
                  onClick={() => setCurrentIdx((prev) => Math.min(totalQuestions - 1, prev + 1))}
                >
                  Soal Selanjutnya →
                </Button>
              ) : (
                <Button
                  variant="primary"
                  className="btn-submit-quiz"
                  onClick={handleSubmitQuiz}
                >
                  🚀 Kumpulkan & Periksa Hasil Evaluasi
                </Button>
              )}
            </div>
          </article>
        </section>
      )}

      {/* Navigasi Kembali Bawah */}
      <footer className="page-bottom-nav">
        <Button variant="secondary" size="lg" onClick={() => onNavigate('home')}>
          🏠 Kembali ke Beranda
        </Button>
        <Button variant="primary" size="lg" onClick={() => onNavigate('modul-5')}>
          Klaim Sertifikat di Modul 5 →
        </Button>
      </footer>
    </div>
  );
}

