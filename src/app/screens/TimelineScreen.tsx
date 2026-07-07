import { FlatList, Text } from 'react-native';

import { ScreenContainer } from '@/components/ScreenContainer';
import { SectionHeader } from '@/components/SectionHeader';
import { TimelineItem } from '@/components/TimelineItem';
import { useTransactions } from '@/hooks/useTransactions';
import { useAppStore } from '@/store/useAppStore';
import { useAppTheme } from '@/theme';

export function TimelineScreen() {
  const { data } = useTransactions();
  const settings = useAppStore((state) => state.settings);
  const theme = useAppTheme(settings.themeMode);

  return (
    <ScreenContainer>
      <SectionHeader title="Histórico" subtitle="Compras, vendas, proventos, aportes e resgates em uma linha do tempo única." />
      <FlatList
        data={data ?? []}
        scrollEnabled={false}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <TimelineItem item={item} />}
        ListEmptyComponent={<Text style={{ color: theme.muted }}>Sem movimentações registradas.</Text>}
      />
    </ScreenContainer>
  );
}
