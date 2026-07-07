import { StyleSheet, View } from 'react-native';

import { AppText } from './AppText';
import { GlassCard } from './GlassCard';

interface EmptyStateProps {
  title: string;
  description: string;
}

export function EmptyState({ title, description }: EmptyStateProps) {
  return (
    <GlassCard style={styles.card}>
      <View style={styles.container}>
        <AppText variant="heading">{title}</AppText>
        <AppText style={styles.description}>{description}</AppText>
      </View>
    </GlassCard>
  );
}

const styles = StyleSheet.create({
  card: {
    marginTop: 12,
  },
  container: {
    gap: 8,
  },
  description: {
    opacity: 0.75,
  },
});
