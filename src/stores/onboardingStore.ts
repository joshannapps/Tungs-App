import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface OnboardingState {
  completed: boolean;
  language: string;
  goal: string;
  dailyGoal: string;
  proficiency: string;
  name: string;
  setLanguage: (language: string) => void;
  setGoal: (goal: string) => void;
  setDailyGoal: (dailyGoal: string) => void;
  setProficiency: (proficiency: string) => void;
  setName: (name: string) => void;
  completeOnboarding: () => void;
  reset: () => void;
}

export const useOnboardingStore = create<OnboardingState>()(
  persist(
    (set) => ({
      completed: false,
      language: '',
      goal: '',
      dailyGoal: '',
      proficiency: '',
      name: '',
      setLanguage: (language) => set({ language }),
      setGoal: (goal) => set({ goal }),
      setDailyGoal: (dailyGoal) => set({ dailyGoal }),
      setProficiency: (proficiency) => set({ proficiency }),
      setName: (name) => set({ name }),
      completeOnboarding: () => set({ completed: true }),
      reset: () => set({
        completed: false,
        language: '',
        goal: '',
        dailyGoal: '',
        proficiency: '',
        name: '',
      }),
    }),
    {
      name: 'tungs-onboarding',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
