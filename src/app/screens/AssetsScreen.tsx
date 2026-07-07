import { useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';

import { AssetRow } from '@/components/AssetRow';
import { Chip } from '@/components/Chip';
import { SectionHeader } from '@/components/SectionHeader';
import { ScreenContainer } from '@/components/ScreenContainer';
import { CATEGORIES } from '@/constants';
import { usePortfolio } from '@/hooks/usePortfolio';
import { useAppStore } from '@/store/useAppStore';
import { useAppTheme } from '@/theme';
import { formatCurrency } from '@/utils/format';

export function AssetsScreen() {
  const [category, setCategory] = useState<string>('Todos');
  const { data } = usePortfolio();
  const settings = useAppStore((state) => state.settings);
  const theme = useAppTheme(settings.themeMode);

  const assets = useMemo(() => {
    const all = data?.assets ?? [];
    if (category === 'Todos') return all;
    return all.filter((asset) => asset.category === category);
  }, [category, data?.assets]);

  const total = assets.reduce((accumulator, asset) => accumulator + asset.quantity * asset.currentPrice, 0);

  return (
    <ScreenContainer>
      <View style={styles.headerWrap}>
        <SectionHeader title="Ativos" subtitle="Cadastre qualquer investimento e acompanhe o valor em tempo real." actionLabel="Novo ativo" onActionPress={() => router.push('/asset/new')} />
        <Text style={[styles.total, { color: theme.text }]}>{formatCurrency(total, settings.currency, settings.locale)}</Text>
      </View>

      <FlatList
        data={['Todos', ...CATEGORIES]}
        horizontal
        keyExtractor={(item) => item}
        renderItem={({ item }) => <Chip label={item} active={item === category} onPress={() => setCategory(item)} />}
        ItemSeparatorComponent={() => <View style={{ width: 10 }} />}
        showsHorizontalScrollIndicator={false}
      />

      <FlatList
        data={assets}
        scrollEnabled={false}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <AssetRow asset={item} onPress={() => router.push(`/asset/${item.id}`)} />}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={[styles.emptyTitle, { color: theme.text }]}>Nenhum ativo encontrado.</Text>
            <Text style={[styles.emptySubtitle, { color: theme.muted }]}>Tente trocar o filtro ou crie o primeiro registro.</Text>
          </View>
        }
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  headerWrap: {
    gap: 8,
  },
  total: {
    fontSize: 26,
    fontWeight: '900',
    letterSpacing: -0.8,
  },
  emptyState: {
    paddingVertical: 24,
    alignItems: 'center',
    gap: 8,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '800',
  },
  emptySubtitle: {
    fontSize: 13,
    textAlign: 'center',
  },
});
