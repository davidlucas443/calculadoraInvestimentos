import { useEffect, useState } from 'react';

import { getSettings, saveSettings } from '@/repositories/settingsRepository';
import { getPinHash } from '@/services/security/securityService';
import { getDatabase } from '@/database/client';
import { useAppStore } from '@/store/useAppStore';

export function useAppBootstrap(): { ready: boolean } {
  const [ready, setReady] = useState(false);
  const setAppReady = useAppStore((state) => state.setReady);
  const setLocked = useAppStore((state) => state.setLocked);
  const setSettings = useAppStore((state) => state.setSettings);

  useEffect(() => {
    let mounted = true;

    async function bootstrap(): Promise<void> {
      await getDatabase();
      const settings = await getSettings();
      const pinHash = await getPinHash();
      const mergedSettings = { ...settings, pinHash };

      if (!mounted) {
        return;
      }

      setSettings(mergedSettings);
      setLocked(Boolean(mergedSettings.pinEnabled && mergedSettings.pinHash));
      await saveSettings(mergedSettings);
      setAppReady(true);
      setReady(true);
    }

    void bootstrap();

    return () => {
      mounted = false;
    };
  }, [setAppReady, setLocked, setSettings]);

  return { ready };
}
