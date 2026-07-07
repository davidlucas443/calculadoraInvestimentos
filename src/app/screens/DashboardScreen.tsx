import { useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';

import { Chip } from '@/components/Chip';
import { ChartCard } from '@/components/ChartCard';
import { GlassCard } from '@/components/GlassCard';
import { MetricCard } from '@/components/MetricCard';
import { SectionHeader } from '@/components/SectionHeader';
import { ScreenContainer } from '@/components/ScreenContainer';
import { useDashboard } from '@/hooks/useDashboard';
import { useAppStore } from '@/store/useAppStore';
import { useAppTheme } from '@/theme';
import { formatCurrency, formatPercent } from '@/utils/format';

const timeframes = ['Diário', 'Semanal', 'Mensal', 'Anual', 'Histórico'] as const;

export function DashboardScreen() {
  const [timeframe, setTimeframe] = useState<(typeof timeframes)[number]>('Mensal');
  const { data, isLoading } = useDashboard();
  const settings = useAppStore((state) => state.settings);
  const theme = useAppTheme(settings.themeMode);

  const chartData = useMemo(() => {
    if (!data) return [];

    switch (timeframe) {
      case 'Diário':
        return data.dailySeries;
      case 'Semanal':
        return data.weeklySeries;
      case 'Anual':
        return data.annualSeries;
      case 'Histórico':
        return data.historicalSeries;
      case 'Mensal':
      default:
        return data.monthlySeries;
    }
  }, [data, timeframe]);

  const insights = data?.insights ?? [];

  return (
    <ScreenContainer>
      <View style={styles.hero}>
        <Text style={[styles.eyebrow, { color: theme.primary }]}>Visão patrimonial</Text>
        <Text style={[styles.title, { color: theme.text }]}>Seu patrimônio, sem planilha.</Text>
        <Text style={[styles.subtitle, { color: theme.muted }]}>Controle completo, offline e com leitura instantânea da carteira.</Text>
      </View>

      <View style={styles.metricsGrid}>
        <MetricCard label="Patrimônio Total" value={isLoading || !data ? '...' : formatCurrency(data.totalPatrimony, settings.currency, settings.locale)} />
        <MetricCard label="Rentabilidade" value={isLoading || !data ? '...' : formatPercent(data.profitPercent)} accent={theme.accent} />
        <MetricCard label="Lucro" value={isLoading || !data ? '...' : formatCurrency(data.profitValue, settings.currency, settings.locale)} accent={theme.warning} />
        <MetricCard label="Lucro %" value={isLoading || !data ? '...' : formatPercent(data.profitPercent)} accent={theme.primaryDeep} />
      </View>

      <View style={styles.metricsGrid}>
        <MetricCard label="Valor investido" value={isLoading || !data ? '...' : formatCurrency(data.investedValue, settings.currency, settings.locale)} />
        <MetricCard label="Valor atual" value={isLoading || !data ? '...' : formatCurrency(data.currentValue, settings.currency, settings.locale)} />
        <MetricCard label="Dividendos" value={isLoading || !data ? '...' : formatCurrency(data.dividendsReceived, settings.currency, settings.locale)} accent={theme.accent} />
        <MetricCard label="Aportes do mês" value={isLoading || !data ? '...' : formatCurrency(data.monthlyContributions, settings.currency, settings.locale)} accent={theme.primaryDeep} />
      </View>

      <ChartCard title="Patrimônio em movimento" subtitle={`Janela ${timeframe.toLowerCase()}`} data={chartData} />

      <View style={styles.timeframeRow}>
        <FlatList
          data={timeframes as unknown as string[]}
          horizontal
          keyExtractor={(item) => item}
          renderItem={({ item }) => <Chip label={item} active={item === timeframe} onPress={() => setTimeframe(item as (typeof timeframes)[number])} />}
          ItemSeparatorComponent={() => <View style={{ width: 10 }} />}
          showsHorizontalScrollIndicator={false}
        />
      </View>

      <SectionHeader title="Insights" subtitle="Leituras automáticas com base nos dados locais" actionLabel="Ativos" onActionPress={() => router.push('/(tabs)/assets')} />
      <FlatList
        data={insights}
        scrollEnabled={false}
        keyExtractor={(item, index) => `${item}-${index}`}
        renderItem={({ item }) => (
          <GlassCard style={styles.insightCard}>
            <Text style={[styles.insightText, { color: theme.text }]}>{item}</Text>
          </GlassCard>
        )}
      />

      <SectionHeader title="Distribuição" subtitle="Carteira por categoria, instituição e ativo" />
      <FlatList
        data={data?.categories ?? []}
        scrollEnabled={false}
        keyExtractor={(item) => item.label}
        renderItem={({ item }) => (
          <GlassCard style={styles.breakdownCard}>
            <View style={styles.breakdownRow}>
              <View>
                <Text style={[styles.breakdownTitle, { color: theme.text }]}>{item.label}</Text>
                <Text style={[styles.breakdownMeta, { color: theme.muted }]}>{formatPercent(item.percentage)}</Text>
              </View>
              <Text style={[styles.breakdownValue, { color: theme.text }]}>{formatCurrency(item.value, settings.currency, settings.locale)}</Text>
            </View>
          </GlassCard>
        )}
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  hero: {
    gap: 8,
  },
  eyebrow: {
    fontSize: 12,
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: 1.4,
  },
  title: {
    fontSize: 30,
    lineHeight: 34,
    fontWeight: '900',
    letterSpacing: -1.1,
  },
  subtitle: {
    fontSize: 15,
    lineHeight: 21,
  },
  metricsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  timeframeRow: {
    marginTop: 2,
  },
  insightCard: {
    marginBottom: 10,
  },
  insightText: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '600',
  },
  breakdownCard: {
    marginBottom: 10,
  },
  breakdownRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 14,
  },
  breakdownTitle: {
    fontSize: 15,
    fontWeight: '800',
  },
  breakdownMeta: {
    marginTop: 4,
    fontSize: 12,
  },
  breakdownValue: {
    fontSize: 14,
    fontWeight: '800',
  },
});
