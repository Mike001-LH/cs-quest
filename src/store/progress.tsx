import React, { createContext, useContext, useEffect, useState } from 'react';
import type { ProgressState } from '../types';

const STORAGE_KEY = 'cs_quest_progress_v1';

const DEFAULT_PROGRESS: ProgressState = {
  completedLectures: [],
  completedPractices: [],
  completedLabs: [],
  completedHomeworks: [],
  examScores: {},
  completedGameLabs: {},
  bookmarkedMaterials: [],
  solvedLeetCode: [],
  starredLeetCode: [],
};

interface ProgressContextValue {
  progress: ProgressState;
  markLectureDone: (unitId: string) => void;
  markPracticeDone: (unitId: string) => void;
  markLabDone: (unitId: string) => void;
  markHomeworkDone: (unitId: string) => void;
  recordExamScore: (unitId: string, score: number, total: number) => void;
  recordGameLabDone: (labId: string, stars?: number) => void;
  toggleBookmark: (materialPath: string) => void;
  toggleLeetCodeSolved: (problemNum: number) => void;
  toggleLeetCodeStarred: (problemNum: number) => void;
  resetProgress: () => void;
  computeGpa: () => { gpa: number; letter: string; examsTaken: number };
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

function addUnique(list: string[], item: string): string[] {
  return list.includes(item) ? list : [...list, item];
}

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const [progress, setProgress] = useState<ProgressState>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return {
          completedLectures: Array.isArray(parsed.completedLectures) ? parsed.completedLectures : [],
          completedPractices: Array.isArray(parsed.completedPractices) ? parsed.completedPractices : [],
          completedLabs: Array.isArray(parsed.completedLabs) ? parsed.completedLabs : [],
          completedHomeworks: Array.isArray(parsed.completedHomeworks) ? parsed.completedHomeworks : [],
          examScores: parsed.examScores && typeof parsed.examScores === 'object' ? parsed.examScores : {},
          completedGameLabs:
            parsed.completedGameLabs && typeof parsed.completedGameLabs === 'object'
              ? parsed.completedGameLabs
              : {},
          bookmarkedMaterials: Array.isArray(parsed.bookmarkedMaterials) ? parsed.bookmarkedMaterials : [],
          solvedLeetCode: Array.isArray(parsed.solvedLeetCode) ? parsed.solvedLeetCode : [],
          starredLeetCode: Array.isArray(parsed.starredLeetCode) ? parsed.starredLeetCode : [],
        };
      }
    } catch {
      // ignore storage errors
    }
    return DEFAULT_PROGRESS;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // ignore
    }
  }, [progress]);

  const value: ProgressContextValue = {
    progress,
    markLectureDone: (unitId) =>
      setProgress((p) => ({ ...p, completedLectures: addUnique(p.completedLectures, unitId) })),
    markPracticeDone: (unitId) =>
      setProgress((p) => ({ ...p, completedPractices: addUnique(p.completedPractices, unitId) })),
    markLabDone: (unitId) =>
      setProgress((p) => ({ ...p, completedLabs: addUnique(p.completedLabs, unitId) })),
    markHomeworkDone: (unitId) =>
      setProgress((p) => ({ ...p, completedHomeworks: addUnique(p.completedHomeworks, unitId) })),
    recordExamScore: (unitId, score, total) =>
      setProgress((p) => {
        const pct = total > 0 ? Math.round((score / total) * 100) : 0;
        const prev = p.examScores[unitId];
        const isBest = pct >= (prev?.bestPct ?? -1);
        return {
          ...p,
          examScores: {
            ...p.examScores,
            [unitId]: {
              score: isBest ? score : prev.score,
              total: isBest ? total : prev.total,
              bestPct: isBest ? pct : prev.bestPct,
            },
          },
        };
      }),
    recordGameLabDone: (labId, stars = 3) =>
      setProgress((p) => {
        const prev = p.completedGameLabs[labId]?.stars ?? 0;
        return {
          ...p,
          completedGameLabs: {
            ...p.completedGameLabs,
            [labId]: {
              stars: Math.max(prev, stars),
              completedAt: new Date().toISOString(),
            },
          },
        };
      }),
    toggleBookmark: (materialPath) =>
      setProgress((p) => ({
        ...p,
        bookmarkedMaterials: p.bookmarkedMaterials.includes(materialPath)
          ? p.bookmarkedMaterials.filter((x) => x !== materialPath)
          : [...p.bookmarkedMaterials, materialPath],
      })),
    toggleLeetCodeSolved: (problemNum) =>
      setProgress((p) => ({
        ...p,
        solvedLeetCode: p.solvedLeetCode.includes(problemNum)
          ? p.solvedLeetCode.filter((x) => x !== problemNum)
          : [...p.solvedLeetCode, problemNum],
      })),
    toggleLeetCodeStarred: (problemNum) =>
      setProgress((p) => ({
        ...p,
        starredLeetCode: p.starredLeetCode.includes(problemNum)
          ? p.starredLeetCode.filter((x) => x !== problemNum)
          : [...p.starredLeetCode, problemNum],
      })),
    resetProgress: () => setProgress(DEFAULT_PROGRESS),
    computeGpa: () => {
      const entries = Object.values(progress.examScores);
      if (entries.length === 0) return { gpa: 0, letter: 'N/A', examsTaken: 0 };
      const avg = entries.reduce((acc, e) => acc + e.bestPct, 0) / entries.length;
      let gpa = 0;
      let letter = 'F';
      if (avg >= 93) { gpa = 4.0; letter = 'A'; }
      else if (avg >= 90) { gpa = 3.7; letter = 'A-'; }
      else if (avg >= 87) { gpa = 3.3; letter = 'B+'; }
      else if (avg >= 83) { gpa = 3.0; letter = 'B'; }
      else if (avg >= 80) { gpa = 2.7; letter = 'B-'; }
      else if (avg >= 75) { gpa = 2.3; letter = 'C+'; }
      else if (avg >= 70) { gpa = 2.0; letter = 'C'; }
      else if (avg >= 60) { gpa = 1.0; letter = 'D'; }
      return { gpa, letter, examsTaken: entries.length };
    },
  };

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgress must be used inside ProgressProvider');
  return ctx;
}
