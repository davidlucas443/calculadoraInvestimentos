import { Alert, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { useQueryClient } from '@tanstack/react-query';

import { ChartCard } from '@/components/ChartCard';
import { GlassCard } from '@/components/GlassCard';
import { ScreenContainer } from '@/components/ScreenContainer';
import { SectionHeader } from '@/components/SectionHeader';
import { useAppStore } from '@/store/useAppStore';
import { useAppTheme } from '@/theme';
import { formatCurrency, formatPercent } from '@/utils/format';
import { getAssetById } from '@/repositories/assetsRepository';
import { deleteAsset } from '@/repositories/assetsRepository';
import { listTransactionsByAsset } from '@/repositories/transactionsRepository';
import { useEffect, useState } from 'react';
import { Asset, Transaction } from '@/types/domain';

export function AssetDetailScreen() {
  const params = useLocalSearchParams<{ id: string }>();
  const queryClient = useQueryClient();
  const settings = useAppStore((state) => state.settings);
  const theme = useAppTheme(settings.themeMode);
  const [asset, setAsset] = useState<Asset | null>(null);
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  useEffect(() => {
    void (async () => {
      if (!params.id) return;
      const loadedAsset = await getAssetById(params.id);
      const loadedTransactions = await listTransactionsByAsset(params.id);
      setAsset(loadedAsset);
      setTransactions(loadedTransactions);
    })();
  }, [params.id]);

  if (!asset) {
    return (
      <ScreenContainer>
        <Text style={{ color: theme.muted }}>Carregando ativo...</Text>
      </ScreenContainer>
    );
  }

  const currentAsset = asset;

  const currentValue = asset.quantity * asset.currentPrice;
  const investedValue = asset.quantity * asset.averagePrice;
  const profit = currentValue - investedValue;
  const profitPercent = investedValue === 0 ? 0 : (profit / investedValue) * 100;
  const series = transactions.slice(0, 8).reverse().map((transaction, index) => ({ label: String(index + 1), value: transaction.amount }));

  async function handleDelete(): Promise<void> {
    Alert.alert('Excluir ativo', 'Deseja remover este ativo?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Excluir',
        style: 'destructive',
        onPress: async () => {
          await deleteAsset(currentAsset.id);
          await queryClient.invalidateQueries({ queryKey: ['dashboard'] });
          await queryClient.invalidateQueries({ queryKey: ['portfolio'] });
          router.back();
        },
      },
    ]);
  }

  return (
    <ScreenContainer>
      <SectionHeader title={asset.name} subtitle={`${asset.ticker} • ${asset.category}`} actionLabel="Editar" onActionPress={() => router.push(`/asset/new?id=${asset.id}`)} />
      <GlassCard>
        <View style={styles.summaryRow}>
          <Summary label="Atual" value={formatCurrency(currentValue, settings.currency, settings.locale)} themeText={theme.text} />
          <Summary label="Investido" value={formatCurrency(investedValue, settings.currency, settings.locale)} themeText={theme.text} />
        </View>
        <View style={styles.summaryRow}>
          <Summary label="Lucro" value={formatCurrency(profit, settings.currency, settings.locale)} themeText={theme.text} />
          <Summary label="Lucro %" value={formatPercent(profitPercent)} themeText={theme.text} />
        </View>
      </GlassCard>
      <Pressable onPress={() => void handleDelete()}>
        <Text style={{ color: theme.danger, fontWeight: '800' }}>Excluir ativo</Text>
      </Pressable>
      <ChartCard title="Evolução do ativo" subtitle="Movimentações recentes" data={series.length ? series : [{ label: 'Sem dados', value: 0 }]} color={theme.accent} />
      <SectionHeader title="Movimentações do ativo" subtitle="Histórico associado ao ticker." />
      <FlatList
        data={transactions}
        scrollEnabled={false}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <GlassCard style={styles.transactionCard}>
            <Text style={{ color: theme.text, fontWeight: '800' }}>{item.title}</Text>
            <Text style={{ color: theme.muted, marginTop: 4 }}>{item.type}</Text>
            <Text style={{ color: theme.text, marginTop: 8 }}>{formatCurrency(item.amount, settings.currency, settings.locale)}</Text>
          </GlassCard>
        )}
        ListEmptyComponent={<Text style={{ color: theme.muted }}>Sem movimentações vinculadas.</Text>}
      />
    </ScreenContainer>
  );
}

function Summary({ label, value, themeText }: { label: string; value: string; themeText: string }) {
  return (
    <View style={styles.summaryItem}>
      <Text style={styles.summaryLabel}>{label}</Text>
      <Text style={[styles.summaryValue, { color: themeText }]}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  summaryRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 12,
  },
  summaryItem: {
    flex: 1,
    gap: 6,
  },
  summaryLabel: {
    color: 'rgba(255,255,255,0.55)',
    fontSize: 12,
    fontWeight: '700',
  },
  summaryValue: {
    fontSize: 15,
    fontWeight: '800',
  },
  transactionCard: {
    marginBottom: 10,
  },
});
