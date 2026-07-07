import { useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { APP_NAME } from '@/constants';
import { useSecurity } from '@/hooks/useSecurity';
import { useAppStore } from '@/store/useAppStore';
import { useAppTheme } from '@/theme';
import { AppBackground } from './AppBackground';

export function LockScreen() {
  const [pin, setPin] = useState('');
  const [loading, setLoading] = useState(false);
  const themeMode = useAppStore((state) => state.settings.themeMode);
  const settings = useAppStore((state) => state.settings);
  const theme = useAppTheme(themeMode);
  const { unlockWithPin, unlockWithBiometric } = useSecurity();

  async function handleUnlock(): Promise<void> {
    if (!pin) return;
    setLoading(true);
    await unlockWithPin(pin);
    setLoading(false);
  }

  async function handleBiometricUnlock(): Promise<void> {
    setLoading(true);
    await unlockWithBiometric();
    setLoading(false);
  }

  return (
    <AppBackground>
      <View style={styles.container}>
        <Text style={[styles.brand, { color: theme.text }]}>{APP_NAME}</Text>
        <Text style={[styles.title, { color: theme.text }]}>Acesso protegido</Text>
        <Text style={[styles.subtitle, { color: theme.muted }]}>Use PIN ou biometria para liberar seus dados locais.</Text>
        <View style={[styles.inputWrap, { borderColor: theme.border, backgroundColor: theme.surface }]}>
          <TextInput
            value={pin}
            onChangeText={setPin}
            placeholder="Digite seu PIN"
            placeholderTextColor={theme.muted}
            secureTextEntry
            keyboardType="number-pad"
            style={[styles.input, { color: theme.text }]}
          />
        </View>
        <Pressable onPress={handleUnlock} style={[styles.button, { backgroundColor: theme.primary }]}>
          {loading ? <ActivityIndicator color="#04111f" /> : <Text style={styles.buttonLabel}>Desbloquear</Text>}
        </Pressable>
        {settings.biometricEnabled ? (
          <Pressable onPress={handleBiometricUnlock} style={[styles.buttonGhost, { borderColor: theme.border }]}>
            <Text style={[styles.buttonGhostLabel, { color: theme.text }]}>Usar biometria</Text>
          </Pressable>
        ) : null}
      </View>
    </AppBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
    gap: 14,
  },
  brand: {
    fontSize: 14,
    fontWeight: '800',
    letterSpacing: 1.4,
    textTransform: 'uppercase',
  },
  title: {
    fontSize: 34,
    fontWeight: '900',
    letterSpacing: -1,
  },
  subtitle: {
    fontSize: 15,
    lineHeight: 22,
  },
  inputWrap: {
    borderWidth: 1,
    borderRadius: 18,
    overflow: 'hidden',
  },
  input: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    fontSize: 16,
    letterSpacing: 4,
  },
  button: {
    paddingVertical: 16,
    alignItems: 'center',
    borderRadius: 18,
  },
  buttonLabel: {
    color: '#04111f',
    fontSize: 15,
    fontWeight: '800',
  },
  buttonGhost: {
    paddingVertical: 16,
    alignItems: 'center',
    borderRadius: 18,
    borderWidth: 1,
  },
  buttonGhostLabel: {
    fontSize: 15,
    fontWeight: '800',
  },
});
