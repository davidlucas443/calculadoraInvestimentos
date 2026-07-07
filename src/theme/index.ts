import { useMemo } from 'react';
import { useColorScheme } from 'react-native';

import { ThemeMode } from '@/types/domain';
import { darkTheme, lightTheme } from './colors';
import { radius, spacing, typography } from './layout';

export type AppTheme = typeof darkTheme & {
  spacing: typeof spacing;
  radius: typeof radius;
  typography: typeof typography;
};

export function useAppTheme(mode: ThemeMode = 'system'): AppTheme {
  const systemScheme = useColorScheme();

  return useMemo(() => {
    const effectiveMode = mode === 'system' ? systemScheme ?? 'dark' : mode;
    const palette = effectiveMode === 'light' ? lightTheme : darkTheme;

    return {
      ...palette,
      spacing,
      radius,
      typography,
    };
  }, [mode, systemScheme]);
}
