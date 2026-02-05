import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { OnboardingScreenProps } from '../../navigation/types';
import Button from '../../components/Button';
import OptionCard from '../../components/OptionCard';
import { useOnboardingStore } from '../../stores/onboardingStore';
import { PROFICIENCY_LEVELS } from '../../constants/languages';
import { Colors, FontSize, Spacing } from '../../constants/theme';

export default function ProficiencyScreen({ navigation }: OnboardingScreenProps<'Proficiency'>) {
  const { proficiency, setProficiency } = useOnboardingStore();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>What's your level?</Text>
        <Text style={styles.subtitle}>We'll start you at the right place</Text>
        <View style={styles.options}>
          {PROFICIENCY_LEVELS.map((level) => (
            <OptionCard
              key={level.id}
              label={level.label}
              description={level.description}
              selected={proficiency === level.id}
              onPress={() => setProficiency(level.id)}
            />
          ))}
        </View>
      </View>
      <View style={styles.footer}>
        <Button
          title="Continue"
          onPress={() => navigation.navigate('NameInput')}
          disabled={!proficiency}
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
