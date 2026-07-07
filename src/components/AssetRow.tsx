import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Asset } from '@/types/domain';
import { formatCurrency } from '@/utils/format';
import { GlassCard } from './GlassCard';
import { useAppStore } from '@/store/useAppStore';
import { useAppTheme } from '@/theme';

interface AssetRowProps {
  asset: Asset;
  onPress?: () => void;
}

export function AssetRow({ asset, onPress }: AssetRowProps) {
  const themeMode = useAppStore((state) => state.settings.themeMode);
  const settings = useAppStore((state) => state.settings);
  const theme = useAppTheme(themeMode);
  const value = asset.quantity * asset.currentPrice;

  return (
    <Pressable onPress={onPress}>
      <GlassCard style={styles.card}>
        <View style={styles.row}>
          <View style={styles.left}>
            <Text style={[styles.ticker, { color: theme.primary }]}>{asset.ticker}</Text>
            <Text style={[styles.name, { color: theme.text }]} numberOfLines={1}>
              {asset.name}
            </Text>
            <Text style={[styles.meta, { color: theme.muted }]}>
              {asset.category} • {asset.institution}
            </Text>
          </View>
          <View style={styles.right}>
            <Text style={[styles.value, { color: theme.text }]}>{formatCurrency(value, settings.currency, settings.locale)}</Text>
            <Text style={[styles.meta, { color: theme.muted }]}>
              {asset.quantity.toLocaleString(settings.locale)} cotas
            </Text>
          </View>
        </View>
      </GlassCard>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 12,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 16,
  },
  left: {
    flex: 1,
    gap: 4,
  },
  right: {
    alignItems: 'flex-end',
    gap: 4,
  },
  ticker: {
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: '800',
  },
  meta: {
    fontSize: 12,
  },
  value: {
    fontSize: 16,
    fontWeight: '800',
  },
});
