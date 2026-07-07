import { FlatList, StyleSheet, Text, View } from 'react-native';

import { ChartCard } from '@/components/ChartCard';
import { GlassCard } from '@/components/GlassCard';
import { SectionHeader } from '@/components/SectionHeader';
import { ScreenContainer } from '@/components/ScreenContainer';
import { useCashFlow } from '@/hooks/useCashFlow';
import { useAppStore } from '@/store/useAppStore';
import { useAppTheme } from '@/theme';
import { formatCurrency, formatMonthLabel } from '@/utils/format';
import { SeriesPoint } from '@/types/domain';

function buildCashFlowSeries(points: { date: string; amount: number }[]): SeriesPoint[] {
  const byMonth = new Map<string, number>();

  for (const point of points) {
    const label = formatMonthLabel(point.date);
    byMonth.set(label, (byMonth.get(label) ?? 0) + point.amount);
  }

  return Array.from(byMonth.entries()).map(([label, value]) => ({ label, value }));
}

export function CashFlowScreen() {
  const { data } = useCashFlow();
  const settings = useAppStore((state) => state.settings);
  const theme = useAppTheme(settings.themeMode);

  const series = buildCashFlowSeries((data ?? []).map((entry) => ({ date: entry.date, amount: entry.amount })));
  const balance = (data ?? []).reduce((accumulator, entry) => accumulator + entry.amount, 0);

  return (
    <ScreenContainer>
      <SectionHeader title="Fluxo de caixa" subtitle="Entradas, saídas, dividendos, salários e saldo mensal." />
      <GlassCard>
        <Text style={[styles.balanceLabel, { color: theme.muted }]}>Saldo acumulado</Text>
        <Text style={[styles.balanceValue, { color: theme.text }]}>{formatCurrency(balance, settings.currency, settings.locale)}</Text>
      </GlassCard>
      <ChartCard title="Fluxo mensal" subtitle="Visão consolidada por mês" data={series.length ? series : [{ label: 'Sem dados', value: 0 }]} color={theme.accent} />
      <FlatList
        data={data ?? []}
        scrollEnabled={false}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <GlassCard style={styles.item}>
            <View style={styles.row}>
              <View>
                <Text style={[styles.itemTitle, { color: theme.text }]}>{item.title}</Text>
                <Text style={[styles.itemMeta, { color: theme.muted }]}>{item.category}</Text>
              </View>
              <Text style={[styles.itemAmount, { color: item.amount >= 0 ? theme.accent : theme.danger }]}>
                {formatCurrency(item.amount, settings.currency, settings.locale)}
              </Text>
            </View>
          </GlassCard>
        )}
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  balanceLabel: {
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  balanceValue: {
    marginTop: 10,
    fontSize: 28,
    fontWeight: '900',
    letterSpacing: -1,
  },
  item: {
    marginBottom: 10,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  itemTitle: {
    fontSize: 15,
    fontWeight: '800',
  },
  itemMeta: {
    marginTop: 4,
    fontSize: 12,
  },
  itemAmount: {
    fontSize: 14,
    fontWeight: '800',
  },
});
