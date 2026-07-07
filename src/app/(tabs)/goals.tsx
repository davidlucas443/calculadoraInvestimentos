import { Alert, FlatList, Pressable, RefreshControl, StyleSheet, View } from 'react-native';
import { router } from 'expo-router';
import { useQueryClient } from '@tanstack/react-query';

import { AppBackground } from '@/components/AppBackground';
import { AppText } from '@/components/AppText';
import { EmptyState } from '@/components/EmptyState';
import { GlassCard } from '@/components/GlassCard';
import { SectionHeader } from '@/components/SectionHeader';
import { useGoals } from '@/hooks/useGoals';
import { useAppStore } from '@/store/useAppStore';
import { useAppTheme } from '@/theme';
import { formatCurrency, formatPercent } from '@/utils/format';
import { deleteGoal } from '@/repositories/goalsRepository';

export default function GoalsScreen() {
  const goals = useGoals();
  const queryClient = useQueryClient();
  const settings = useAppStore((state) => state.settings);
  const theme = useAppTheme(settings.themeMode);

  async function handleDelete(id: string): Promise<void> {
    Alert.alert('Excluir meta', 'Deseja remover esta meta?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Excluir',
        style: 'destructive',
        onPress: async () => {
          await deleteGoal(id);
          await queryClient.invalidateQueries({ queryKey: ['dashboard'] });
          await goals.refetch();
        },
      },
    ]);
  }

  return (
    <AppBackground>
      <FlatList
        data={goals.data ?? []}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.container}
        refreshControl={<RefreshControl refreshing={goals.isFetching} onRefresh={goals.refetch} tintColor={theme.primary} />}
        ListHeaderComponent={
          <View>
            <AppText variant="title" style={styles.title}>Metas</AppText>
            <AppText style={{ color: theme.muted, marginTop: 6 }}>Objetivos financeiros com progresso visual e estimativa automática.</AppText>
            <SectionHeader title="Metas em andamento" subtitle="Progresso, prazo e estimativa" actionLabel="Nova meta" onActionPress={() => router.push('/goal/new')} />
          </View>
        }
        ListEmptyComponent={<EmptyState title="Sem metas" description="Crie objetivos como casa, carro, reserva e aposentadoria." />}
        renderItem={({ item }) => {
          const progress = (item.currentValue / item.targetValue) * 100;

          return (
            <Pressable onPress={() => router.push(`/goal/${item.id}`)}>
              <GlassCard style={styles.card}>
                <View style={styles.row}>
                  <View style={styles.left}>
                    <AppText variant="heading">{item.name}</AppText>
                    <AppText style={{ color: theme.muted, marginTop: 4 }}>{item.description}</AppText>
                  </View>
                  <AppText style={{ color: theme.primary, fontWeight: '800' }}>{formatPercent(progress)}</AppText>
                </View>
                <View style={styles.progressTrack}>
                  <View style={[styles.progressBar, { width: `${Math.min(progress, 100)}%`, backgroundColor: item.color }]} />
                </View>
                <View style={styles.metaGrid}>
                  <Meta label="Atual" value={formatCurrency(item.currentValue, settings.currency, settings.locale)} />
                  <Meta label="Alvo" value={formatCurrency(item.targetValue, settings.currency, settings.locale)} />
                  <Meta label="Prazo" value={new Intl.DateTimeFormat(settings.locale, { month: 'short', year: 'numeric' }).format(new Date(item.dueDate))} />
                  <Meta label="Taxa estimada" value={`${item.projectedRate.toFixed(1)}% a.a.`} />
                </View>
                <View style={{ flexDirection: 'row', gap: 12, marginTop: 14 }}>
                  <Pressable onPress={() => router.push(`/goal/${item.id}`)}>
                    <AppText style={{ color: theme.primary, fontWeight: '800' }}>Editar</AppText>
                  </Pressable>
                  <Pressable onPress={() => void handleDelete(item.id)}>
                    <AppText style={{ color: theme.danger, fontWeight: '800' }}>Excluir</AppText>
                  </Pressable>
                </View>
              </GlassCard>
            </Pressable>
          );
        }}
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
  },
  title: {
    marginTop: 28,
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
  progressTrack: {
    height: 10,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.08)',
    marginTop: 16,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    borderRadius: 999,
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
