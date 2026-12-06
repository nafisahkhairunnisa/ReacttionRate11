import { useState } from 'react';
import { MODULE_QUIZZES } from '../../data/moduleQuizzes';
import { useGamification } from '../../hooks/useGamification';
import { useCourseProgress } from '../../hooks/useCourseProgress';
import { getStorageItem, setStorageItem } from '../../utils/storage';
import { Button } from '../common/Button';
import { Badge } from '../common/Badge';

function persistModuleQuizResult(storageKey, score, nextBest) {
  setStorageItem(storageKey, {
    lastScore: score,
    bestScore: nextBest,
    updatedAt: new Date().toISOString()
  });
}

/**
 * ModuleQuiz Component - ChemVerse
 * Kuis Latihan Mandiri 5 Soal di dalam masing-masing Modul (Modul 1 s.d. Modul 4).
 */
export function ModuleQuiz({ moduleId, moduleLabel, onCompleteQuiz }) {
  const questions = MODULE_QUIZZES[moduleId] || [];
  const storageKey = `kinetilab_mod_quiz_${moduleId}`;
  const { addXP } = useGamification();
  const { markModuleQuizComplete } = useCourseProgress();

  const [savedBest, setSavedBest] = useState(() => {
    const saved = getStorageItem(storageKey, null);
    return typeof saved?.bestScore === 'number' ? saved.bestScore : null;
  });

  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [showHints, setShowHints] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const total = questions.length;
  const answeredCount = Object.keys(selectedAnswers).length;

  const handleSelect = (qId, optId) => {
    if (isSubmitted) return;
    setSelectedAnswers((prev) => ({ ...prev, [qId]: optId }));
  };

  const toggleHint = (qId) => {
    setShowHints((prev) => ({ ...prev, [qId]: !prev[qId] }));
  };

  const handleSubmit = () => {
    let correct = 0;
    questions.forEach((q) => {
      if (selectedAnswers[q.id] === q.correctAnswer) {
        correct++;
      }
    });
    const score = total > 0 ? Math.round((correct / total) * 100) : 0;
    const nextBest = savedBest !== null ? Math.max(savedBest, score) : score;

    persistModuleQuizResult(storageKey, score, nextBest);
    setSavedBest(nextBest);
    addXP(Math.round(score / 2));
    setIsSubmitted(true);

    if (score >= 60) {
      markModuleQuizComplete(moduleId);
      if (onCompleteQuiz) {
        onCompleteQuiz();
      }
    }
  };

  const handleRetry = () => {
    setSelectedAnswers({});
    setShowHints({});
    setIsSubmitted(false);
  };

  const correctCount = isSubmitted
    ? questions.filter((q) => selectedAnswers[q.id] === q.correctAnswer).length
    : 0;
  const finalScore = total > 0 ? Math.round((correctCount / total) * 100) : 0;

  return (
    <div className="module-quiz-box">
      <div className="mod-quiz-top-bar">
        <div>
          <Badge variant="cyan">KUIS MODUL • 5 SOAL</Badge>
          <h4 className="mod-quiz-heading">Cek Pemahaman {moduleLabel}</h4>
        </div>
        {savedBest !== null && (
          <div className="mod-quiz-best-pill">
            Skor Terbaik: <strong>{savedBest} / 100</strong>
          </div>
        )}
      </div>

      {isSubmitted && (
        <div className={`mod-quiz-result-banner ${finalScore >= 60 ? 'pass' : 'review'}`} role="status">
          <div>
            <strong>Hasil {moduleLabel}: {finalScore} / 100</strong> ({correctCount} benar dari {total} soal)
            <p style={{ margin: '0.25rem 0 0', fontSize: '0.9rem' }}>
              {finalScore >= 60
                ? 'Selamat! Kuis modul ini tuntas (≥ 60) dan modul berikutnya kini terbuka.'
                : 'Skor minimal 60 / 100 diperlukan untuk menuntaskan kuis dan membuka modul berikutnya. Tinjau pembahasan lalu ulangi kuis!'}
            </p>
          </div>
          <Button variant="secondary" size="sm" onClick={handleRetry}>
            🔄 Ulangi Kuis Modul
          </Button>
        </div>
      )}

      <div className="mod-quiz-questions-list">
        {questions.map((q, index) => {
          const userChoice = selectedAnswers[q.id];
          const isCorrect = userChoice === q.correctAnswer;

          return (
            <div
              key={q.id}
              className={`mod-quiz-q-card ${isSubmitted ? (isCorrect ? 'is-correct' : 'is-wrong') : ''}`}
            >
              <div className="mod-quiz-q-head">
                <span className="mod-quiz-q-num">Soal {index + 1} dari {total}</span>
                {!isSubmitted ? (
                  <button
                    type="button"
                    className="btn-toggle-hint"
                    onClick={() => toggleHint(q.id)}
                  >
                    {showHints[q.id] ? 'Tutup Petunjuk' : '💡 Petunjuk'}
                  </button>
                ) : (
                  <Badge variant={isCorrect ? 'effective' : 'ineffective'}>
                    {isCorrect ? '✓ Benar (+20)' : '✗ Salah'}
                  </Badge>
                )}
              </div>

              {showHints[q.id] && !isSubmitted && (
                <div className="hint-callout-box" style={{ marginBottom: '0.75rem' }}>
                  <span className="hint-tag">PETUNJUK:</span>
                  <p>{q.hint}</p>
                </div>
              )}

              <p className="mod-quiz-q-text">{q.question}</p>

              <div className="options-list" role="radiogroup" aria-label={`Pilihan Soal ${index + 1}`}>
                {q.options.map((opt) => {
                  const isSelected = userChoice === opt.id;
                  const showRightHighlight = isSubmitted && opt.id === q.correctAnswer;
                  const showWrongHighlight = isSubmitted && isSelected && opt.id !== q.correctAnswer;

                  return (
                    <button
                      key={opt.id}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      disabled={isSubmitted}
                      className={`option-choice-item mod-quiz-opt${isSelected ? ' selected' : ''}${showRightHighlight ? ' opt-right' : ''}${showWrongHighlight ? ' opt-wrong' : ''}`}
                      onClick={() => handleSelect(q.id, opt.id)}
                    >
                      <span className="option-letter">{opt.id}</span>
                      <span className="option-text">{opt.text}</span>
                    </button>
                  );
                })}
              </div>

              {isSubmitted && (
                <div className="review-explanation-box" style={{ marginTop: '0.75rem' }}>
                  <strong>💡 Pembahasan:</strong>
                  <p>{q.explanation}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {!isSubmitted && (
        <div className="mod-quiz-submit-row">
          <span className="mod-quiz-counter">
            Terjawab: <strong>{answeredCount} / {total}</strong> soal
          </span>
          <Button variant="primary" size="md" onClick={handleSubmit}>
            ✓ Periksa Jawaban Kuis ({moduleLabel})
          </Button>
        </div>
      )}
    </div>
  );
}
