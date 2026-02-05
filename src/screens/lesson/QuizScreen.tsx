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

export default function QuizScreen({ navigation, route }: LessonScreenProps<'Quiz'>) {
  const language = useOnboardingStore((s) => s.language);
  const currentLessonIndex = useProgressStore((s) => s.currentLessonIndex);
  const lessons = getLessonsForLanguage(language);
  const lesson = lessons[currentLessonIndex];

  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [answered, setAnswered] = useState(false);

  if (!lesson) return null;

  const quiz = lesson.quiz;
  const currentQuestion = quiz[questionIndex];
  const progress = (questionIndex + 1) / quiz.length;

  const handleSelect = (index: number) => {
    if (answered) return;
    setSelectedOption(index);
    setAnswered(true);
    if (index === currentQuestion.correctIndex) {
      setCorrectCount(correctCount + 1);
    }
  };

  const handleNext = () => {
    if (questionIndex < quiz.length - 1) {
      setQuestionIndex(questionIndex + 1);
      setSelectedOption(null);
      setAnswered(false);
    } else {
      const score = Math.round(((correctCount + (selectedOption === currentQuestion.correctIndex ? 1 : 0)) / quiz.length) * 100);
      navigation.navigate('LessonComplete', {
        lessonId: route.params.lessonId,
        xpEarned: lesson.xpReward,
        score,
      });
    }
  };

  const getOptionStyle = (index: number) => {
    if (!answered) {
      return selectedOption === index ? styles.optionSelected : styles.option;
    }
    if (index === currentQuestion.correctIndex) return styles.optionCorrect;
    if (index === selectedOption) return styles.optionWrong;
    return styles.option;
  };

  const getOptionTextStyle = (index: number) => {
    if (!answered) {
      return selectedOption === index ? styles.optionTextSelected : styles.optionText;
    }
    if (index === currentQuestion.correctIndex) return styles.optionTextCorrect;
    if (index === selectedOption) return styles.optionTextWrong;
    return styles.optionText;
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Quiz</Text>
        <Text style={styles.counter}>
          {questionIndex + 1} / {quiz.length}
        </Text>
      </View>
      <ProgressBar progress={progress} style={styles.progressBar} />

      <View style={styles.content}>
        <Text style={styles.question}>{currentQuestion.question}</Text>

        <View style={styles.options}>
          {currentQuestion.options.map((option, index) => (
            <TouchableOpacity
              key={index}
              style={getOptionStyle(index)}
              onPress={() => handleSelect(index)}
              activeOpacity={0.7}
              disabled={answered}
            >
              <Text style={getOptionTextStyle(index)}>{option}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {answered && (
          <Text style={styles.feedback}>
            {selectedOption === currentQuestion.correctIndex ? '✓ Correct!' : '✗ Not quite. The answer is: ' + currentQuestion.options[currentQuestion.correctIndex]}
          </Text>
        )}
      </View>

      <View style={styles.footer}>
        <Button
          title={questionIndex < quiz.length - 1 ? 'Next Question' : 'See Results'}
          onPress={handleNext}
          disabled={!answered}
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
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.xxl,
  },
  question: {
    fontSize: FontSize.xl,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: Spacing.xl,
    textAlign: 'center',
  },
  options: {
    gap: Spacing.sm,
  },
  option: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    borderWidth: 2,
    borderColor: Colors.border,
  },
  optionSelected: {
    backgroundColor: '#EBF2FF',
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    borderWidth: 2,
    borderColor: Colors.primary,
  },
  optionCorrect: {
    backgroundColor: '#E8F5E9',
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    borderWidth: 2,
    borderColor: Colors.success,
  },
  optionWrong: {
    backgroundColor: '#FFEBEE',
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    borderWidth: 2,
    borderColor: Colors.error,
  },
  optionText: {
    fontSize: FontSize.md,
    color: Colors.text,
    textAlign: 'center',
  },
  optionTextSelected: {
    fontSize: FontSize.md,
    color: Colors.primary,
    fontWeight: '600',
    textAlign: 'center',
  },
  optionTextCorrect: {
    fontSize: FontSize.md,
    color: Colors.success,
    fontWeight: '600',
    textAlign: 'center',
  },
  optionTextWrong: {
    fontSize: FontSize.md,
    color: Colors.error,
    fontWeight: '600',
    textAlign: 'center',
  },
  feedback: {
    fontSize: FontSize.md,
    fontWeight: '600',
    textAlign: 'center',
    marginTop: Spacing.lg,
    color: Colors.text,
  },
  footer: {
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing.xl,
  },
});
