import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useAppStore } from '@/store/useAppStore';
import { useAppTheme } from '@/theme';

interface ActionButtonProps {
  label: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'ghost';
}

export function ActionButton({ label, onPress, variant = 'primary' }: ActionButtonProps) {
  const themeMode = useAppStore((state) => state.settings.themeMode);
  const theme = useAppTheme(themeMode);

  return (
    <Pressable
      onPress={onPress}
      style={[
        styles.button,
        variant === 'primary' && { backgroundColor: theme.primary },
        variant === 'secondary' && { backgroundColor: theme.surface, borderColor: theme.border, borderWidth: 1 },
        variant === 'ghost' && { backgroundColor: 'transparent', borderColor: theme.border, borderWidth: 1 },
      ]}
    >
      <View>
        <Text style={[styles.label, { color: variant === 'secondary' && themeMode === 'dark' ? theme.text : '#04111f' }]}>{label}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    fontSize: 14,
    fontWeight: '800',
  },
});
