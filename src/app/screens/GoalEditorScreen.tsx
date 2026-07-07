import { useEffect } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { Controller, useForm } from 'react-hook-form';
import { router, useLocalSearchParams } from 'expo-router';
import { useQueryClient } from '@tanstack/react-query';

import { ActionButton } from '@/components/ActionButton';
import { GlassCard } from '@/components/GlassCard';
import { ScreenContainer } from '@/components/ScreenContainer';
import { createId } from '@/utils/id';
import { getGoalById, upsertGoal } from '@/repositories/goalsRepository';
import { Goal } from '@/types/domain';
import { useAppStore } from '@/store/useAppStore';
import { useAppTheme } from '@/theme';

type FormValues = {
  name: string;
  description: string;
  targetValue: string;
  currentValue: string;
  dueDate: string;
  projectedRate: string;
  color: string;
};

const defaultValues: FormValues = {
  name: '',
  description: '',
  targetValue: '0',
  currentValue: '0',
  dueDate: new Date().toISOString().slice(0, 10),
  projectedRate: '8',
  color: '#22d3ee',
};

export function GoalEditorScreen() {
  const params = useLocalSearchParams<{ id?: string }>();
  const queryClient = useQueryClient();
  const settings = useAppStore((state) => state.settings);
  const theme = useAppTheme(settings.themeMode);
  const { control, handleSubmit, reset } = useForm<FormValues>({ defaultValues });

  useEffect(() => {
    if (!params.id) return;

    void (async () => {
      const goal = await getGoalById(params.id!);
      if (goal) {
        reset({
          name: goal.name,
          description: goal.description,
          targetValue: String(goal.targetValue),
          currentValue: String(goal.currentValue),
          dueDate: goal.dueDate,
          projectedRate: String(goal.projectedRate),
          color: goal.color,
        });
      }
    })();
  }, [params.id, reset]);

  async function onSubmit(values: FormValues): Promise<void> {
    const goal: Goal = {
      id: params.id ?? createId('goal'),
      name: values.name,
      description: values.description,
      targetValue: Number(values.targetValue),
      currentValue: Number(values.currentValue),
      dueDate: values.dueDate,
      projectedRate: Number(values.projectedRate),
      color: values.color,
    };

    await upsertGoal(goal);
    await queryClient.invalidateQueries({ queryKey: ['goals'] });
    await queryClient.invalidateQueries({ queryKey: ['dashboard'] });
    router.back();
  }

  return (
    <ScreenContainer scroll={false}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <GlassCard>
          <Text style={{ color: theme.text, fontSize: 22, fontWeight: '900' }}>Cadastro de meta</Text>
          <Text style={{ color: theme.muted, marginTop: 6 }}>Crie objetivos financeiros com progresso e estimativa automática.</Text>
        </GlassCard>
        <View style={{ gap: 12 }}>
          <Field control={control} name="name" label="Nome" />
          <Field control={control} name="description" label="Descrição" multiline />
          <Field control={control} name="targetValue" label="Valor alvo" keyboardType="numeric" />
          <Field control={control} name="currentValue" label="Valor atual" keyboardType="numeric" />
          <Field control={control} name="dueDate" label="Data prevista" />
          <Field control={control} name="projectedRate" label="Taxa estimada" keyboardType="numeric" />
          <Field control={control} name="color" label="Cor" />
        </View>
        <ActionButton label="Salvar meta" onPress={handleSubmit(onSubmit)} />
      </ScrollView>
    </ScreenContainer>
  );
}

function Field({ control, name, label, keyboardType = 'default', multiline = false }: { control: any; name: keyof FormValues; label: string; keyboardType?: 'default' | 'numeric'; multiline?: boolean }) {
  const settings = useAppStore((state) => state.settings);
  const theme = useAppTheme(settings.themeMode);

  return (
    <Controller
      control={control}
      name={name}
      render={({ field: { onChange, value } }) => (
        <GlassCard>
          <Text style={{ color: theme.text, marginBottom: 6, fontWeight: '800' }}>{label}</Text>
          <TextInput
            value={value}
            onChangeText={onChange}
            keyboardType={keyboardType}
            multiline={multiline}
            style={{ color: theme.text, minHeight: multiline ? 96 : 44 }}
            placeholderTextColor={theme.muted}
          />
        </GlassCard>
      )}
    />
  );
}

const styles = StyleSheet.create({
  content: {
    gap: 14,
    paddingBottom: 32,
  },
});
