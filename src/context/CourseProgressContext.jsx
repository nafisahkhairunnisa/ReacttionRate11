import { useState, useEffect } from 'react';
import { CourseProgressContext } from './courseContext';
import { getStorageItem, setStorageItem, STORAGE_KEYS } from '../utils/storage';
import { COURSE_CHAPTERS } from '../data/courseChapters';

const defaultProgress = {
  currentChapterId: 'bab1',
  completedChapters: [],
  milestoneProgress: {},
  completedQuizzes: {}
};

/**
 * Validasi bahwa data dari storage memiliki bentuk yang benar.
 * Pulihkan ke defaultProgress jika tidak valid (fix S2-05-03: JSON null crash).
 */
function validateProgress(data) {
  if (
    data === null ||
    typeof data !== 'object' ||
    Array.isArray(data) ||
    typeof data.milestoneProgress !== 'object' ||
    data.milestoneProgress === null
  ) {
    return defaultProgress;
  }
  return {
    ...defaultProgress,
    ...data,
    completedQuizzes:
      data.completedQuizzes && typeof data.completedQuizzes === 'object' && !Array.isArray(data.completedQuizzes)
        ? data.completedQuizzes
        : {}
  };
}

function hasPassedQuizInStorage(moduleId) {
  const saved = getStorageItem(`kinetilab_mod_quiz_${moduleId}`, null);
  return typeof saved?.bestScore === 'number' && saved.bestScore >= 60;
}

export function CourseProgressProvider({ children }) {
  const [progress, setProgress] = useState(() => {
    const raw = getStorageItem(STORAGE_KEYS.PROGRESS, defaultProgress);
    return validateProgress(raw);
  });

  useEffect(() => {
    setStorageItem(STORAGE_KEYS.PROGRESS, progress);
  }, [progress]);

  const selectChapter = (chapterId) => {
    setProgress((prev) => ({
      ...prev,
      currentChapterId: chapterId
    }));
  };

  const toggleSubchapter = (subchapterId) => {
    setProgress((prev) => {
      const nextMilestones = {
        ...prev.milestoneProgress,
        [subchapterId]: !prev.milestoneProgress[subchapterId]
      };
      return {
        ...prev,
        milestoneProgress: nextMilestones
      };
    });
  };

  const markModuleQuizComplete = (moduleId) => {
    setProgress((prev) => ({
      ...prev,
      completedQuizzes: {
        ...(prev.completedQuizzes || {}),
        [moduleId]: true
      }
    }));
  };

  const isSubchapterComplete = (id) => !!progress.milestoneProgress?.[id];

  const isModuleQuizComplete = (chapterNumber) => {
    const moduleId = `modul-${chapterNumber}`;
    return Boolean(progress.completedQuizzes?.[moduleId]) || hasPassedQuizInStorage(moduleId);
  };

  const isChapterComplete = (chapterNumber) => {
    const chapter = COURSE_CHAPTERS.find((c) => c.number === chapterNumber);
    if (!chapter) return false;
    const allSubsDone = chapter.subchapters.every((sub) => isSubchapterComplete(sub.id));
    return allSubsDone && isModuleQuizComplete(chapterNumber);
  };

  const isPageUnlocked = (pageId, isTeacher = false) => {
    if (isTeacher) return true;
    if (pageId === 'modul-2') return isChapterComplete(1);
    if (pageId === 'modul-3') return isChapterComplete(1) && isChapterComplete(2);
    if (pageId === 'modul-4') return isChapterComplete(1) && isChapterComplete(2) && isChapterComplete(3);
    if (pageId === 'kuis') {
      return isChapterComplete(1) && isChapterComplete(2) && isChapterComplete(3) && isChapterComplete(4);
    }
    return true;
  };

  const getMissingPrerequisites = (pageId) => {
    const requiredUpTo =
      pageId === 'modul-2' ? 1 :
      pageId === 'modul-3' ? 2 :
      pageId === 'modul-4' ? 3 :
      pageId === 'kuis' ? 4 : 0;

    const missing = [];
    for (let num = 1; num <= requiredUpTo; num++) {
      const chapter = COURSE_CHAPTERS.find((c) => c.number === num);
      if (!chapter) continue;
      const incompleteSubs = chapter.subchapters.filter((s) => !isSubchapterComplete(s.id));
      const quizDone = isModuleQuizComplete(num);
      if (incompleteSubs.length > 0 || !quizDone) {
        missing.push({
          chapterNumber: num,
          pageId: `modul-${num}`,
          title: chapter.shortTitle || chapter.title,
          incompleteSubs,
          quizDone
        });
      }
    }
    return missing;
  };

  // Calculate overall progress percentage
  const totalSubchapters = COURSE_CHAPTERS.reduce(
    (acc, chap) => acc + chap.subchapters.length,
    0
  );
  const completedSubchaptersCount = Object.values(progress.milestoneProgress || {}).filter(Boolean).length;
  const progressPercent = totalSubchapters > 0
    ? Math.round((completedSubchaptersCount / totalSubchapters) * 100)
    : 0;

  return (
    <CourseProgressContext.Provider
      value={{
        progress,
        currentChapterId: progress.currentChapterId,
        selectChapter,
        toggleSubchapter,
        markModuleQuizComplete,
        isSubchapterComplete,
        isModuleQuizComplete,
        isChapterComplete,
        isPageUnlocked,
        getMissingPrerequisites,
        progressPercent,
        completedSubchaptersCount,
        totalSubchapters
      }}
    >
      {children}
    </CourseProgressContext.Provider>
  );
}
