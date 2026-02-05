import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Button from '../../components/Button';
import { useOnboardingStore } from '../../stores/onboardingStore';
import { LANGUAGES } from '../../constants/languages';
import { Colors, FontSize, Spacing } from '../../constants/theme';

export default function OnboardingCompleteScreen() {
  const { name, language, completeOnboarding } = useOnboardingStore();
  const lang = LANGUAGES.find((l) => l.code === language);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.emoji}>🎉</Text>
        <Text style={styles.title}>You're all set, {name}!</Text>
        <Text style={styles.subtitle}>
          Get ready to learn {lang?.name || 'a new language'} through Scripture.
        </Text>
        <Text style={styles.description}>
          Your personalized learning journey starts now. Each lesson uses Bible verses to teach you
          vocabulary, grammar, and conversation skills.
        </Text>
      </View>
      <View style={styles.footer}>
        <Button title="Start Learning" onPress={completeOnboarding} />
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
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Spacing.xl,
  },
  emoji: {
    fontSize: 64,
    marginBottom: Spacing.lg,
  },
  title: {
    fontSize: FontSize.xxl,
    fontWeight: 'bold',
    color: Colors.text,
    textAlign: 'center',
    marginBottom: Spacing.sm,
  },
  subtitle: {
    fontSize: FontSize.lg,
    color: Colors.primary,
    textAlign: 'center',
    marginBottom: Spacing.lg,
    fontWeight: '600',
  },
  description: {
    fontSize: FontSize.md,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 24,
  },
  footer: {
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing.xl,
  },
});
