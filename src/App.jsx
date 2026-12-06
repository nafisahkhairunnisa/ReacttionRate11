import { useState, useEffect } from 'react';
import { CourseProgressProvider } from './context/CourseProgressContext.jsx';
import { GamificationProvider } from './context/GamificationContext.jsx';
import { AuthProvider } from './context/AuthContext.jsx';
import { useAuth } from './hooks/useAuth';
import { useCourseProgress } from './hooks/useCourseProgress';
import { COURSE_CHAPTERS } from './data/courseChapters';
import { Header } from './components/layout/Header';
import { HomePage } from './components/home/HomePage';
import { Module1Page } from './pages/Module1Page';
import { Module2Page } from './pages/Module2Page';
import { Module3Page } from './pages/Module3Page';
import { Module4Page } from './pages/Module4Page';
import { QuizPage } from './pages/QuizPage';
import { LoginPage } from './pages/LoginPage';
import { TeacherDashboardPage } from './pages/TeacherDashboardPage';

const VALID_PAGES = ['home', 'modul-1', 'modul-2', 'modul-3', 'modul-4', 'kuis', 'login', 'guru'];

const DEFAULT_SUBCHAPTER = {
  'modul-1': '1.1',
  'modul-2': '2.1',
  'modul-3': '3.1',
  'modul-4': '4.1'
};

function isValidSubchapterForPage(pageId, subId) {
  if (!pageId.startsWith('modul-') || !subId) return false;
  const num = Number(pageId.replace('modul-', ''));
  const chapter = COURSE_CHAPTERS.find((c) => c.number === num);
  return Boolean(chapter && chapter.subchapters.some((s) => s.id === subId));
}

/**
 * Mendapatkan ID halaman & sub-bab awal dari hash URL peramban
 * Mendukung: #home, #modul-1 s.d. #modul-4 (atau #modul-2/2.3), #kuis, #login, #guru
 */
function getInitialRoute() {
  const raw = window.location.hash.replace('#', '');
  const [pagePart, subPart] = raw.split('/');
  const page = VALID_PAGES.includes(pagePart) ? pagePart : 'home';
  const sub = isValidSubchapterForPage(page, subPart)
    ? subPart
    : (DEFAULT_SUBCHAPTER[page] || '');
  return { page, sub };
}

/**
 * Komponen Pengelola Rute & Hak Akses Berdasarkan Status Login
 */
