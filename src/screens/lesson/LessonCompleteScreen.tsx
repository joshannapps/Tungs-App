import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, CommonActions } from '@react-navigation/native';
import type { LessonScreenProps } from '../../navigation/types';
import Button from '../../components/Button';
import { useProgressStore } from '../../stores/progressStore';
import { Colors, FontSize, Spacing, BorderRadius } from '../../constants/theme';

export default function LessonCompleteScreen({ route }: LessonScreenProps<'LessonComplete'>) {
  const navigation = useNavigation();
  const { lessonId, xpEarned, score } = route.params;
  const { addXp, completeLesson, updateStreak } = useProgressStore();

  useEffect(() => {
    addXp(xpEarned);
    completeLesson(lessonId);
    updateStreak();
  }, [addXp, completeLesson, updateStreak, xpEarned, lessonId]);

  const handleContinue = () => {
    navigation.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{ name: 'Main' }],
      })
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.emoji}>{score >= 75 ? '🎉' : '💪'}</Text>
        <Text style={styles.title}>Lesson Complete!</Text>

        <View style={styles.scoreCard}>
          <Text style={styles.scoreLabel}>Score</Text>
          <Text style={[styles.scoreValue, score >= 75 ? styles.scoreGood : styles.scoreFair]}>
            {score}%
          </Text>
        </View>

        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Text style={styles.statIcon}>⭐</Text>
            <Text style={styles.statValue}>+{xpEarned}</Text>
            <Text style={styles.statLabel}>XP Earned</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statIcon}>📖</Text>
            <Text style={styles.statValue}>{score}%</Text>
            <Text style={styles.statLabel}>Accuracy</Text>
          </View>
        </View>

        {score >= 75 ? (
          <Text style={styles.message}>
            Great job! You're making excellent progress in your language journey.
          </Text>
        ) : (
          <Text style={styles.message}>
            Keep practicing! Review the vocabulary and try again to improve your score.
          </Text>
        )}
      </View>
      <View style={styles.footer}>
        <Button title="Continue" onPress={handleContinue} />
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
    marginBottom: Spacing.xl,
  },
  scoreCard: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    alignItems: 'center',
    marginBottom: Spacing.lg,
    width: '60%',
  },
  scoreLabel: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
    marginBottom: Spacing.xs,
  },
  scoreValue: {
    fontSize: 48,
    fontWeight: 'bold',
  },
  scoreGood: {
    color: Colors.success,
  },
  scoreFair: {
    color: Colors.warning,
  },
  statsRow: {
    flexDirection: 'row',
    gap: Spacing.xl,
    marginBottom: Spacing.xl,
  },
  statItem: {
    alignItems: 'center',
  },
  statIcon: {
    fontSize: 24,
    marginBottom: 4,
  },
  statValue: {
    fontSize: FontSize.xl,
    fontWeight: 'bold',
    color: Colors.text,
  },
  statLabel: {
    fontSize: FontSize.xs,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  message: {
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
