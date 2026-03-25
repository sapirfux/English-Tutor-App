import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { ChildProfile, WorldProgress, QuizQuestion, Theme } from '../types';

interface SessionState {
  profile: ChildProfile | null;
  theme: Theme;
  setProfile: (profile: ChildProfile) => void;
  setTheme: (theme: Theme) => void;
}

interface ProgressState {
  worldProgress: Record<number, WorldProgress>;
  totalStars: number;
  setWorldProgress: (worldId: number, progress: WorldProgress) => void;
  addStars: (stars: number) => void;
}

interface QuizState {
  questions: QuizQuestion[];
  currentIndex: number;
  score: number;
  isActive: boolean;
  startQuiz: (questions: QuizQuestion[]) => void;
  nextQuestion: () => void;
  addScore: () => void;
  endQuiz: () => void;
}

export const useSessionStore = create<SessionState>()(
  persist(
    (set) => ({
      profile: null,
      theme: 'treasure',
      setProfile: (profile) => set({ profile }),
      setTheme: (theme) => set({ theme }),
    }),
    { name: 'session-storage' }
  )
);

export const useProgressStore = create<ProgressState>()(
  persist(
    (set) => ({
      worldProgress: {
        1: { worldId: 1, stars: 0, completedQuizzes: 0, unlocked: true },
        2: { worldId: 2, stars: 0, completedQuizzes: 0, unlocked: false },
        3: { worldId: 3, stars: 0, completedQuizzes: 0, unlocked: false },
      },
      totalStars: 0,
      setWorldProgress: (worldId, progress) =>
        set((state) => ({
          worldProgress: { ...state.worldProgress, [worldId]: progress },
        })),
      addStars: (stars) =>
        set((state) => ({ totalStars: state.totalStars + stars })),
    }),
    { name: 'progress-storage' }
  )
);

export const useQuizStore = create<QuizState>()((set) => ({
  questions: [],
  currentIndex: 0,
  score: 0,
  isActive: false,
  startQuiz: (questions) =>
    set({ questions, currentIndex: 0, score: 0, isActive: true }),
  nextQuestion: () =>
    set((state) => ({ currentIndex: state.currentIndex + 1 })),
  addScore: () => set((state) => ({ score: state.score + 1 })),
  endQuiz: () => set({ isActive: false }),
}));
