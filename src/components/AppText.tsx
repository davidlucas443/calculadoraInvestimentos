import { Text, TextProps } from 'react-native';

import { useAppStore } from '@/store/useAppStore';
import { useAppTheme } from '@/theme';

interface AppTextProps extends TextProps {
  variant?: 'title' | 'heading' | 'body' | 'caption' | 'metric';
}

export function AppText({ variant = 'body', style, ...props }: AppTextProps) {
  const themeMode = useAppStore((state) => state.settings.themeMode);
  const theme = useAppTheme(themeMode);

  const textStyles = {
    title: { fontSize: theme.typography.title, fontWeight: '800' as const },
    heading: { fontSize: theme.typography.heading, fontWeight: '700' as const },
    body: { fontSize: theme.typography.body, fontWeight: '500' as const },
    caption: { fontSize: theme.typography.caption, fontWeight: '500' as const },
    metric: { fontSize: 26, fontWeight: '800' as const },
  }[variant];

  return <Text {...props} style={[{ color: theme.text }, textStyles, style]} />;
}
