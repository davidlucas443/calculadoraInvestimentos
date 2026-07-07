import { Pressable, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';

import { useAppStore } from '@/store/useAppStore';
import { useAppTheme } from '@/theme';

export function SessionActions() {
  const themeMode = useAppStore((state) => state.settings.themeMode);
  const theme = useAppTheme(themeMode);

  function goHome(): void {
    router.replace('/(tabs)/dashboard');
  }

  return (
    <View style={styles.container}>
      <Pressable onPress={() => router.back()} style={({ pressed }) => [styles.button, { borderColor: theme.border, backgroundColor: theme.surface, opacity: pressed ? 0.78 : 1 }]}>
        <Text style={[styles.label, { color: theme.text }]}>Voltar</Text>
      </Pressable>
      <Pressable onPress={goHome} style={({ pressed }) => [styles.primaryButton, { backgroundColor: theme.primary, opacity: pressed ? 0.84 : 1 }]}>
        <Text style={styles.primaryLabel}>Início</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: 10,
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  button: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 16,
    paddingVertical: 12,
    alignItems: 'center',
  },
  primaryButton: {
    flex: 1,
    borderRadius: 16,
    paddingVertical: 12,
    alignItems: 'center',
  },
  label: {
    fontSize: 14,
    fontWeight: '800',
  },
  primaryLabel: {
    fontSize: 14,
    fontWeight: '800',
    color: '#04111f',
  },
});
