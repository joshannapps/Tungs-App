import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import type { OnboardingStackParamList } from './types';
import WelcomeScreen from '../screens/onboarding/WelcomeScreen';
import ValuePropsScreen from '../screens/onboarding/ValuePropsScreen';
import LanguageSelectScreen from '../screens/onboarding/LanguageSelectScreen';
import GoalSelectScreen from '../screens/onboarding/GoalSelectScreen';
import DailyGoalScreen from '../screens/onboarding/DailyGoalScreen';
import ProficiencyScreen from '../screens/onboarding/ProficiencyScreen';
import NameInputScreen from '../screens/onboarding/NameInputScreen';
import OnboardingCompleteScreen from '../screens/onboarding/OnboardingCompleteScreen';

const Stack = createNativeStackNavigator<OnboardingStackParamList>();

export default function OnboardingStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false, animation: 'slide_from_right' }}>
      <Stack.Screen name="Welcome" component={WelcomeScreen} />
      <Stack.Screen name="ValueProps" component={ValuePropsScreen} />
      <Stack.Screen name="LanguageSelect" component={LanguageSelectScreen} />
      <Stack.Screen name="GoalSelect" component={GoalSelectScreen} />
      <Stack.Screen name="DailyGoal" component={DailyGoalScreen} />
      <Stack.Screen name="Proficiency" component={ProficiencyScreen} />
      <Stack.Screen name="NameInput" component={NameInputScreen} />
      <Stack.Screen name="OnboardingComplete" component={OnboardingCompleteScreen} />
    </Stack.Navigator>
  );
}
