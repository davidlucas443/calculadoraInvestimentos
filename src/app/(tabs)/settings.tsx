import { useState } from 'react';
import { Alert, FlatList, Pressable, StyleSheet, Switch, View } from 'react-native';

import { AppBackground } from '@/components/AppBackground';
import { AppText } from '@/components/AppText';
import { GlassCard } from '@/components/GlassCard';
import { SectionHeader } from '@/components/SectionHeader';
import { useSecurity } from '@/hooks/useSecurity';
import { useAppStore } from '@/store/useAppStore';
import { useAppTheme } from '@/theme';
import { patchSettings } from '@/repositories/settingsRepository';

const themeOptions = ['dark', 'light', 'system'] as const;

export default function SettingsScreen() {
  const settings = useAppStore((state) => state.settings);
  const patchAppSettings = useAppStore((state) => state.patchSettings);
  const theme = useAppTheme(settings.themeMode);
  const { enablePin, disablePin } = useSecurity();
  const [pinInput, setPinInput] = useState('');

  async function setThemeMode(mode: (typeof themeOptions)[number]) {
    const next = await patchSettings({ themeMode: mode });
    patchAppSettings(next);
  }

  return (
    <AppBackground>
      <FlatList
        data={themeOptions}
        keyExtractor={(item) => item}
        contentContainerStyle={styles.container}
        ListHeaderComponent={
          <View>
            <AppText variant="title" style={styles.title}>Configurações</AppText>
            <AppText style={{ color: theme.muted, marginTop: 6 }}>Tema, segurança, backup e preferências do app.</AppText>
            <SectionHeader title="Preferências" subtitle="Ajustes locais do aplicativo" />
          </View>
        }
        renderItem={({ item }) => (
          <GlassCard style={styles.card}>
            <View style={styles.row}>
              <View style={styles.left}>
                <AppText variant="heading">Tema {item}</AppText>
                <AppText style={{ color: theme.muted, marginTop: 6 }}>Define a aparência principal do aplicativo.</AppText>
              </View>
              <Pressable onPress={() => setThemeMode(item)} style={({ pressed }) => [styles.button, { backgroundColor: settings.themeMode === item ? theme.primaryDeep : 'rgba(255,255,255,0.08)', opacity: pressed ? 0.86 : 1 }]}>
                <AppText style={styles.buttonText}>{settings.themeMode === item ? 'Ativo' : 'Usar'}</AppText>
              </Pressable>
            </View>
          </GlassCard>
        )}
        ListFooterComponent={
          <>
            <SectionHeader title="Segurança" subtitle="PIN e biometria" />
            <GlassCard style={styles.card}>
              <View style={styles.securityRow}>
                <View style={styles.left}>
                  <AppText variant="heading">Proteção por PIN</AppText>
                  <AppText style={{ color: theme.muted, marginTop: 6 }}>Controle local com verificação offline.</AppText>
                </View>
                <Switch
                  value={settings.pinEnabled}
                  onValueChange={async (value) => {
                    if (!value) {
                      await disablePin();
                      return;
                    }

                    if (!pinInput) {
                      Alert.alert('Defina um PIN', 'Use a área de criação para cadastrar um código antes de ativar.');
                      return;
                    }

                    await enablePin(pinInput);
                  }}
                />
              </View>
              <View style={styles.pinRow}>
                <Pressable onPress={() => Alert.prompt?.('Criar PIN', 'Digite um PIN numérico', (value) => setPinInput(value ?? ''))} style={({ pressed }) => [styles.secondaryButton, { borderColor: theme.border, opacity: pressed ? 0.86 : 1 }]}>
                  <AppText style={{ color: theme.primary, fontWeight: '700' }}>Definir PIN</AppText>
                </Pressable>
              </View>
            </GlassCard>
          </>
        }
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
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 16,
  },
  securityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 16,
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
  secondaryButton: {
    borderWidth: 1,
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 12,
    alignSelf: 'flex-start',
  },
  pinRow: {
    marginTop: 16,
  },
});
