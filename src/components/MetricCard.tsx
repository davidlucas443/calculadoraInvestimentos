import { StyleSheet, View } from 'react-native';

import { GlassCard } from './GlassCard';
import { AppText } from './AppText';
import { useAppStore } from '@/store/useAppStore';
import { useAppTheme } from '@/theme';

interface MetricCardProps {
  label: string;
  value: string;
  delta?: string;
  accent?: string;
}

export function MetricCard({ label, value, delta, accent }: MetricCardProps) {
  const themeMode = useAppStore((state) => state.settings.themeMode);
  const theme = useAppTheme(themeMode);

  return (
    <GlassCard style={styles.card}>
      <View style={[styles.pill, { backgroundColor: accent ?? theme.primary }]} />
      <AppText variant="caption" style={{ color: theme.muted, marginBottom: 8 }}>{label}</AppText>
      <AppText variant="metric">{value}</AppText>
      {delta ? <AppText variant="caption" style={{ color: theme.accent, marginTop: 6 }}>{delta}</AppText> : null}
    </GlassCard>
  );
}

const styles = StyleSheet.create({
  card: {
    minWidth: 170,
    flex: 1,
  },
  pill: {
    width: 40,
    height: 4,
    borderRadius: 999,
    marginBottom: 12,
  },
});
