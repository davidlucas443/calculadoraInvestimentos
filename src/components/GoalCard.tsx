import { StyleSheet, Text, View } from 'react-native';

import { Goal } from '@/types/domain';
import { formatCurrency, formatPercent } from '@/utils/format';
import { ProgressBar } from './ProgressBar';
import { GlassCard } from './GlassCard';
import { useAppStore } from '@/store/useAppStore';
import { useAppTheme } from '@/theme';

interface GoalCardProps {
  goal: Goal;
}

export function GoalCard({ goal }: GoalCardProps) {
  const themeMode = useAppStore((state) => state.settings.themeMode);
  const settings = useAppStore((state) => state.settings);
  const theme = useAppTheme(themeMode);
  const progress = goal.currentValue / goal.targetValue;

  return (
    <GlassCard style={styles.card}>
      <View style={styles.row}>
        <View style={styles.left}>
          <Text style={[styles.title, { color: theme.text }]}>{goal.name}</Text>
          <Text style={[styles.meta, { color: theme.muted }]}>{goal.description}</Text>
        </View>
        <View style={[styles.badge, { backgroundColor: goal.color }]} />
      </View>
      <View style={styles.spacer} />
      <ProgressBar progress={progress} color={goal.color} />
      <View style={styles.footer}>
        <Text style={[styles.meta, { color: theme.muted }]}>
          {formatCurrency(goal.currentValue, settings.currency, settings.locale)} de {formatCurrency(goal.targetValue, settings.currency, settings.locale)}
        </Text>
        <Text style={[styles.meta, { color: theme.text }]}>{formatPercent(progress * 100)}</Text>
      </View>
    </GlassCard>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 12,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 12,
  },
  left: {
    flex: 1,
    gap: 4,
  },
  title: {
    fontSize: 16,
    fontWeight: '800',
  },
  meta: {
    fontSize: 12,
  },
  badge: {
    width: 14,
    height: 14,
    borderRadius: 999,
  },
  spacer: {
    height: 14,
  },
  footer: {
    marginTop: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
});
