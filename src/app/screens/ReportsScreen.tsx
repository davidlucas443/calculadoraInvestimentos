import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { ActionButton } from '@/components/ActionButton';
import { GlassCard } from '@/components/GlassCard';
import { SectionHeader } from '@/components/SectionHeader';
import { ScreenContainer } from '@/components/ScreenContainer';
import { useDashboard } from '@/hooks/useDashboard';
import { useAppStore } from '@/store/useAppStore';
import { useAppTheme } from '@/theme';
import { exportSnapshotToCsv, exportSnapshotToExcel, exportSnapshotToJson, exportSnapshotToPdf } from '@/services/export/exportService';

export function ReportsScreen() {
  const { data } = useDashboard();
  const settings = useAppStore((state) => state.settings);
  const theme = useAppTheme(settings.themeMode);
  const [status, setStatus] = useState('');

  async function handleExport(action: () => Promise<string>): Promise<void> {
    if (!data) return;
    setStatus('Gerando arquivo...');
    await action();
    setStatus('Exportação concluída.');
  }

  return (
    <ScreenContainer>
      <SectionHeader title="Relatórios" subtitle="Exporte dados resumidos para PDF, Excel, CSV e JSON." />
      <GlassCard>
        <Text style={[styles.title, { color: theme.text }]}>Resumo atual</Text>
        <Text style={[styles.subtitle, { color: theme.muted }]}>{status || 'Todos os dados são gerados localmente.'}</Text>
      </GlassCard>
      <View style={styles.actions}>
        <ActionButton label="Exportar PDF" onPress={() => handleExport(() => exportSnapshotToPdf(data!))} />
        <ActionButton label="Exportar Excel" onPress={() => handleExport(() => exportSnapshotToExcel(data!))} variant="secondary" />
        <ActionButton label="Exportar CSV" onPress={() => handleExport(() => exportSnapshotToCsv(data!))} variant="secondary" />
        <ActionButton label="Exportar JSON" onPress={() => handleExport(() => exportSnapshotToJson(data!))} variant="ghost" />
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 18,
    fontWeight: '800',
  },
  subtitle: {
    marginTop: 8,
    fontSize: 13,
    lineHeight: 19,
  },
  actions: {
    gap: 12,
  },
});
