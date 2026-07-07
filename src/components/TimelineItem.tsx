import { StyleSheet, View } from 'react-native';

import { GlassCard } from './GlassCard';
import { AppText } from './AppText';
import { useAppStore } from '@/store/useAppStore';
import { useAppTheme } from '@/theme';
import { Transaction } from '@/types/domain';
import { formatCurrency, formatDate } from '@/utils/format';

interface TimelineItemProps {
  item: Transaction;
}

export function TimelineItem({ item }: TimelineItemProps) {
  const themeMode = useAppStore((state) => state.settings.themeMode);
  const currency = useAppStore((state) => state.settings.currency);
  const locale = useAppStore((state) => state.settings.locale);
  const theme = useAppTheme(themeMode);

  return (
    <GlassCard style={styles.card}>
      <View style={styles.row}>
        <View style={styles.left}>
          <AppText variant="body" style={{ fontWeight: '700' }}>{item.title}</AppText>
          <AppText variant="caption" style={{ color: theme.muted, marginTop: 4 }}>
            {item.type} • {formatDate(item.date, locale)}
          </AppText>
        </View>
        <AppText style={{ color: item.amount >= 0 ? theme.success : theme.danger, fontWeight: '800' }}>
          {formatCurrency(item.amount, currency, locale)}
        </AppText>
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
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  left: {
    flex: 1,
  },
});
