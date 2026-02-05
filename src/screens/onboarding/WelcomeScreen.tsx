import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { OnboardingScreenProps } from '../../navigation/types';
import Button from '../../components/Button';
import { Colors, FontSize, Spacing } from '../../constants/theme';

export default function WelcomeScreen({ navigation }: OnboardingScreenProps<'Welcome'>) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.logo}>T</Text>
        <Text style={styles.title}>Tungs</Text>
        <Text style={styles.subtitle}>Learn languages through Scripture</Text>
        <Text style={styles.description}>
          Master new languages using the most translated book in history - the Bible.
        </Text>
      </View>
      <View style={styles.footer}>
        <Button title="Get Started" onPress={() => navigation.navigate('ValueProps')} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Spacing.xl,
  },
  logo: {
    fontSize: 80,
    fontWeight: 'bold',
    color: Colors.textOnPrimary,
    marginBottom: Spacing.sm,
  },
  title: {
    fontSize: FontSize.xxxl,
    fontWeight: 'bold',
    color: Colors.textOnPrimary,
    marginBottom: Spacing.sm,
  },
  subtitle: {
    fontSize: FontSize.xl,
    color: Colors.textOnPrimary,
    opacity: 0.9,
    marginBottom: Spacing.md,
    textAlign: 'center',
  },
  description: {
    fontSize: FontSize.md,
    color: Colors.textOnPrimary,
    opacity: 0.8,
    textAlign: 'center',
    lineHeight: 24,
  },
  footer: {
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing.xl,
  },
});
