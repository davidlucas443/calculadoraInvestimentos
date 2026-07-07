import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { Controller, useForm } from 'react-hook-form';

import { ActionButton } from '@/components/ActionButton';
import { GlassCard } from '@/components/GlassCard';
import { SectionHeader } from '@/components/SectionHeader';
import { ScreenContainer } from '@/components/ScreenContainer';
import {
  calculateAveragePrice,
  calculateCdiProjection,
  calculateCompoundInterest,
  calculateDividendYield,
  calculateFireTarget,
  calculateFuturePatrimony,
  calculateIpcaProjection,
  calculateRentability,
} from '@/services/calculators';
import { useAppStore } from '@/store/useAppStore';
import { useAppTheme } from '@/theme';
import { formatCurrency, formatPercent } from '@/utils/format';

type CalculatorName = 'cdi' | 'ipca' | 'juros' | 'aporte' | 'dy' | 'rent' | 'medio' | 'future' | 'fire';

type FormValues = {
  principal: string;
  monthlyContribution: string;
  rate: string;
  months: string;
  invested: string;
  dividends: string;
  quantity: string;
  annualExpenses: string;
};

export function CalculatorsScreen() {
  const [selected, setSelected] = useState<CalculatorName>('juros');
  const settings = useAppStore((state) => state.settings);
  const theme = useAppTheme(settings.themeMode);
  const { control, watch } = useForm<FormValues>({
    defaultValues: {
      principal: '10000',
      monthlyContribution: '1000',
      rate: '0.85',
      months: '24',
      invested: '50000',
      dividends: '4200',
      quantity: '100',
      annualExpenses: '72000',
    },
  });

  const values = watch();
  const principal = Number(values.principal || 0);
  const monthlyContribution = Number(values.monthlyContribution || 0);
  const rate = Number(values.rate || 0);
  const months = Number(values.months || 0);
  const invested = Number(values.invested || 0);
  const dividends = Number(values.dividends || 0);
  const quantity = Number(values.quantity || 0);
  const annualExpenses = Number(values.annualExpenses || 0);

  const result = useMemo(() => {
    switch (selected) {
      case 'cdi':
        return formatCurrency(calculateCdiProjection({ investedValue: principal, annualCdiRate: rate, cdiPercent: 100, months }), settings.currency, settings.locale);
      case 'ipca':
        return formatCurrency(calculateIpcaProjection({ investedValue: principal, annualRate: rate, months }), settings.currency, settings.locale);
      case 'juros':
        return formatCurrency(calculateCompoundInterest({ principal, monthlyContribution, monthlyRate: rate, months }).futureValue, settings.currency, settings.locale);
      case 'aporte':
        return formatCurrency(calculateFuturePatrimony({ currentValue: principal, monthlyContribution, annualRate: rate, years: months / 12 }), settings.currency, settings.locale);
      case 'dy':
        return formatPercent(calculateDividendYield({ annualDividends: dividends, investedValue: invested }));
      case 'rent': {
        const value = calculateRentability({ investedValue: invested, currentValue: principal });
        return `${formatCurrency(value.value, settings.currency, settings.locale)} (${formatPercent(value.percent)})`;
      }
      case 'medio':
        return formatCurrency(calculateAveragePrice({ totalValue: principal, quantity }), settings.currency, settings.locale);
      case 'future':
        return formatCurrency(calculateFuturePatrimony({ currentValue: principal, monthlyContribution, annualRate: rate, years: months / 12 }), settings.currency, settings.locale);
      case 'fire':
        return formatCurrency(calculateFireTarget({ annualExpenses, safeWithdrawalRate: rate }), settings.currency, settings.locale);
      default:
        return '';
    }
  }, [annualExpenses, dividends, invested, months, monthlyContribution, principal, quantity, rate, selected, settings.currency, settings.locale]);

  return (
    <ScreenContainer scroll={false}>
      <SectionHeader title="Calculadoras" subtitle="Ferramentas financeiras offline para decisões rápidas e precisas." />
      <ScrollView contentContainerStyle={styles.selectorRow} horizontal showsHorizontalScrollIndicator={false}>
        {[
          ['juros', 'Juros compostos'],
          ['cdi', 'CDI'],
          ['ipca', 'IPCA'],
          ['aporte', 'Aporte mensal'],
          ['dy', 'Dividend Yield'],
          ['rent', 'Rentabilidade'],
          ['medio', 'Preço médio'],
          ['future', 'Patrimônio futuro'],
          ['fire', 'FIRE'],
        ].map(([key, label]) => (
          <Pressable key={key} onPress={() => setSelected(key as CalculatorName)} style={[styles.pill, { borderColor: selected === key ? theme.primary : theme.border, backgroundColor: selected === key ? theme.primary : theme.surface }]}>
            <Text style={{ color: selected === key ? '#04111f' : theme.text, fontWeight: '800' }}>{label}</Text>
          </Pressable>
        ))}
      </ScrollView>

      <GlassCard>
        <Text style={{ color: theme.text, fontWeight: '800', marginBottom: 12 }}>Entradas</Text>
        <View style={{ gap: 12 }}>
          {selected !== 'dy' && selected !== 'rent' && selected !== 'medio' && selected !== 'fire' ? (
            <Field control={control} name="principal" label="Valor inicial" themeColor={theme.text} />
          ) : null}
          {selected === 'juros' || selected === 'aporte' || selected === 'future' ? <Field control={control} name="monthlyContribution" label="Aporte mensal" themeColor={theme.text} /> : null}
          <Field control={control} name="rate" label={selected === 'fire' ? 'Taxa segura (%)' : 'Taxa (%)'} themeColor={theme.text} />
          {selected !== 'dy' && selected !== 'rent' && selected !== 'medio' && selected !== 'fire' ? <Field control={control} name="months" label="Meses" themeColor={theme.text} /> : null}
          {selected === 'dy' || selected === 'rent' ? <Field control={control} name="invested" label="Valor investido" themeColor={theme.text} /> : null}
          {selected === 'dy' ? <Field control={control} name="dividends" label="Dividendos anuais" themeColor={theme.text} /> : null}
          {selected === 'medio' ? <Field control={control} name="quantity" label="Quantidade" themeColor={theme.text} /> : null}
          {selected === 'fire' ? <Field control={control} name="annualExpenses" label="Despesas anuais" themeColor={theme.text} /> : null}
        </View>
      </GlassCard>

      <GlassCard>
        <Text style={{ color: theme.muted, fontWeight: '700' }}>Resultado</Text>
        <Text style={{ color: theme.text, fontSize: 28, fontWeight: '900', marginTop: 8 }}>{result || '—'}</Text>
      </GlassCard>
    </ScreenContainer>
  );
}

function Field({ control, name, label, themeColor }: { control: any; name: keyof FormValues; label: string; themeColor: string }) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field: { onChange, value } }) => (
        <View>
          <Text style={{ color: themeColor, marginBottom: 6, fontWeight: '700' }}>{label}</Text>
          <TextInput
            value={value}
            onChangeText={onChange}
            keyboardType="numeric"
            style={{ color: themeColor, borderWidth: 1, borderColor: 'rgba(255,255,255,0.12)', borderRadius: 16, paddingHorizontal: 14, paddingVertical: 12 }}
          />
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  selectorRow: {
    gap: 10,
    paddingRight: 8,
    marginBottom: 8,
  },
  pill: {
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 999,
    borderWidth: 1,
  },
});
