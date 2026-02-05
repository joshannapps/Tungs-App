import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { OnboardingScreenProps } from '../../navigation/types';
import Button from '../../components/Button';
import OptionCard from '../../components/OptionCard';
import { useOnboardingStore } from '../../stores/onboardingStore';
import { DAILY_GOALS } from '../../constants/languages';
import { Colors, FontSize, Spacing } from '../../constants/theme';

export default function DailyGoalScreen({ navigation }: OnboardingScreenProps<'DailyGoal'>) {
  const { dailyGoal, setDailyGoal } = useOnboardingStore();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Set a daily goal</Text>
        <Text style={styles.subtitle}>Consistency is key to learning</Text>
        <View style={styles.options}>
          {DAILY_GOALS.map((g) => (
            <OptionCard
              key={g.id}
              label={g.label}
              description={g.description}
              selected={dailyGoal === g.id}
              onPress={() => setDailyGoal(g.id)}
            />
          ))}
        </View>
      </View>
      <View style={styles.footer}>
        <Button
          title="Continue"
          onPress={() => navigation.navigate('Proficiency')}
          disabled={!dailyGoal}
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
