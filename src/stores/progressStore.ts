import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface ProgressState {
  xp: number;
  streak: number;
  lastActiveDate: string | null;
  completedLessons: string[];
  currentLessonIndex: number;
  addXp: (amount: number) => void;
  completeLesson: (lessonId: string) => void;
  updateStreak: () => void;
  reset: () => void;
}

function getToday(): string {
  return new Date().toISOString().split('T')[0];
}

export const useProgressStore = create<ProgressState>()(
  persist(
    (set, get) => ({
      xp: 0,
      streak: 0,
      lastActiveDate: null,
      completedLessons: [],
      currentLessonIndex: 0,

      addXp: (amount) => set((state) => ({ xp: state.xp + amount })),

      completeLesson: (lessonId) => {
        const state = get();
        if (!state.completedLessons.includes(lessonId)) {
          set({
            completedLessons: [...state.completedLessons, lessonId],
            currentLessonIndex: state.currentLessonIndex + 1,
          });
        }
      },

      updateStreak: () => {
        const today = getToday();
        const { lastActiveDate, streak } = get();

        if (lastActiveDate === today) return;

        if (lastActiveDate) {
          const lastDate = new Date(lastActiveDate);
          const todayDate = new Date(today);
          const diffDays = Math.floor(
            (todayDate.getTime() - lastDate.getTime()) / (1000 * 60 * 60 * 24)
          );

          if (diffDays === 1) {
            set({ streak: streak + 1, lastActiveDate: today });
          } else if (diffDays > 1) {
            set({ streak: 1, lastActiveDate: today });
          }
        } else {
          set({ streak: 1, lastActiveDate: today });
        }
      },

      reset: () => set({
        xp: 0,
        streak: 0,
        lastActiveDate: null,
        completedLessons: [],
        currentLessonIndex: 0,
      }),
    }),
    {
      name: 'tungs-progress',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
