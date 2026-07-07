import { Pressable, StyleSheet, View } from 'react-native';

import { AppBackground } from '@/components/AppBackground';
import { AppText } from '@/components/AppText';
import { GlassCard } from '@/components/GlassCard';
import { SectionHeader } from '@/components/SectionHeader';
import { useDashboard } from '@/hooks/useDashboard';
import { exportSnapshotToCsv, exportSnapshotToExcel, exportSnapshotToJson, exportSnapshotToPdf } from '@/services/export/exportService';
import { useAppStore } from '@/store/useAppStore';
import { useAppTheme } from '@/theme';

const actions = [
  { label: 'Gerar PDF', handler: exportSnapshotToPdf },
  { label: 'Gerar Excel', handler: exportSnapshotToExcel },
  { label: 'Exportar JSON', handler: exportSnapshotToJson },
  { label: 'Exportar CSV', handler: exportSnapshotToCsv },
];

export default function ReportsScreen() {
  const dashboard = useDashboard();
  const settings = useAppStore((state) => state.settings);
  const theme = useAppTheme(settings.themeMode);

  return (
    <AppBackground>
      <View style={styles.container}>
        <AppText variant="title" style={styles.title}>Relatórios</AppText>
        <AppText style={{ color: theme.muted, marginTop: 6 }}>Exportações locais para PDF, Excel, CSV e JSON.</AppText>
        <SectionHeader title="Saídas disponíveis" subtitle="Tudo gerado a partir do banco local" />

        {actions.map((action) => (
          <GlassCard style={styles.card} key={action.label}>
            <View style={styles.row}>
              <View style={styles.left}>
                <AppText variant="heading">{action.label}</AppText>
                <AppText style={{ color: theme.muted, marginTop: 6 }}>Gera um arquivo compartilhável com os indicadores da carteira.</AppText>
              </View>
              <Pressable
                onPress={async () => {
                  if (dashboard.data) {
                    await action.handler(dashboard.data);
                  }
                }}
                style={({ pressed }) => [styles.button, { backgroundColor: theme.primaryDeep, opacity: pressed ? 0.86 : 1 }]}
              >
                <AppText style={styles.buttonText}>Executar</AppText>
              </Pressable>
            </View>
          </GlassCard>
        ))}
      </View>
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
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 14,
  },
  left: {
    flex: 1,
  },
  button: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 16,
  },
  buttonText: {
    color: '#ffffff',
    fontWeight: '800',
  },
});