function AppContent({ currentPage, activeSubchapter, navigateTo }) {
  const { isLoggedIn, isTeacher, authLoading } = useAuth();
  const { isPageUnlocked, getMissingPrerequisites } = useCourseProgress();

  const protectedPages = ['modul-1', 'modul-2', 'modul-3', 'modul-4', 'kuis'];
  const isProtected = protectedPages.includes(currentPage);
  const isTeacherPage = currentPage === 'guru';

  if (authLoading) {
    return (
      <div className="auth-loading-screen">
        <div className="loading-spinner">🧪</div>
        <p>Menghubungkan ke sesi ChemVerse...</p>
      </div>
    );
  }

  if (isProtected && !isLoggedIn) {
    return (
      <LoginPage
        onNavigate={navigateTo}
        redirectNotice="Akses Modul Terkunci: Silakan masuk menggunakan Akun Google atau Email Anda untuk membuka Modul 1 sampai Modul 4."
      />
    );
  }

  if (isTeacherPage && (!isLoggedIn || !isTeacher)) {
    return (
      <LoginPage
        onNavigate={navigateTo}
        redirectNotice="Akses Panel Guru memerlukan otorisasi pendidik. Silakan masuk menggunakan akun Guru Kimia."
      />
    );
  }

  if (isLoggedIn && !isPageUnlocked(currentPage, isTeacher)) {
    const missingPrereqs = getMissingPrerequisites(currentPage);
    const firstMissing = missingPrereqs[0];
    const targetLabel = currentPage === 'kuis'
      ? 'Evaluasi Akhir (20 Soal)'
      : `Modul ${currentPage.replace('modul-', '')}`;

    return (
      <section className="module-lock-gate" aria-labelledby="lock-gate-title">
        <div className="gate-lock-icon" aria-hidden="true">🔒</div>
        <h2 id="lock-gate-title" className="gate-title">{targetLabel} Masih Terkunci</h2>
        <p className="gate-desc">
          Untuk mengakses {targetLabel}, Anda harus menyelesaikan seluruh sub-bab dan kuis pada modul sebelumnya terlebih dahulu (skor kuis minimal 60/100).
        </p>

        <div className="lock-prereq-list">
          {missingPrereqs.map((item) => (
            <div key={item.pageId} className="lock-prereq-item">
              <div className="lock-prereq-head">
                <strong>Modul {item.chapterNumber}: {item.title}</strong>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => navigateTo(item.pageId)}
                >
                  Buka Modul {item.chapterNumber} →
                </button>
              </div>
              <ul className="lock-prereq-details">
                {item.incompleteSubs.length > 0 && (
                  <li>
                    Sub-bab belum ditandai selesai: {item.incompleteSubs.map((s) => s.id).join(', ')}
                  </li>
                )}
                {!item.quizDone && (
                  <li>Kuis Modul {item.chapterNumber} belum diselesaikan (skor ≥ 60)</li>
                )}
              </ul>
            </div>
          ))}
        </div>

        {firstMissing && (
          <div className="gate-center-action">
            <button
              type="button"
              className="btn btn-primary btn-lg btn-gate-login"
              onClick={() => navigateTo(firstMissing.pageId)}
            >
              🚀 Lanjutkan Modul {firstMissing.chapterNumber} Sekarang →
            </button>
          </div>
        )}
      </section>
    );
  }

  const handleSubchapterChange = (subId) => {
    navigateTo(currentPage, subId);
  };

  return (
    <>
      {currentPage === 'home' && (
        <HomePage onNavigate={navigateTo} />
      )}

      {currentPage === 'modul-1' && (
        <Module1Page
          onNavigate={navigateTo}
          activeSubchapter={activeSubchapter}
          onSelectSubchapter={handleSubchapterChange}
        />
      )}

      {currentPage === 'modul-2' && (
        <Module2Page
          onNavigate={navigateTo}
          activeSubchapter={activeSubchapter}
          onSelectSubchapter={handleSubchapterChange}
        />
      )}

      {currentPage === 'modul-3' && (
        <Module3Page
          onNavigate={navigateTo}
          activeSubchapter={activeSubchapter}
          onSelectSubchapter={handleSubchapterChange}
        />
      )}

      {currentPage === 'modul-4' && (
        <Module4Page
          onNavigate={navigateTo}
          activeSubchapter={activeSubchapter}
          onSelectSubchapter={handleSubchapterChange}
        />
      )}

      {currentPage === 'kuis' && (
        <QuizPage onNavigate={navigateTo} />
      )}

      {currentPage === 'login' && (
        <LoginPage onNavigate={navigateTo} />
      )}

      {currentPage === 'guru' && (
        <TeacherDashboardPage onNavigate={navigateTo} />
      )}
    </>
  );
}

/**
 * Root Application Component - ChemVerse (KinetiLab 11)
 * Mengelola navigasi terpusat seluruh modul (Modul 1 s.d. 4), sub-bab di sidebar kiri,
 * evaluasi, autentikasi pengguna, dan Panel Guru.
 */
function App() {
  const [route, setRoute] = useState(getInitialRoute);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  // Pantau perubahan hash di URL
  useEffect(() => {
    const handleHashChange = () => {
      setRoute(getInitialRoute());
      setIsMobileSidebarOpen(false);
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Fungsi navigasi halaman & sub-bab terpusat
  const navigateTo = (pageId, subchapterId) => {
    const targetSub = isValidSubchapterForPage(pageId, subchapterId)
      ? subchapterId
      : (DEFAULT_SUBCHAPTER[pageId] || '');

    setRoute({ page: pageId, sub: targetSub });
    setIsMobileSidebarOpen(false);

    if (pageId === 'home') {
      window.location.hash = '';
    } else if (targetSub && targetSub !== DEFAULT_SUBCHAPTER[pageId]) {
      window.location.hash = `${pageId}/${targetSub}`;
    } else {
      window.location.hash = pageId;
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <AuthProvider>
      <CourseProgressProvider>
        <GamificationProvider>
          <div className="app-layout">
            {/* Sidebar Navigasi Kiri: Modul (Heading 1) & Sub-bab (Heading 2) */}
            <Header
              currentPage={route.page}
              activeSubchapter={route.sub}
              onNavigate={navigateTo}
              isCollapsed={isSidebarCollapsed}
              onToggleCollapse={() => setIsSidebarCollapsed((prev) => !prev)}
              isMobileOpen={isMobileSidebarOpen}
              onToggleMobile={() => setIsMobileSidebarOpen((prev) => !prev)}
              onCloseMobile={() => setIsMobileSidebarOpen(false)}
            />

            <div className="app-workspace">
              <main className="app-main-content">
                <AppContent
                  currentPage={route.page}
                  activeSubchapter={route.sub}
                  navigateTo={navigateTo}
                />
              </main>
            </div>
          </div>
        </GamificationProvider>
      </CourseProgressProvider>
    </AuthProvider>
  );
}

export default App;
