import { useState, useEffect, useRef } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { useCourseProgress } from '../../hooks/useCourseProgress';
import { COURSE_CHAPTERS } from '../../data/courseChapters';
import { getStorageItem, setStorageItem, STORAGE_KEYS } from '../../utils/storage';

const MODULE_ICONS = {
  1: '🧪',
  2: '⚗️',
  3: '📊',
  4: '⚡',
  5: '🎓'
};

const DEFAULT_SIDEBAR_WIDTH = 264;
const MIN_SIDEBAR_WIDTH = 190;
const MAX_SIDEBAR_WIDTH = 440;
const COLLAPSE_DRAG_THRESHOLD = 100;

function clampSidebarWidth(value) {
  if (typeof value !== 'number' || !Number.isFinite(value)) return DEFAULT_SIDEBAR_WIDTH;
  return Math.min(MAX_SIDEBAR_WIDTH, Math.max(MIN_SIDEBAR_WIDTH, Math.round(value)));
}

function saveSidebarWidth(width) {
  const currentSettings = getStorageItem(STORAGE_KEYS.SETTINGS, {});
  const baseSettings =
    currentSettings && typeof currentSettings === 'object' && !Array.isArray(currentSettings)
      ? currentSettings
      : {};
  setStorageItem(STORAGE_KEYS.SETTINGS, { ...baseSettings, sidebarWidth: width });
}

/**
 * Header (Sidebar Navigasi Kiri ala ChatGPT) - ChemVerse
 * Menampilkan logo ChemVerse di atas, daftar navigasi vertikal di tengah,
 * handle geser (drag-to-resize lebar di desktop & swipe-to-close di mobile),
 * serta profil pengguna / tombol Login di bagian bawah sidebar.
 */
