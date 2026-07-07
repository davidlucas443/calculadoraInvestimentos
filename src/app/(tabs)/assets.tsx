import { Alert, FlatList, Pressable, RefreshControl, StyleSheet, View } from 'react-native';
import { router } from 'expo-router';
import { useQueryClient } from '@tanstack/react-query';

import { AppBackground } from '@/components/AppBackground';
import { AppText } from '@/components/AppText';
import { EmptyState } from '@/components/EmptyState';
import { GlassCard } from '@/components/GlassCard';
import { SectionHeader } from '@/components/SectionHeader';
import { usePortfolio } from '@/hooks/usePortfolio';
import { useAppStore } from '@/store/useAppStore';
import { useAppTheme } from '@/theme';
import { formatCurrency, formatPercent } from '@/utils/format';
import { deleteAsset } from '@/repositories/assetsRepository';

export default function AssetsScreen() {
  const portfolio = usePortfolio();
  const queryClient = useQueryClient();
  const settings = useAppStore((state) => state.settings);
  const theme = useAppTheme(settings.themeMode);

  async function handleDelete(id: string): Promise<void> {
    Alert.alert('Excluir ativo', 'Deseja remover este ativo da carteira?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Excluir',
        style: 'destructive',
        onPress: async () => {
          await deleteAsset(id);
          await queryClient.invalidateQueries({ queryKey: ['dashboard'] });
          await portfolio.refetch();
        },
      },
    ]);
  }

  return (
    <AppBackground>
      <FlatList
        data={portfolio.data?.assets ?? []}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.container}
        refreshControl={<RefreshControl refreshing={portfolio.isFetching} onRefresh={portfolio.refetch} tintColor={theme.primary} />}
        ListHeaderComponent={
          <View style={{ gap: 12 }}>
            <AppText variant="title" style={styles.title}>Ativos</AppText>
            <AppText style={{ color: theme.muted }}>Cadastro completo de qualquer investimento com leitura offline.</AppText>
            <SectionHeader title="Carteira cadastrada" subtitle="Posições atuais e metadados essenciais" actionLabel="Novo ativo" onActionPress={() => router.push('/asset/new')} />
          </View>
        }
        ListEmptyComponent={<EmptyState title="Nenhum ativo encontrado" description="Cadastre seus investimentos para visualizar a carteira." />}
        renderItem={({ item }) => (
          <Pressable onPress={() => router.push(`/asset/${item.id}`)}>
            <GlassCard style={styles.card}>
            <View style={styles.row}>
              <View style={styles.left}>
                <AppText variant="heading">{item.name}</AppText>
                <AppText style={{ color: theme.muted, marginTop: 4 }}>{item.ticker} • {item.category}</AppText>
              </View>
              <AppText style={{ color: theme.primary, fontWeight: '800' }}>{formatCurrency(item.quantity * item.currentPrice, settings.currency, settings.locale)}</AppText>
            </View>
            <View style={styles.metaGrid}>
              <Meta label="Quantidade" value={String(item.quantity)} />
              <Meta label="Preço médio" value={formatCurrency(item.averagePrice, settings.currency, settings.locale)} />
              <Meta label="Preço atual" value={formatCurrency(item.currentPrice, settings.currency, settings.locale)} />
              <Meta label="Rentab." value={formatPercent(((item.currentPrice - item.averagePrice) / item.averagePrice) * 100)} />
            </View>
            <View style={{ flexDirection: 'row', gap: 12, marginTop: 14 }}>
              <Pressable onPress={() => router.push(`/asset/new?id=${item.id}`)}>
                <AppText style={{ color: theme.primary, fontWeight: '800' }}>Editar</AppText>
              </Pressable>
              <Pressable onPress={() => void handleDelete(item.id)}>
                <AppText style={{ color: theme.danger, fontWeight: '800' }}>Excluir</AppText>
              </Pressable>
            </View>
          </GlassCard>
          </Pressable>
        )}
      />
    </AppBackground>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  const settings = useAppStore((state) => state.settings);
  const theme = useAppTheme(settings.themeMode);

  return (
    <View style={styles.metaItem}>
      <AppText variant="caption" style={{ color: theme.muted }}>{label}</AppText>
      <AppText style={{ marginTop: 4 }}>{value}</AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    paddingBottom: 28,
    gap: 12,
  },
  title: {
    marginTop: 28,
  },
  card: {
    marginTop: 8,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 16,
  },
  left: {
    flex: 1,
  },
  metaGrid: {
    marginTop: 16,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  metaItem: {
    width: '48%',
  },
});
