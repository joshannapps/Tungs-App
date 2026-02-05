import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { OnboardingScreenProps } from '../../navigation/types';
import Button from '../../components/Button';
import OptionCard from '../../components/OptionCard';
import { useOnboardingStore } from '../../stores/onboardingStore';
import { LANGUAGES } from '../../constants/languages';
import { Colors, FontSize, Spacing } from '../../constants/theme';

export default function LanguageSelectScreen({ navigation }: OnboardingScreenProps<'LanguageSelect'>) {
  const { language, setLanguage } = useOnboardingStore();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>What language do you want to learn?</Text>
        <Text style={styles.subtitle}>You can always change this later</Text>
      </View>
      <FlatList
        data={LANGUAGES}
        keyExtractor={(item) => item.code}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <OptionCard
            label={item.name}
            description={item.nativeName}
            icon={item.flag}
            selected={language === item.code}
            onPress={() => setLanguage(item.code)}
          />
        )}
      />
      <View style={styles.footer}>
        <Button
          title="Continue"
          onPress={() => navigation.navigate('GoalSelect')}
          disabled={!language}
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
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.xl,
    paddingBottom: Spacing.md,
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
  },
  list: {
    paddingHorizontal: Spacing.xl,
  },
  footer: {
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing.xl,
    paddingTop: Spacing.sm,
  },
});
