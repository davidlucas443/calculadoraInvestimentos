import { PropsWithChildren, useEffect, useMemo } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

import { useAppBootstrap } from '@/hooks/useAppBootstrap';
import { useAppStore } from '@/store/useAppStore';
import { useAppTheme } from '@/theme';
import { APP_NAME } from '@/constants';
import { LockScreen } from '@/components/LockScreen';
import { AppBackground } from '@/components/AppBackground';
import { Text } from 'react-native';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnMount: false,
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

function BootScreen() {
  const themeMode = useAppStore((state) => state.settings.themeMode);
  const theme = useAppTheme(themeMode);

  return (
    <AppBackground>
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 }}>
        <Text style={{ color: theme.text, fontSize: 32, fontWeight: '800', marginBottom: 12 }}>{APP_NAME}</Text>
        <ActivityIndicator color={theme.primary} />
        <Text style={{ color: theme.muted, marginTop: 12 }}>Preparando dados locais...</Text>
      </View>
    </AppBackground>
  );
}

export function AppProviders({ children }: PropsWithChildren) {
  const { ready } = useAppBootstrap();
  const locked = useAppStore((state) => state.locked);
  const settings = useAppStore((state) => state.settings);
  const theme = useAppTheme(settings.themeMode);

  useEffect(() => {
    // This component exists to keep the hook active and theme-aware.
  }, [theme]);

  const content = useMemo(() => {
    if (!ready) {
      return <BootScreen />;
    }

    if (locked) {
      return <LockScreen />;
    }

    return children;
  }, [children, locked, ready]);

  return <QueryClientProvider client={queryClient}>{content}</QueryClientProvider>;
}
