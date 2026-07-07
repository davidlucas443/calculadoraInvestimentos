import { useCallback } from 'react';

import { useAppStore } from '@/store/useAppStore';
import { authenticateBiometric, clearPin, setPin, verifyPin } from '@/services/security/securityService';
import { patchSettings } from '@/repositories/settingsRepository';

export function useSecurity() {
  const setLocked = useAppStore((state) => state.setLocked);
  const settings = useAppStore((state) => state.settings);
  const patchAppSettings = useAppStore((state) => state.patchSettings);

  const unlockWithPin = useCallback(
    async (pin: string) => {
      const valid = await verifyPin(pin);
      if (valid) {
        setLocked(false);
      }
      return valid;
    },
    [setLocked]
  );

  const enablePin = useCallback(
    async (pin: string) => {
      const pinHash = await setPin(pin);
      const next = await patchSettings({ pinEnabled: true, pinHash });
      patchAppSettings(next);
      return next;
    },
    [patchAppSettings]
  );

  const disablePin = useCallback(async () => {
    await clearPin();
    const next = await patchSettings({ pinEnabled: false, pinHash: null });
    patchAppSettings(next);
    return next;
  }, [patchAppSettings]);

  const unlockWithBiometric = useCallback(async () => {
    const success = await authenticateBiometric();
    if (success) {
      setLocked(false);
    }
    return success;
  }, [setLocked]);

  return {
    settings,
    unlockWithPin,
    unlockWithBiometric,
    enablePin,
    disablePin,
  };
}
