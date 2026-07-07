import { StyleSheet } from 'react-native';

import { GlassCard } from './GlassCard';
import { AppText } from './AppText';
import { useAppStore } from '@/store/useAppStore';
import { useAppTheme } from '@/theme';

interface InsightCardProps {
  insight: string;
}

export function InsightCard({ insight }: InsightCardProps) {
  const themeMode = useAppStore((state) => state.settings.themeMode);
  const theme = useAppTheme(themeMode);

  return (
    <GlassCard style={styles.card}>
      <AppText variant="caption" style={{ color: theme.muted, marginBottom: 6 }}>Insight inteligente</AppText>
      <AppText>{insight}</AppText>
    </GlassCard>
  );
}

const styles = StyleSheet.create({
  card: {
    minHeight: 96,
  },
});
