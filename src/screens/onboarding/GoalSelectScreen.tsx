import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { OnboardingScreenProps } from '../../navigation/types';
import Button from '../../components/Button';
import OptionCard from '../../components/OptionCard';
import { useOnboardingStore } from '../../stores/onboardingStore';
import { GOALS } from '../../constants/languages';
import { Colors, FontSize, Spacing } from '../../constants/theme';

export default function GoalSelectScreen({ navigation }: OnboardingScreenProps<'GoalSelect'>) {
  const { goal, setGoal } = useOnboardingStore();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>What's your goal?</Text>
        <Text style={styles.subtitle}>This helps us personalize your experience</Text>
        <View style={styles.options}>
          {GOALS.map((g) => (
            <OptionCard
              key={g.id}
              label={g.label}
              icon={g.icon}
              selected={goal === g.id}
              onPress={() => setGoal(g.id)}
            />
          ))}
        </View>
      </View>
      <View style={styles.footer}>
        <Button
          title="Continue"
          onPress={() => navigation.navigate('DailyGoal')}
          disabled={!goal}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    flex: 1,
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.xxl,
  },
  title: {
    fontSize: FontSize.xxl,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: Spacing.xs,
  },
  subtitle: {
    fontSize: FontSize.md,
    color: Colors.textSecondary,
    marginBottom: Spacing.xl,
  },
  options: {
    marginTop: Spacing.sm,
  },
  footer: {
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing.xl,
  },
});
