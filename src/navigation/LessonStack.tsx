import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import type { LessonStackParamList } from './types';
import VerseIntroScreen from '../screens/lesson/VerseIntroScreen';
import VocabularyScreen from '../screens/lesson/VocabularyScreen';
import PracticeScreen from '../screens/lesson/PracticeScreen';
import QuizScreen from '../screens/lesson/QuizScreen';
import LessonCompleteScreen from '../screens/lesson/LessonCompleteScreen';

const Stack = createNativeStackNavigator<LessonStackParamList>();

export default function LessonStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false, gestureEnabled: false }}>
      <Stack.Screen name="VerseIntro" component={VerseIntroScreen} />
      <Stack.Screen name="Vocabulary" component={VocabularyScreen} />
      <Stack.Screen name="Practice" component={PracticeScreen} />
      <Stack.Screen name="Quiz" component={QuizScreen} />
      <Stack.Screen name="LessonComplete" component={LessonCompleteScreen} />
    </Stack.Navigator>
  );
}
