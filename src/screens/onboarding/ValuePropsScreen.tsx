import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { OnboardingScreenProps } from '../../navigation/types';
import Button from '../../components/Button';
import { Colors, FontSize, Spacing, BorderRadius } from '../../constants/theme';

const VALUE_PROPS = [
  { icon: '📖', title: 'Scripture-Based', description: 'Learn through real Bible verses' },
  { icon: '🗣️', title: 'Practical Skills', description: 'Build vocabulary and conversation' },
  { icon: '🔥', title: 'Daily Streaks', description: 'Stay motivated with daily goals' },
  { icon: '🏆', title: 'Track Progress', description: 'Earn XP and level up your skills' },
];

export default function ValuePropsScreen({ navigation }: OnboardingScreenProps<'ValueProps'>) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Why Tungs?</Text>
        <Text style={styles.subtitle}>A unique approach to language learning</Text>
        {VALUE_PROPS.map((prop) => (
          <View key={prop.title} style={styles.propCard}>
            <Text style={styles.propIcon}>{prop.icon}</Text>
            <View style={styles.propText}>
              <Text style={styles.propTitle}>{prop.title}</Text>
              <Text style={styles.propDescription}>{prop.description}</Text>
            </View>
          </View>
        ))}
      </View>
      <View style={styles.footer}>
        <Button title="Continue" onPress={() => navigation.navigate('LanguageSelect')} />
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
  propCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    marginBottom: Spacing.sm,
  },
  propIcon: {
    fontSize: 32,
    marginRight: Spacing.md,
  },
  propText: {
    flex: 1,
  },
  propTitle: {
    fontSize: FontSize.md,
    fontWeight: '600',
    color: Colors.text,
  },
  propDescription: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  footer: {
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing.xl,
  },
});
