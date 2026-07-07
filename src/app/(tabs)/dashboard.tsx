import { FlatList, Pressable, RefreshControl, ScrollView, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';

import { AppBackground } from '@/components/AppBackground';
import { AppText } from '@/components/AppText';
import { ChartPanel } from '@/components/ChartPanel';
import { EmptyState } from '@/components/EmptyState';
import { GlassCard } from '@/components/GlassCard';
import { InsightCard } from '@/components/InsightCard';
import { MetricCard } from '@/components/MetricCard';
import { SectionHeader } from '@/components/SectionHeader';
import { SkeletonCard } from '@/components/SkeletonCard';
import { useDashboard } from '@/hooks/useDashboard';
import { useAppStore } from '@/store/useAppStore';
import { useAppTheme } from '@/theme';
import { formatCompactCurrency, formatCurrency, formatPercent } from '@/utils/format';

const quickActions = [
  { label: 'Ativos', route: '/(tabs)/assets' },
  { label: 'Histórico', route: '/(tabs)/timeline' },
  { label: 'Metas', route: '/(tabs)/goals' },
  { label: 'Relatórios', route: '/(tabs)/reports' },
];

export default function DashboardScreen() {
  const router = useRouter();
  const themeMode = useAppStore((state) => state.settings.themeMode);
  const currency = useAppStore((state) => state.settings.currency);
  const locale = useAppStore((state) => state.settings.locale);
  const theme = useAppTheme(themeMode);
  const dashboard = useDashboard();

  return (
    <AppBackground>
      <ScrollView contentContainerStyle={[styles.container, { backgroundColor: 'transparent' }]} showsVerticalScrollIndicator={false} refreshControl={<RefreshControl refreshing={dashboard.isFetching} onRefresh={dashboard.refetch} tintColor={theme.primary} />}>
        <View style={styles.hero}>
          <AppText variant="caption" style={{ color: theme.primary, textTransform: 'uppercase', letterSpacing: 1.2 }}>Patrimônio pessoal offline</AppText>
          <AppText variant="title" style={styles.title}>Carteira com visão instantânea.</AppText>
          <AppText style={{ color: theme.muted, marginTop: 10 }}>Tudo local, criptografado e com navegação rápida para Android.</AppText>
        </View>

        {dashboard.isLoading ? <SkeletonCard /> : null}

        {dashboard.data ? (
          <>
            <GlassCard style={styles.summaryCard}>
              <AppText variant="caption" style={{ color: theme.muted }}>Patrimônio total</AppText>
              <AppText variant="title" style={{ marginTop: 6 }}>{formatCurrency(dashboard.data.totalPatrimony, currency, locale)}</AppText>
              <AppText style={{ color: theme.accent, marginTop: 6 }}>Rentabilidade {formatPercent(dashboard.data.profitPercent)}</AppText>
            </GlassCard>

            <FlatList
              data={[
                { label: 'Lucro', value: formatCurrency(dashboard.data.profitValue, currency, locale), delta: formatPercent(dashboard.data.profitPercent) },
                { label: 'Valor investido', value: formatCurrency(dashboard.data.investedValue, currency, locale) },
                { label: 'Valor atual', value: formatCurrency(dashboard.data.currentValue, currency, locale) },
                { label: 'Dividendos recebidos', value: formatCurrency(dashboard.data.dividendsReceived, currency, locale) },
                { label: 'Dividendos previstos', value: formatCurrency(dashboard.data.dividendsProjected, currency, locale) },
                { label: 'Aportes do mês', value: formatCurrency(dashboard.data.monthlyContributions, currency, locale) },
              ]}
              keyExtractor={(item) => item.label}
              renderItem={({ item, index }) => <MetricCard label={item.label} value={item.value} delta={item.delta} accent={index % 2 === 0 ? theme.primary : theme.accent} />}
              numColumns={2}
              scrollEnabled={false}
              columnWrapperStyle={styles.metricRow}
              contentContainerStyle={styles.metricGrid}
            />

            <SectionHeader title="Atalhos" subtitle="Acesso rápido às áreas principais" />
            <FlatList
              data={quickActions}
              keyExtractor={(item) => item.label}
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.quickActions}
              renderItem={({ item }) => (
                <Pressable onPress={() => router.push(item.route as never)} style={({ pressed }) => [styles.quickAction, { borderColor: theme.border, opacity: pressed ? 0.84 : 1 }]}> 
                  <AppText style={{ color: theme.text, fontWeight: '700' }}>{item.label}</AppText>
                </Pressable>
              )}
            />

            <SectionHeader title="Insights" subtitle="Leitura automática do cenário atual" />
            <FlatList
              data={dashboard.data.insights}
              keyExtractor={(item) => item}
              renderItem={({ item }) => <InsightCard insight={item} />}
              scrollEnabled={false}
            />

            <SectionHeader title="Distribuição" subtitle="Carteira por categoria e instituição" />
            <ChartPanel title="Patrimônio por categoria" subtitle="Visão consolidada da carteira" data={dashboard.data.categories.map((item) => ({ label: item.label, value: item.value }))} mode="bar" />
            <View style={{ height: 12 }} />
            <ChartPanel title="Patrimônio por instituição" subtitle="Onde seu patrimônio está alocado" data={dashboard.data.institutions.map((item) => ({ label: item.label, value: item.value }))} mode="bar" />
            <View style={{ height: 12 }} />
            <ChartPanel title="Patrimônio por ativo" subtitle="Principais posições da carteira" data={dashboard.data.assets.map((item) => ({ label: item.label, value: item.value }))} mode="bar" />
            <View style={{ height: 12 }} />
            <ChartPanel title="Gráfico diário" data={dashboard.data.dailySeries} />
            <View style={{ height: 12 }} />
            <ChartPanel title="Gráfico semanal" data={dashboard.data.weeklySeries} />
            <View style={{ height: 12 }} />
            <ChartPanel title="Gráfico mensal" data={dashboard.data.monthlySeries} />
            <View style={{ height: 12 }} />
            <ChartPanel title="Gráfico anual" data={dashboard.data.annualSeries} />
            <View style={{ height: 12 }} />
            <ChartPanel title="Gráfico histórico" data={dashboard.data.historicalSeries} />

            <SectionHeader title="Resumo rápido" subtitle="Indicadores em destaque" />
            <GlassCard style={styles.footerCard}>
              <AppText variant="caption" style={{ color: theme.muted }}>Você investiu este mês</AppText>
              <AppText variant="heading" style={{ marginTop: 6 }}>{formatCompactCurrency(dashboard.data.monthlyContributions, currency, locale)}</AppText>
              <AppText style={{ color: theme.muted, marginTop: 8 }}>Seu maior bloco patrimonial está em {dashboard.data.categories[0]?.label ?? 'diversificação'}.</AppText>
            </GlassCard>
          </>
        ) : null}

        {dashboard.isError ? <EmptyState title="Falha ao carregar" description="Não foi possível montar o resumo local agora." /> : null}
      </ScrollView>
    </AppBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    paddingBottom: 32,
    gap: 12,
  },
  hero: {
    paddingTop: 28,
    paddingBottom: 8,
  },
  title: {
    marginTop: 8,
    lineHeight: 38,
  },
  summaryCard: {
    marginTop: 8,
  },
  metricGrid: {
    gap: 12,
    marginTop: 8,
  },
  metricRow: {
    gap: 12,
  },
  quickActions: {
    gap: 12,
    paddingVertical: 8,
  },
  quickAction: {
    borderWidth: 1,
    borderRadius: 18,
    paddingHorizontal: 18,
    paddingVertical: 14,
    minWidth: 120,
  },
  footerCard: {
    marginTop: 8,
  },
});
