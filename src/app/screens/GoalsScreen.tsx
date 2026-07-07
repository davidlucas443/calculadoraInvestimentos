import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';

import { GoalCard } from '@/components/GoalCard';
import { SectionHeader } from '@/components/SectionHeader';
import { ScreenContainer } from '@/components/ScreenContainer';
import { useGoals } from '@/hooks/useGoals';
import { useAppStore } from '@/store/useAppStore';
import { useAppTheme } from '@/theme';

export function GoalsScreen() {
  const { data } = useGoals();
  const settings = useAppStore((state) => state.settings);
  const theme = useAppTheme(settings.themeMode);

  return (
    <ScreenContainer>
      <SectionHeader title="Metas" subtitle="Objetivos com acompanhamento de progresso e estimativa automática." actionLabel="Nova meta" onActionPress={() => router.push('/goal/new')} />
      <FlatList data={data ?? []} scrollEnabled={false} keyExtractor={(item) => item.id} renderItem={({ item }) => <GoalCard goal={item} />} ListEmptyComponent={<Text style={{ color: theme.muted }}>Nenhuma meta criada.</Text>} />
    </ScreenContainer>
  );
}
