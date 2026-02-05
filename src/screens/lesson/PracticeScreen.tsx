import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { LessonScreenProps } from '../../navigation/types';
import Button from '../../components/Button';
import ProgressBar from '../../components/ProgressBar';
import { useOnboardingStore } from '../../stores/onboardingStore';
import { useProgressStore } from '../../stores/progressStore';
import { getLessonsForLanguage } from '../../constants/lessons';
import { Colors, FontSize, Spacing, BorderRadius } from '../../constants/theme';

export default function PracticeScreen({ navigation, route }: LessonScreenProps<'Practice'>) {
  const language = useOnboardingStore((s) => s.language);
  const currentLessonIndex = useProgressStore((s) => s.currentLessonIndex);
  const lessons = getLessonsForLanguage(language);
  const lesson = lessons[currentLessonIndex];

  const [revealedIndex, setRevealedIndex] = useState(-1);

  if (!lesson) return null;

  const dialogue = lesson.dialogue;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Practice Dialogue</Text>
      </View>
      <ProgressBar progress={0.66} style={styles.progressBar} />

      <ScrollView style={styles.scrollView} contentContainerStyle={styles.dialogueContainer}>
        {dialogue.map((line, index) => {
          const isRevealed = index <= revealedIndex;
          const isA = line.speaker === 'A';

          return (
            <View key={index} style={[styles.bubble, isA ? styles.bubbleLeft : styles.bubbleRight]}>
              <Text style={styles.speaker}>Speaker {line.speaker}</Text>
              <Text style={[styles.dialogueText, isA ? styles.textLeft : styles.textRight]}>
                {line.text}
              </Text>
              {isRevealed ? (
                <Text style={styles.translationText}>{line.translation}</Text>
              ) : index === revealedIndex + 1 ? (
                <Button
                  title="Show Translation"
                  onPress={() => setRevealedIndex(index)}
                  variant="ghost"
                  style={styles.revealButton}
                  textStyle={styles.revealButtonText}
                />
              ) : null}
            </View>
          );
        })}
      </ScrollView>

      <View style={styles.footer}>
        {revealedIndex < dialogue.length - 1 ? (
          <Button
            title="Reveal Next"
            onPress={() => setRevealedIndex(revealedIndex + 1)}
          />
        ) : (
          <Button
            title="Continue to Quiz"
            onPress={() => navigation.navigate('Quiz', { lessonId: route.params.lessonId })}
          />
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.md,
  },
  headerTitle: {
    fontSize: FontSize.lg,
    fontWeight: '600',
    color: Colors.text,
  },
  progressBar: {
    marginHorizontal: Spacing.xl,
    marginTop: Spacing.sm,
  },
  scrollView: {
    flex: 1,
  },
  dialogueContainer: {
    padding: Spacing.xl,
    paddingTop: Spacing.lg,
  },
  bubble: {
    maxWidth: '80%',
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    marginBottom: Spacing.md,
  },
  bubbleLeft: {
    alignSelf: 'flex-start',
    borderBottomLeftRadius: 4,
  },
  bubbleRight: {
    alignSelf: 'flex-end',
    backgroundColor: Colors.primary,
    borderBottomRightRadius: 4,
  },
  speaker: {
    fontSize: FontSize.xs,
    color: Colors.textLight,
    marginBottom: 4,
    fontWeight: '600',
  },
  dialogueText: {
    fontSize: FontSize.md,
    lineHeight: 22,
  },
  textLeft: {
    color: Colors.text,
  },
  textRight: {
    color: Colors.textOnPrimary,
  },
  translationText: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
    marginTop: Spacing.xs,
    fontStyle: 'italic',
  },
  revealButton: {
    marginTop: Spacing.xs,
    paddingVertical: Spacing.xs,
    minHeight: 32,
  },
  revealButtonText: {
    fontSize: FontSize.sm,
  },
  footer: {
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing.xl,
  },
});
