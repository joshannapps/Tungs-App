import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';
import { Colors, BorderRadius, FontSize, Spacing } from '../constants/theme';

interface OptionCardProps {
  label: string;
  description?: string;
  icon?: string;
  selected?: boolean;
  onPress: () => void;
}

export default function OptionCard({
  label,
  description,
  icon,
  selected = false,
  onPress,
}: OptionCardProps) {
  return (
    <TouchableOpacity
      style={[styles.card, selected && styles.selected]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      {icon ? <Text style={styles.icon}>{icon}</Text> : null}
      <View style={styles.textContainer}>
        <Text style={[styles.label, selected && styles.selectedLabel]}>{label}</Text>
        {description ? (
          <Text style={[styles.description, selected && styles.selectedDescription]}>
            {description}
          </Text>
        ) : null}
      </View>
      {selected ? (
        <View style={styles.checkmark}>
          <Text style={styles.checkmarkText}>✓</Text>
        </View>
      ) : null}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    marginBottom: Spacing.sm,
    borderWidth: 2,
    borderColor: Colors.border,
  },
  selected: {
    borderColor: Colors.primary,
    backgroundColor: '#EBF2FF',
  },
  icon: {
    fontSize: 28,
    marginRight: Spacing.md,
  },
  textContainer: {
    flex: 1,
  },
  label: {
    fontSize: FontSize.md,
    fontWeight: '600',
    color: Colors.text,
  },
  selectedLabel: {
    color: Colors.primary,
  },
  description: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  selectedDescription: {
    color: Colors.primaryLight,
  },
  checkmark: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkmarkText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },
});