export function Header({
  currentPage = 'home',
  activeSubchapter = '',
  onNavigate,
  isCollapsed = false,
  onToggleCollapse,
  isMobileOpen = false,
  onToggleMobile,
  onCloseMobile
}) {
  const { currentUser, isLoggedIn, isTeacher, logout } = useAuth();
  const { isSubchapterComplete, isPageUnlocked } = useCourseProgress();
  const [manualCollapsedMods, setManualCollapsedMods] = useState({});

  // Lebar sidebar persisten (dapat digeser-geser dengan mouse/touch/keyboard)
  const [sidebarWidth, setSidebarWidth] = useState(() => {
    const saved = getStorageItem(STORAGE_KEYS.SETTINGS, null);
    return clampSidebarWidth(saved?.sidebarWidth);
  });
  const [isResizing, setIsResizing] = useState(false);
  const widthRef = useRef(sidebarWidth);

  // State geser (swipe) drawer pada layar mobile
  const [mobileSwipeOffset, setMobileSwipeOffset] = useState(0);
  const [isSwipingMobile, setIsSwipingMobile] = useState(false);
  const swipeGestureRef = useRef({ active: false, startX: 0, startY: 0, lockingHorizontal: false });

  // Tangani drag-resize di desktop selama isResizing aktif
  useEffect(() => {
    if (!isResizing) return undefined;

    document.body.style.cursor = 'col-resize';
    document.body.style.userSelect = 'none';

    const handlePointerMove = (moveEvent) => {
      const pointerX = moveEvent.clientX;
      if (pointerX < COLLAPSE_DRAG_THRESHOLD) {
        // Jika digeser jauh ke kiri, lipat sidebar otomatis & reset ke lebar default saat dibuka kembali
        setIsResizing(false);
        widthRef.current = DEFAULT_SIDEBAR_WIDTH;
        setSidebarWidth(DEFAULT_SIDEBAR_WIDTH);
        saveSidebarWidth(DEFAULT_SIDEBAR_WIDTH);
        if (!isCollapsed && onToggleCollapse) {
          onToggleCollapse();
        }
        return;
      }

      const nextWidth = clampSidebarWidth(pointerX);
      widthRef.current = nextWidth;
      setSidebarWidth(nextWidth);
    };

    const handlePointerUp = () => {
      setIsResizing(false);
      saveSidebarWidth(widthRef.current);
    };

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('pointercancel', handlePointerUp);

    return () => {
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handlePointerUp);
    };
  }, [isResizing, isCollapsed, onToggleCollapse]);

  const handleResizeStart = (e) => {
    if (e.button !== undefined && e.button !== 0) return;
    e.preventDefault();
    widthRef.current = sidebarWidth;
    setIsResizing(true);
  };

  const handleResizeReset = () => {
    widthRef.current = DEFAULT_SIDEBAR_WIDTH;
    setSidebarWidth(DEFAULT_SIDEBAR_WIDTH);
    saveSidebarWidth(DEFAULT_SIDEBAR_WIDTH);
  };

  const handleResizeKeyDown = (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      const next = clampSidebarWidth(sidebarWidth - 16);
      widthRef.current = next;
      setSidebarWidth(next);
      saveSidebarWidth(next);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      const next = clampSidebarWidth(sidebarWidth + 16);
      widthRef.current = next;
      setSidebarWidth(next);
      saveSidebarWidth(next);
    } else if (e.key === 'Home') {
      e.preventDefault();
      handleResizeReset();
    }
  };

  // Tangani geser (swipe ke kiri) pada drawer mobile
  const handleMobilePointerDown = (e) => {
    if (!isMobileOpen) return;
    swipeGestureRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      lockingHorizontal: false
    };
  };

  const handleMobilePointerMove = (e) => {
    const gesture = swipeGestureRef.current;
    if (!gesture.active || !isMobileOpen) return;

    const dx = e.clientX - gesture.startX;
    const dy = e.clientY - gesture.startY;

    if (!gesture.lockingHorizontal) {
      if (Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy)) {
        gesture.lockingHorizontal = true;
        setIsSwipingMobile(true);
      } else if (Math.abs(dy) > 10) {
        gesture.active = false;
        return;
      }
    }

    if (gesture.lockingHorizontal) {
      setMobileSwipeOffset(Math.min(0, dx));
    }
  };

  const handleMobilePointerEnd = () => {
    const gesture = swipeGestureRef.current;
    if (!gesture.active) return;

    gesture.active = false;
    gesture.lockingHorizontal = false;
    setIsSwipingMobile(false);

    if (mobileSwipeOffset < -70 && onCloseMobile) {
      setMobileSwipeOffset(0);
      onCloseMobile();
    } else {
      setMobileSwipeOffset(0);
    }
  };

  const handleNav = (pageId, subchapterId) => {
    if (subchapterId === undefined && pageId.startsWith('modul-')) {
      setManualCollapsedMods((prev) => ({ ...prev, [pageId]: false }));
    }
    if (onNavigate) {
      onNavigate(pageId, subchapterId);
    }
    if (onCloseMobile) {
      onCloseMobile();
    }
  };

  const toggleModuleExpand = (pageId) => {
    setManualCollapsedMods((prev) => {
      const currentlyExpanded = isModuleExpanded(pageId);
      return { ...prev, [pageId]: currentlyExpanded };
    });
  };

  const isModuleExpanded = (pageId) => {
    if (manualCollapsedMods[pageId] === true) return false;
    if (manualCollapsedMods[pageId] === false) return true;
    return currentPage === pageId;
  };

  const sidebarInlineStyle = {
    '--active-sidebar-width': `${sidebarWidth}px`,
    ...(isMobileOpen && mobileSwipeOffset < 0
      ? { transform: `translateX(${mobileSwipeOffset}px)` }
      : {})
  };

  return (
    <>
      {/* Topbar khusus layar ponsel / tablet (<= 960px) */}
      <header className="mobile-topbar no-print">
        <button
          type="button"
          className="sidebar-toggle-btn"
          onClick={onToggleMobile}
          aria-label="Buka menu navigasi sidebar"
          aria-expanded={isMobileOpen}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <line x1="9" y1="3" x2="9" y2="21" />
          </svg>
        </button>

        <button
          type="button"
          className="brand-group brand-group--compact"
          onClick={() => handleNav('home')}
          aria-label="Kembali ke Beranda ChemVerse"
        >
          <div className="brand-icon brand-icon--sm" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M10 2v7.31a2 2 0 0 1-.37 1.16l-4.92 7.37A2 2 0 0 0 6.38 21h11.24a2 2 0 0 0 1.67-3.16l-4.92-7.37A2 2 0 0 1 14 9.31V2" />
              <path d="M8.5 2h7" />
              <path d="M14 9.3a6.5 6.5 0 1 1-4 0" />
            </svg>
          </div>
          <span className="brand-title brand-title--sm">ChemVerse</span>
        </button>

        <div className="mobile-topbar-auth">
          {isLoggedIn ? (
            <button
              type="button"
              className="mobile-user-chip"
              onClick={onToggleMobile}
              title={`${currentUser.name} — Buka menu akun`}
            >
              <span>{currentUser.avatar}</span>
            </button>
          ) : (
            <button
              type="button"
              className="btn-header-login btn-header-login--sm"
              onClick={() => handleNav('login')}
            >
              Masuk
            </button>
          )}
        </div>
      </header>

      {/* Backdrop gelap saat sidebar dibuka di layar mobile */}
      {isMobileOpen && (
        <div
          className="sidebar-backdrop no-print"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}

      {/* Tombol buka kembali sidebar saat dilipat di desktop */}
      {isCollapsed && (
        <button
          type="button"
          className="desktop-sidebar-reopen no-print"
          onClick={onToggleCollapse}
          aria-label="Buka sidebar navigasi"
          title="Buka Sidebar"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <line x1="9" y1="3" x2="9" y2="21" />
          </svg>
        </button>
      )}

      {/* SIDEBAR KIRI ALA CHATGPT (DAPAT DIGESER-GESER LEBARNYA) */}
      <aside
        className={`site-sidebar no-print${isCollapsed ? ' collapsed' : ''}${isMobileOpen ? ' mobile-open' : ''}${isResizing || isSwipingMobile ? ' resizing' : ''}`}
        style={sidebarInlineStyle}
        aria-label="Sidebar Navigasi ChemVerse"
        onPointerDown={handleMobilePointerDown}
        onPointerMove={handleMobilePointerMove}
        onPointerUp={handleMobilePointerEnd}
        onPointerCancel={handleMobilePointerEnd}
      >
        {/* Bagian Atas Sidebar: Logo & Tombol Tutup Sidebar */}
        <div className="sidebar-header">
          <button
            type="button"
            className="brand-group"
            onClick={() => handleNav('home')}
            aria-label="Kembali ke Beranda ChemVerse"
          >
            <div className="brand-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M10 2v7.31a2 2 0 0 1-.37 1.16l-4.92 7.37A2 2 0 0 0 6.38 21h11.24a2 2 0 0 0 1.67-3.16l-4.92-7.37A2 2 0 0 1 14 9.31V2" />
                <path d="M8.5 2h7" />
                <path d="M14 9.3a6.5 6.5 0 1 1-4 0" />
              </svg>
            </div>
            <div className="brand-text">
              <h1 className="brand-title">ChemVerse</h1>
              <span className="brand-subtitle">Kinetika Kimia • Kelas 11</span>
            </div>
          </button>

          {/* Tombol Lipat (Desktop) / Tutup (Mobile) */}
          <button
            type="button"
            className="sidebar-toggle-btn sidebar-close-desktop"
            onClick={onToggleCollapse}
            aria-label="Tutup sidebar navigasi"
            title="Tutup Sidebar"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <line x1="9" y1="3" x2="9" y2="21" />
            </svg>
          </button>

          <button
            type="button"
            className="sidebar-toggle-btn sidebar-close-mobile"
            onClick={onCloseMobile}
            aria-label="Tutup menu sidebar"
            title="Tutup Menu"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* Bagian Tengah Sidebar: Daftar Navigasi Vertikal */}
        {onNavigate && (
          <nav className="sidebar-nav-scroll" aria-label="Navigasi Halaman ChemVerse">
            <div className="sidebar-nav-group">
              <button
                type="button"
                className={`sidebar-nav-btn ${currentPage === 'home' ? 'active' : ''}`}
                onClick={() => handleNav('home')}
              >
                <span className="sidebar-nav-icon" aria-hidden="true">🏠</span>
                <span className="sidebar-nav-label">Beranda</span>
              </button>
            </div>

            {isLoggedIn && (
              <>
                <div className="sidebar-section-label">Modul &amp; Sub-bab</div>
                <div className="sidebar-nav-group">
                  {COURSE_CHAPTERS.map((chapter) => {
                    const pageId = `modul-${chapter.number}`;
                    const isModActive = currentPage === pageId;
                    const expanded = isModuleExpanded(pageId);
                    const isUnlocked = isPageUnlocked(pageId, isTeacher);

                    return (
                      <div key={chapter.id} className={`sidebar-module-block${isModActive ? ' is-active' : ''}${!isUnlocked ? ' is-locked' : ''}`}>
                        {/* Heading 1: Modul 1 dst */}
                        <div className="sidebar-module-row">
                          <button
                            type="button"
                            className={`sidebar-nav-btn sidebar-nav-h1 ${isModActive ? 'active' : ''}${!isUnlocked ? ' is-locked' : ''}`}
                            onClick={() => handleNav(pageId)}
                            title={!isUnlocked ? `Selesaikan Modul ${chapter.number - 1} & kuisnya untuk membuka` : `Buka Modul ${chapter.number}`}
                          >
                            <span className="sidebar-nav-icon" aria-hidden="true">{isUnlocked ? (MODULE_ICONS[chapter.number] || '📘') : '🔒'}</span>
                            <span className="sidebar-nav-label">Modul {chapter.number}</span>
                            {!isUnlocked && <span className="sidebar-lock-badge" aria-label="Terkunci">Terkunci</span>}
                          </button>

                          {isUnlocked && (
                            <button
                              type="button"
                              className={`sidebar-expand-btn${expanded ? ' expanded' : ''}`}
                              onClick={() => toggleModuleExpand(pageId)}
                              aria-label={`${expanded ? 'Tutup' : 'Buka'} daftar sub-bab Modul ${chapter.number}`}
                              aria-expanded={expanded}
                              title={`${expanded ? 'Sembunyikan' : 'Lihat'} sub-bab Modul ${chapter.number}`}
                            >
                              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <polyline points="9 18 15 12 9 6" />
                              </svg>
                            </button>
                          )}
                        </div>

                        {/* Heading 2: Daftar Sub-bab di bawah Modul */}
                        {isUnlocked && expanded && (
                          <div className="sidebar-subnav-list" role="group" aria-label={`Sub-bab Modul ${chapter.number}`}>
                            {chapter.subchapters.map((sub) => {
                              const isSubActive = isModActive && activeSubchapter === sub.id;
                              const isDone = isSubchapterComplete(sub.id);

                              return (
                                <button
                                  key={sub.id}
                                  type="button"
                                  className={`sidebar-nav-h2${isSubActive ? ' active' : ''}`}
                                  onClick={() => handleNav(pageId, sub.id)}
                                  title={`${sub.id} ${sub.title}`}
                                >
                                  <span className="sidebar-sub-num">{sub.id}</span>
                                  <span className="sidebar-sub-title">{sub.title}</span>
                                  {isDone && <span className="sidebar-sub-check" aria-label="Selesai">✓</span>}
                                </button>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                <div className="sidebar-section-label">Evaluasi</div>
                <div className="sidebar-nav-group">
                  {(() => {
                    const isQuizUnlocked = isPageUnlocked('kuis', isTeacher);
                    return (
                      <button
                        type="button"
                        className={`sidebar-nav-btn sidebar-nav-btn--quiz ${currentPage === 'kuis' ? 'active' : ''}${!isQuizUnlocked ? ' is-locked' : ''}`}
                        onClick={() => handleNav('kuis')}
                        title={!isQuizUnlocked ? 'Selesaikan Modul 1–4 & semua kuisnya untuk membuka Evaluasi' : 'Buka Evaluasi (20 Soal)'}
                      >
                        <span className="sidebar-nav-icon" aria-hidden="true">{isQuizUnlocked ? '📝' : '🔒'}</span>
                        <span className="sidebar-nav-label">Evaluasi (20 Soal)</span>
                        {!isQuizUnlocked && <span className="sidebar-lock-badge" aria-label="Terkunci">Terkunci</span>}
                      </button>
                    );
                  })()}
                </div>
              </>
            )}

            {isTeacher && (
              <>
                <div className="sidebar-section-label">Pendidik</div>
                <div className="sidebar-nav-group">
                  <button
                    type="button"
                    className={`sidebar-nav-btn sidebar-nav-btn--teacher ${currentPage === 'guru' ? 'active' : ''}`}
                    onClick={() => handleNav('guru')}
                  >
                    <span className="sidebar-nav-icon" aria-hidden="true">👩‍🏫</span>
                    <span className="sidebar-nav-label">Panel Guru</span>
                  </button>
                </div>
              </>
            )}
          </nav>
        )}

        {/* Bagian Bawah Sidebar: Profil Pengguna & Keluar / Login */}
        <div className="sidebar-footer">
          {isLoggedIn ? (
            <div className="sidebar-user-card">
              <div className="sidebar-user-main">
                <span className="user-avatar" aria-hidden="true">{currentUser.avatar}</span>
                <div className="user-text-info">
                  <span className="user-display-name" title={currentUser.name}>{currentUser.name}</span>
                  <span className="user-role-tag">
                    {currentUser.role === 'guru' ? 'Guru Kimia' : currentUser.className}
                  </span>
                </div>
              </div>
              <button
                type="button"
                className="btn-header-logout"
                title="Keluar / Ganti Akun"
                onClick={logout}
              >
                Keluar
              </button>
            </div>
          ) : (
            <button
              type="button"
              className="btn-sidebar-login"
              onClick={() => handleNav('login')}
            >
              🔑 Masuk / Login
            </button>
          )}
        </div>

        {/* Handle Geser Lebar Sidebar (Desktop) */}
        {!isCollapsed && (
          <div
            role="separator"
            aria-orientation="vertical"
            aria-label="Geser untuk mengubah lebar sidebar (klik dua kali untuk reset)"
            aria-valuemin={MIN_SIDEBAR_WIDTH}
            aria-valuemax={MAX_SIDEBAR_WIDTH}
            aria-valuenow={sidebarWidth}
            tabIndex={0}
            title="Geser kiri/kanan untuk ubah lebar (klik ganda = reset)"
            className={`sidebar-resizer${isResizing ? ' active' : ''}`}
            onPointerDown={handleResizeStart}
            onDoubleClick={handleResizeReset}
            onKeyDown={handleResizeKeyDown}
          >
            <span className="sidebar-resizer-grip" aria-hidden="true" />
          </div>
        )}
      </aside>
    </>
  );
}
