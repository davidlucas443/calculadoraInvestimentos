import { useState } from 'react';
import { Pressable, Switch, Text, TextInput, View } from 'react-native';

import { GlassCard } from '@/components/GlassCard';
import { SectionHeader } from '@/components/SectionHeader';
import { ScreenContainer } from '@/components/ScreenContainer';
import { patchSettings } from '@/repositories/settingsRepository';
import { useAppStore } from '@/store/useAppStore';
import { useAppTheme } from '@/theme';
import { useSecurity } from '@/hooks/useSecurity';
import { ActionButton } from '@/components/ActionButton';
import { clearPin } from '@/services/security/securityService';

export function SettingsScreen() {
  const settings = useAppStore((state) => state.settings);
  const patchAppSettings = useAppStore((state) => state.patchSettings);
  const theme = useAppTheme(settings.themeMode);
  const [pinValue, setPinValue] = useState('');
  const { enablePin, disablePin } = useSecurity();

  async function updateSetting(partial: Partial<typeof settings>): Promise<void> {
    const next = await patchSettings(partial);
    patchAppSettings(next);
  }

  return (
    <ScreenContainer>
      <SectionHeader title="Configurações" subtitle="Tema, moeda, idioma, segurança e backup local." />
      <GlassCard>
        <Text style={{ color: theme.text, fontWeight: '800', marginBottom: 12 }}>Tema</Text>
        <View style={{ flexDirection: 'row', gap: 10, flexWrap: 'wrap' }}>
          {(['light', 'dark', 'system'] as const).map((mode) => (
            <Pressable key={mode} onPress={() => updateSetting({ themeMode: mode })}>
              <Text style={{ color: settings.themeMode === mode ? theme.primary : theme.text }}>{mode}</Text>
            </Pressable>
          ))}
        </View>
      </GlassCard>

      <GlassCard>
        <Text style={{ color: theme.text, fontWeight: '800', marginBottom: 12 }}>Moeda e idioma</Text>
        <View style={{ flexDirection: 'row', gap: 12, flexWrap: 'wrap' }}>
          {(['BRL', 'USD', 'EUR'] as const).map((currency) => (
            <Pressable key={currency} onPress={() => updateSetting({ currency })}>
              <Text style={{ color: settings.currency === currency ? theme.primary : theme.text }}>{currency}</Text>
            </Pressable>
          ))}
        </View>
        <View style={{ height: 12 }} />
        <View style={{ flexDirection: 'row', gap: 12, flexWrap: 'wrap' }}>
          {(['pt-BR', 'en-US'] as const).map((locale) => (
            <Pressable key={locale} onPress={() => updateSetting({ locale })}>
              <Text style={{ color: settings.locale === locale ? theme.primary : theme.text }}>{locale}</Text>
            </Pressable>
          ))}
        </View>
      </GlassCard>

      <GlassCard>
        <Text style={{ color: theme.text, fontWeight: '800', marginBottom: 12 }}>Segurança</Text>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <Text style={{ color: theme.text }}>Biometria</Text>
          <Switch value={settings.biometricEnabled} onValueChange={(value) => updateSetting({ biometricEnabled: value })} />
        </View>
        <View style={{ height: 12 }} />
        <TextInput
          value={pinValue}
          onChangeText={setPinValue}
          placeholder="Novo PIN"
          placeholderTextColor={theme.muted}
          secureTextEntry
          keyboardType="number-pad"
          style={{ color: theme.text, borderWidth: 1, borderColor: theme.border, borderRadius: 16, paddingHorizontal: 14, paddingVertical: 12 }}
        />
        <View style={{ height: 12 }} />
        <View style={{ flexDirection: 'row', gap: 12 }}>
          <ActionButton label="Salvar PIN" onPress={() => enablePin(pinValue)} />
          <ActionButton label="Remover PIN" onPress={() => disablePin()} variant="secondary" />
        </View>
      </GlassCard>
    </ScreenContainer>
  );
}
