import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { LessonScreenProps } from '../../navigation/types';
import Button from '../../components/Button';
import { useOnboardingStore } from '../../stores/onboardingStore';
import { useProgressStore } from '../../stores/progressStore';
import { getLessonsForLanguage } from '../../constants/lessons';
import { Colors, FontSize, Spacing, BorderRadius } from '../../constants/theme';

export default function VerseIntroScreen({ navigation }: LessonScreenProps<'VerseIntro'>) {
  const language = useOnboardingStore((s) => s.language);
  const currentLessonIndex = useProgressStore((s) => s.currentLessonIndex);
  const lessons = getLessonsForLanguage(language);
  const lesson = lessons[currentLessonIndex];

  if (!lesson) return null;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{lesson.verseRef}</Text>
        </View>
        <Text style={styles.title}>{lesson.title}</Text>

        <View style={styles.verseCard}>
          <Text style={styles.verseText}>{lesson.verseTranslation}</Text>
          <View style={styles.divider} />
          <Text style={styles.verseTranslated}>{lesson.verseText}</Text>
        </View>

        <Text style={styles.hint}>
          In this lesson, you'll learn key words from this verse and practice using them.
        </Text>
      </View>
      <View style={styles.footer}>
        <Button
          title="Start Learning"
          onPress={() => navigation.navigate('Vocabulary', { lessonId: lesson.id })}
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
    alignItems: 'center',
  },
  badge: {
    backgroundColor: Colors.primaryLight,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
    marginBottom: Spacing.md,
  },
  badgeText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: FontSize.sm,
  },
  title: {
    fontSize: FontSize.xxl,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: Spacing.xl,
    textAlign: 'center',
  },
  verseCard: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    width: '100%',
    marginBottom: Spacing.lg,
  },
  verseText: {
    fontSize: FontSize.lg,
    color: Colors.text,
    lineHeight: 28,
    textAlign: 'center',
    fontStyle: 'italic',
  },
  divider: {
    height: 1,
    backgroundColor: Colors.border,
    marginVertical: Spacing.md,
  },
  verseTranslated: {
    fontSize: FontSize.lg,
    color: Colors.primary,
    lineHeight: 28,
    textAlign: 'center',
    fontWeight: '600',
  },
  hint: {
    fontSize: FontSize.md,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
  },
  footer: {
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing.xl,
  },
});
