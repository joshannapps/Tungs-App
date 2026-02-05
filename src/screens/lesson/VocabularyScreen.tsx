import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { LessonScreenProps } from '../../navigation/types';
import Button from '../../components/Button';
import ProgressBar from '../../components/ProgressBar';
import { useOnboardingStore } from '../../stores/onboardingStore';
import { useProgressStore } from '../../stores/progressStore';
import { getLessonsForLanguage } from '../../constants/lessons';
import { Colors, FontSize, Spacing, BorderRadius } from '../../constants/theme';

export default function VocabularyScreen({ navigation, route }: LessonScreenProps<'Vocabulary'>) {
  const language = useOnboardingStore((s) => s.language);
  const currentLessonIndex = useProgressStore((s) => s.currentLessonIndex);
  const lessons = getLessonsForLanguage(language);
  const lesson = lessons[currentLessonIndex];

  const [cardIndex, setCardIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  if (!lesson) return null;

  const vocab = lesson.vocabulary;
  const currentWord = vocab[cardIndex];
  const progress = (cardIndex + 1) / vocab.length;

  const handleNext = () => {
    if (cardIndex < vocab.length - 1) {
      setCardIndex(cardIndex + 1);
      setFlipped(false);
    } else {
      navigation.navigate('Practice', { lessonId: route.params.lessonId });
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Vocabulary</Text>
        <Text style={styles.counter}>
          {cardIndex + 1} / {vocab.length}
        </Text>
      </View>
      <ProgressBar progress={progress} style={styles.progressBar} />

      <View style={styles.content}>
        <TouchableOpacity
          style={[styles.card, flipped && styles.cardFlipped]}
          onPress={() => setFlipped(!flipped)}
          activeOpacity={0.9}
        >
          {flipped ? (
            <>
              <Text style={styles.cardTranslation}>{currentWord.translation}</Text>
              <Text style={styles.cardWord}>{currentWord.word}</Text>
            </>
          ) : (
            <>
              <Text style={styles.cardWord}>{currentWord.word}</Text>
              <Text style={styles.tapHint}>Tap to reveal</Text>
            </>
          )}
        </TouchableOpacity>
      </View>

      <View style={styles.footer}>
        <Button
          title={cardIndex < vocab.length - 1 ? 'Next Word' : 'Continue to Practice'}
          onPress={handleNext}
          disabled={!flipped}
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.md,
  },
  headerTitle: {
    fontSize: FontSize.lg,
    fontWeight: '600',
    color: Colors.text,
  },
  counter: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
  },
  progressBar: {
    marginHorizontal: Spacing.xl,
    marginTop: Spacing.sm,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Spacing.xl,
  },
  card: {
    width: '100%',
    aspectRatio: 0.75,
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    justifyContent: 'center',
    alignItems: 'center',
    padding: Spacing.xl,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  cardFlipped: {
    backgroundColor: Colors.primary,
  },
  cardWord: {
    fontSize: 36,
    fontWeight: 'bold',
    color: Colors.text,
    textAlign: 'center',
  },
  cardTranslation: {
    fontSize: FontSize.xl,
    color: Colors.textOnPrimary,
    opacity: 0.8,
    marginBottom: Spacing.md,
  },
  tapHint: {
    fontSize: FontSize.sm,
    color: Colors.textLight,
    marginTop: Spacing.md,
  },
  footer: {
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing.xl,
  },
});
