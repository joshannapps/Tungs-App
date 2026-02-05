import type { NativeStackScreenProps } from '@react-navigation/native-stack';

export type OnboardingStackParamList = {
  Welcome: undefined;
  ValueProps: undefined;
  LanguageSelect: undefined;
  GoalSelect: undefined;
  DailyGoal: undefined;
  Proficiency: undefined;
  NameInput: undefined;
  OnboardingComplete: undefined;
};

export type AuthStackParamList = {
  SignIn: undefined;
  SignUp: undefined;
};

export type LessonStackParamList = {
  VerseIntro: { lessonId: string };
  Vocabulary: { lessonId: string };
  Practice: { lessonId: string };
  Quiz: { lessonId: string };
  LessonComplete: { lessonId: string; xpEarned: number; score: number };
};

export type MainTabParamList = {
  Home: undefined;
  Lessons: undefined;
  Profile: undefined;
};

export type RootStackParamList = {
  Onboarding: undefined;
  Auth: undefined;
  Main: undefined;
  Lesson: undefined;
};

export type OnboardingScreenProps<T extends keyof OnboardingStackParamList> =
  NativeStackScreenProps<OnboardingStackParamList, T>;

export type AuthScreenProps<T extends keyof AuthStackParamList> =
  NativeStackScreenProps<AuthStackParamList, T>;

export type LessonScreenProps<T extends keyof LessonStackParamList> =
  NativeStackScreenProps<LessonStackParamList, T>;
