import React, { useCallback } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../../navigation/types';
import ProgressBar from '../../components/ProgressBar';
import { useOnboardingStore } from '../../stores/onboardingStore';
import { useProgressStore } from '../../stores/progressStore';
import { getLessonsForLanguage } from '../../constants/lessons';
import { LANGUAGES } from '../../constants/languages';
import { Colors, FontSize, Spacing, BorderRadius } from '../../constants/theme';

type NavProp = NativeStackNavigationProp<RootStackParamList>;

export default function HomeScreen() {
  const navigation = useNavigation<NavProp>();
  const { name, language } = useOnboardingStore();
  const { xp, streak, completedLessons, currentLessonIndex, updateStreak } = useProgressStore();

  const lessons = getLessonsForLanguage(language);
  const currentLesson = lessons[currentLessonIndex];
  const progress = lessons.length > 0 ? completedLessons.length / lessons.length : 0;
  const lang = LANGUAGES.find((l) => l.code === language);

  useFocusEffect(
    useCallback(() => {
      updateStreak();
    }, [updateStreak])
  );

  const startLesson = () => {
    if (currentLesson) {
      navigation.navigate('Lesson');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Hello, {name}!</Text>
          <Text style={styles.langLabel}>
            Learning {lang?.flag} {lang?.name}
          </Text>
        </View>
        <View style={styles.streakBadge}>
          <Text style={styles.streakIcon}>🔥</Text>
          <Text style={styles.streakCount}>{streak}</Text>
        </View>
      </View>

      <View style={styles.statsRow}>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>{xp}</Text>
          <Text style={styles.statLabel}>Total XP</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>{completedLessons.length}</Text>
          <Text style={styles.statLabel}>Lessons</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>{streak}</Text>
          <Text style={styles.statLabel}>Day Streak</Text>
        </View>
      </View>

      <View style={styles.progressSection}>
        <Text style={styles.sectionTitle}>Your Progress</Text>
        <ProgressBar progress={progress} color={Colors.success} height={10} />
        <Text style={styles.progressText}>
          {completedLessons.length} of {lessons.length} lessons complete
        </Text>
      </View>

      {currentLesson ? (
        <TouchableOpacity style={styles.lessonCard} onPress={startLesson} activeOpacity={0.8}>
          <View style={styles.lessonBadge}>
            <Text style={styles.lessonBadgeText}>NEXT LESSON</Text>
          </View>
          <Text style={styles.lessonTitle}>{currentLesson.title}</Text>
          <Text style={styles.lessonSubtitle}>{currentLesson.subtitle}</Text>
          <Text style={styles.lessonVerse}>{currentLesson.verseRef}</Text>
          <View style={styles.startButton}>
            <Text style={styles.startButtonText}>Start Lesson</Text>
          </View>
        </TouchableOpacity>
      ) : (
        <View style={styles.completeCard}>
          <Text style={styles.completeEmoji}>🎉</Text>
          <Text style={styles.completeText}>
            You've completed all available lessons! More coming soon.
          </Text>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    paddingHorizontal: Spacing.xl,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: Spacing.md,
    marginBottom: Spacing.lg,
  },
  greeting: {
    fontSize: FontSize.xl,
    fontWeight: 'bold',
    color: Colors.text,
  },
  langLabel: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  streakBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF3E0',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
  },
  streakIcon: {
    fontSize: 18,
    marginRight: 4,
  },
  streakCount: {
    fontSize: FontSize.lg,
    fontWeight: 'bold',
    color: Colors.streak,
  },
  statsRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginBottom: Spacing.lg,
  },
  statCard: {
    flex: 1,
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    alignItems: 'center',
  },
  statValue: {
    fontSize: FontSize.xl,
    fontWeight: 'bold',
    color: Colors.primary,
  },
  statLabel: {
    fontSize: FontSize.xs,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  progressSection: {
    marginBottom: Spacing.lg,
  },
  sectionTitle: {
    fontSize: FontSize.lg,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: Spacing.sm,
  },
  progressText: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
    marginTop: Spacing.xs,
  },
  lessonCard: {
    backgroundColor: Colors.primary,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    marginBottom: Spacing.md,
  },
  lessonBadge: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.sm,
    alignSelf: 'flex-start',
    marginBottom: Spacing.sm,
  },
  lessonBadgeText: {
    color: Colors.textOnPrimary,
    fontSize: FontSize.xs,
    fontWeight: '700',
    letterSpacing: 1,
  },
  lessonTitle: {
    fontSize: FontSize.xl,
    fontWeight: 'bold',
    color: Colors.textOnPrimary,
    marginBottom: 4,
  },
  lessonSubtitle: {
    fontSize: FontSize.sm,
    color: Colors.textOnPrimary,
    opacity: 0.8,
  },
  lessonVerse: {
    fontSize: FontSize.sm,
    color: Colors.textOnPrimary,
    opacity: 0.7,
    marginTop: Spacing.xs,
    marginBottom: Spacing.md,
  },
  startButton: {
    backgroundColor: Colors.textOnPrimary,
    borderRadius: BorderRadius.sm,
    paddingVertical: Spacing.sm,
    alignItems: 'center',
  },
  startButtonText: {
    color: Colors.primary,
    fontWeight: '700',
    fontSize: FontSize.md,
  },
  completeCard: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    padding: Spacing.xl,
    alignItems: 'center',
  },
  completeEmoji: {
    fontSize: 48,
    marginBottom: Spacing.md,
  },
  completeText: {
    fontSize: FontSize.md,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
});
