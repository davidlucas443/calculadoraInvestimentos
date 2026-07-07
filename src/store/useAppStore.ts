import { create } from 'zustand';

import { AppLocale, AppSettings, CurrencyCode, ThemeMode } from '@/types/domain';

interface AppState {
  ready: boolean;
  locked: boolean;
  securityLoading: boolean;
  settings: AppSettings;
  setReady: (ready: boolean) => void;
  setLocked: (locked: boolean) => void;
  setSecurityLoading: (loading: boolean) => void;
  setSettings: (settings: AppSettings) => void;
  patchSettings: (partial: Partial<AppSettings>) => void;
}

export const useAppStore = create<AppState>((set) => ({
  ready: false,
  locked: true,
  securityLoading: false,
  settings: {
    themeMode: 'dark',
    currency: 'BRL',
    locale: 'pt-BR',
    biometricEnabled: false,
    pinEnabled: false,
    pinHash: null,
  },
  setReady: (ready) => set({ ready }),
  setLocked: (locked) => set({ locked }),
  setSecurityLoading: (securityLoading) => set({ securityLoading }),
  setSettings: (settings) => set({ settings }),
  patchSettings: (partial) => set((state) => ({ settings: { ...state.settings, ...partial } })),
}));

export function selectThemeMode(state: AppState): ThemeMode {
  return state.settings.themeMode;
}

export function selectCurrency(state: AppState): CurrencyCode {
  return state.settings.currency;
}

export function selectLocale(state: AppState): AppLocale {
  return state.settings.locale;
}
