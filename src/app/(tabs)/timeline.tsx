import { FlatList, RefreshControl, StyleSheet } from 'react-native';

import { AppBackground } from '@/components/AppBackground';
import { AppText } from '@/components/AppText';
import { EmptyState } from '@/components/EmptyState';
import { SectionHeader } from '@/components/SectionHeader';
import { TimelineItem } from '@/components/TimelineItem';
import { useTransactions } from '@/hooks/useTransactions';
import { useAppStore } from '@/store/useAppStore';
import { useAppTheme } from '@/theme';

export default function TimelineScreen() {
  const transactions = useTransactions();
  const settings = useAppStore((state) => state.settings);
  const theme = useAppTheme(settings.themeMode);

  return (
    <AppBackground>
      <FlatList
        data={transactions.data ?? []}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.container}
        refreshControl={<RefreshControl refreshing={transactions.isFetching} onRefresh={transactions.refetch} tintColor={theme.primary} />}
        ListHeaderComponent={
          <>
            <AppText variant="title" style={styles.title}>Histórico</AppText>
            <AppText style={{ color: theme.muted, marginTop: 6 }}>Compras, vendas, dividendos e movimentos em uma linha do tempo única.</AppText>
            <SectionHeader title="Timeline completa" subtitle="Movimentos mais recentes primeiro" />
          </>
        }
        ListEmptyComponent={<EmptyState title="Sem movimentos" description="Os registros aparecerão aqui automaticamente." />}
        renderItem={({ item }) => <TimelineItem item={item} />}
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
});
