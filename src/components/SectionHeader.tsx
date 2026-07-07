import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from './AppText';
import { useAppStore } from '@/store/useAppStore';
import { useAppTheme } from '@/theme';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  actionLabel?: string;
  onActionPress?: () => void;
}

export function SectionHeader({ title, subtitle, actionLabel, onActionPress }: SectionHeaderProps) {
  const themeMode = useAppStore((state) => state.settings.themeMode);
  const theme = useAppTheme(themeMode);

  return (
    <View style={styles.row}>
      <View style={styles.left}>
        <AppText variant="heading">{title}</AppText>
        {subtitle ? <AppText variant="caption" style={{ color: theme.muted, marginTop: 4 }}>{subtitle}</AppText> : null}
      </View>
      {actionLabel ? (
        <Pressable onPress={onActionPress} hitSlop={8} style={({ pressed }) => [styles.action, { borderColor: theme.border, opacity: pressed ? 0.72 : 1 }]}>
          <AppText variant="caption" style={{ color: theme.primary, fontWeight: '700' }}>{actionLabel}</AppText>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 12,
  },
  left: {
    flex: 1,
  },
  action: {
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
  },
});
