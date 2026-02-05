import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../../navigation/types';
import { useOnboardingStore } from '../../stores/onboardingStore';
import { useProgressStore } from '../../stores/progressStore';
import { getLessonsForLanguage, LessonData } from '../../constants/lessons';
import { Colors, FontSize, Spacing, BorderRadius } from '../../constants/theme';

type NavProp = NativeStackNavigationProp<RootStackParamList>;

export default function LessonsListScreen() {
  const navigation = useNavigation<NavProp>();
  const { language } = useOnboardingStore();
  const { completedLessons, currentLessonIndex } = useProgressStore();
  const lessons = getLessonsForLanguage(language);

  const renderLesson = ({ item, index }: { item: LessonData; index: number }) => {
    const isCompleted = completedLessons.includes(item.id);
    const isCurrent = index === currentLessonIndex;
    const isLocked = index > currentLessonIndex;

    return (
      <TouchableOpacity
        style={[
          styles.lessonItem,
          isCompleted && styles.completed,
          isCurrent && styles.current,
          isLocked && styles.locked,
        ]}
        onPress={() => {
          if (!isLocked) navigation.navigate('Lesson');
        }}
        disabled={isLocked}
        activeOpacity={0.7}
      >
        <View style={[styles.lessonNumber, isCompleted && styles.completedNumber, isCurrent && styles.currentNumber]}>
          <Text style={[styles.lessonNumberText, (isCompleted || isCurrent) && styles.activeNumberText]}>
            {isCompleted ? '✓' : index + 1}
          </Text>
        </View>
        <View style={styles.lessonInfo}>
          <Text style={[styles.lessonTitle, isLocked && styles.lockedText]}>{item.title}</Text>
          <Text style={[styles.lessonSubtitle, isLocked && styles.lockedText]}>{item.verseRef}</Text>
        </View>
        <Text style={styles.xpLabel}>{item.xpReward} XP</Text>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>Lessons</Text>
      <FlatList
        data={lessons}
        keyExtractor={(item) => item.id}
        renderItem={renderLesson}
        contentContainerStyle={styles.list}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    fontSize: FontSize.xxl,
    fontWeight: 'bold',
    color: Colors.text,
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.md,
  },
  list: {
    paddingHorizontal: Spacing.xl,
  },
  lessonItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    marginBottom: Spacing.sm,
  },
  completed: {
    borderLeftWidth: 4,
    borderLeftColor: Colors.success,
  },
  current: {
    borderLeftWidth: 4,
    borderLeftColor: Colors.primary,
  },
  locked: {
    opacity: 0.5,
  },
  lessonNumber: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.borderLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.md,
  },
  completedNumber: {
    backgroundColor: Colors.success,
  },
  currentNumber: {
    backgroundColor: Colors.primary,
  },
  lessonNumberText: {
    fontSize: FontSize.sm,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  activeNumberText: {
    color: '#fff',
  },
  lessonInfo: {
    flex: 1,
  },
  lessonTitle: {
    fontSize: FontSize.md,
    fontWeight: '600',
    color: Colors.text,
  },
  lessonSubtitle: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  lockedText: {
    color: Colors.textLight,
  },
  xpLabel: {
    fontSize: FontSize.sm,
    fontWeight: '600',
    color: Colors.xp,
  },
});
