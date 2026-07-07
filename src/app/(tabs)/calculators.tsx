import { FlatList, StyleSheet, View } from 'react-native';

import { AppBackground } from '@/components/AppBackground';
import { AppText } from '@/components/AppText';
import { GlassCard } from '@/components/GlassCard';
import { SectionHeader } from '@/components/SectionHeader';

const calculatorItems = [
  'Calculadora CDI',
  'Calculadora IPCA',
  'Juros compostos',
  'Aporte mensal',
  'Dividend yield',
  'Rentabilidade',
  'Preço médio',
  'Patrimônio futuro',
  'FIRE',
];

export default function CalculatorsScreen() {
  return (
    <AppBackground>
      <FlatList
        data={calculatorItems}
        keyExtractor={(item) => item}
        contentContainerStyle={styles.container}
        ListHeaderComponent={
          <View>
            <AppText variant="title" style={styles.title}>Calculadoras</AppText>
            <AppText style={{ color: 'rgba(255,255,255,0.72)', marginTop: 6 }}>Ferramentas úteis para projeções e decisões financeiras.</AppText>
            <SectionHeader title="Ferramentas" subtitle="Cálculos rápidos e offline" />
          </View>
        }
        renderItem={({ item, index }) => (
          <GlassCard style={styles.card}>
            <AppText variant="heading">{item}</AppText>
            <AppText style={{ marginTop: 8, color: 'rgba(255,255,255,0.68)' }}>Módulo #{index + 1} pronto para conectar os formulários React Hook Form.</AppText>
          </GlassCard>
        )}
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
  card: {
    marginTop: 12,
  },
});
