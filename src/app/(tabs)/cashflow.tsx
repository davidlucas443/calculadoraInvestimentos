import { FlatList, StyleSheet, View } from 'react-native';

import { AppBackground } from '@/components/AppBackground';
import { AppText } from '@/components/AppText';
import { GlassCard } from '@/components/GlassCard';
import { SectionHeader } from '@/components/SectionHeader';
import { useCashFlow } from '@/hooks/useCashFlow';
import { useAppStore } from '@/store/useAppStore';
import { useAppTheme } from '@/theme';
import { formatCurrency, formatDate } from '@/utils/format';

export default function CashFlowScreen() {
  const cashFlow = useCashFlow();
  const settings = useAppStore((state) => state.settings);
  const theme = useAppTheme(settings.themeMode);

  const total = (cashFlow.data ?? []).reduce((sum, item) => sum + item.amount, 0);

  return (
    <AppBackground>
      <FlatList
        data={cashFlow.data ?? []}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.container}
        ListHeaderComponent={
          <View>
            <AppText variant="title" style={styles.title}>Fluxo de caixa</AppText>
            <AppText style={{ color: theme.muted, marginTop: 6 }}>Entradas, saídas, dividendos e saldo mensal consolidado.</AppText>
            <SectionHeader title="Resumo do mês" subtitle="Saldo e composição do fluxo" />
            <GlassCard style={styles.summaryCard}>
              <AppText variant="caption" style={{ color: theme.muted }}>Saldo consolidado</AppText>
              <AppText variant="title" style={{ marginTop: 6 }}>{formatCurrency(total, settings.currency, settings.locale)}</AppText>
            </GlassCard>
          </View>
        }
        renderItem={({ item }) => (
          <GlassCard style={styles.card}>
            <View style={styles.row}>
              <View style={styles.left}>
                <AppText variant="heading">{item.title}</AppText>
                <AppText style={{ color: theme.muted, marginTop: 4 }}>{item.type} • {formatDate(item.date, settings.locale)}</AppText>
              </View>
              <AppText style={{ color: item.amount >= 0 ? theme.success : theme.danger, fontWeight: '800' }}>{formatCurrency(item.amount, settings.currency, settings.locale)}</AppText>
            </View>
          </GlassCard>
        )}
      />
    </AppBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    paddingBottom: 28,
  },
  title: {
    marginTop: 28,
  },
  summaryCard: {
    marginTop: 12,
  },
  card: {
    marginTop: 12,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 16,
  },
  left: {
    flex: 1,
  },
});
