import { useEffect } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { router, useLocalSearchParams } from 'expo-router';

import { ActionButton } from '@/components/ActionButton';
import { GlassCard } from '@/components/GlassCard';
import { ScreenContainer } from '@/components/ScreenContainer';
import { CATEGORIES } from '@/constants';
import { createId } from '@/utils/id';
import { getAssetById, upsertAsset } from '@/repositories/assetsRepository';
import { Asset } from '@/types/domain';
import { useAppStore } from '@/store/useAppStore';
import { useAppTheme } from '@/theme';

type FormValues = {
  name: string;
  ticker: string;
  category: string;
  institution: string;
  quantity: string;
  averagePrice: string;
  currentPrice: string;
  acquiredAt: string;
  feeRate: string;
  liquidity: string;
  notes: string;
};

const defaultValues: FormValues = {
  name: '',
  ticker: '',
  category: 'Acoes',
  institution: '',
  quantity: '0',
  averagePrice: '0',
  currentPrice: '0',
  acquiredAt: new Date().toISOString().slice(0, 10),
  feeRate: '0',
  liquidity: 'Alta',
  notes: '',
};

export function AssetEditorScreen() {
  const params = useLocalSearchParams<{ id?: string }>();
  const settings = useAppStore((state) => state.settings);
  const theme = useAppTheme(settings.themeMode);
  const { control, handleSubmit, reset } = useForm<FormValues>({ defaultValues });

  useEffect(() => {
    if (!params.id) return;
    void (async () => {
      const asset = await getAssetById(params.id!);
      if (asset) {
        reset({
          name: asset.name,
          ticker: asset.ticker,
          category: asset.category,
          institution: asset.institution,
          quantity: String(asset.quantity),
          averagePrice: String(asset.averagePrice),
          currentPrice: String(asset.currentPrice),
          acquiredAt: asset.acquiredAt,
          feeRate: String(asset.feeRate),
          liquidity: asset.liquidity,
          notes: asset.notes,
        });
      }
    })();
  }, [params.id, reset]);

  async function onSubmit(values: FormValues): Promise<void> {
    const asset: Asset = {
      id: params.id ?? createId('asset'),
      name: values.name,
      ticker: values.ticker,
      category: values.category as Asset['category'],
      institution: values.institution,
      quantity: Number(values.quantity),
      averagePrice: Number(values.averagePrice),
      currentPrice: Number(values.currentPrice),
      acquiredAt: values.acquiredAt,
      feeRate: Number(values.feeRate),
      liquidity: values.liquidity,
      notes: values.notes,
      imageUri: null,
    };

    await upsertAsset(asset);
    router.back();
  }

  return (
    <ScreenContainer scroll={false}>
      <ScrollView contentContainerStyle={{ gap: 14, paddingBottom: 32 }} showsVerticalScrollIndicator={false}>
        <GlassCard>
          <Text style={{ color: theme.text, fontSize: 22, fontWeight: '900' }}>Cadastro de ativo</Text>
          <Text style={{ color: theme.muted, marginTop: 6 }}>Registre qualquer investimento com campos livres e persistência local.</Text>
        </GlassCard>
        <View style={{ gap: 12 }}>
          <Field control={control} name="name" label="Nome" />
          <Field control={control} name="ticker" label="Ticker" />
          <PickerField control={control} name="category" label="Categoria" options={CATEGORIES} />
          <Field control={control} name="institution" label="Instituição" />
          <Field control={control} name="quantity" label="Quantidade" keyboardType="numeric" />
          <Field control={control} name="averagePrice" label="Preço médio" keyboardType="numeric" />
          <Field control={control} name="currentPrice" label="Preço atual" keyboardType="numeric" />
          <Field control={control} name="acquiredAt" label="Data" />
          <Field control={control} name="feeRate" label="Taxa" keyboardType="numeric" />
          <Field control={control} name="liquidity" label="Liquidez" />
          <Field control={control} name="notes" label="Observações" multiline />
        </View>
        <ActionButton label="Salvar ativo" onPress={handleSubmit(onSubmit)} />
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

function PickerField({ control, name, label, options }: { control: any; name: keyof FormValues; label: string; options: string[] }) {
  const settings = useAppStore((state) => state.settings);
  const theme = useAppTheme(settings.themeMode);

  return (
    <Controller
      control={control}
      name={name}
      render={({ field: { onChange, value } }) => (
        <GlassCard>
          <Text style={{ color: theme.text, marginBottom: 6, fontWeight: '800' }}>{label}</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 10 }}>
            {options.map((option) => (
              <Pressable key={option} onPress={() => onChange(option)}>
                <Text style={{ color: value === option ? theme.primary : theme.text, fontWeight: '800' }}>{option}</Text>
              </Pressable>
            ))}
          </ScrollView>
        </GlassCard>
      )}
    />
  );
}
