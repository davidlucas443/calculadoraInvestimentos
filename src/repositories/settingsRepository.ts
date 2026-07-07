import { STORAGE_KEYS } from '@/constants';
import { AppSettings } from '@/types/domain';
import { localStore } from '@/services/storage/localStore';

const defaultSettings: AppSettings = {
  themeMode: 'dark',
  currency: 'BRL',
  locale: 'pt-BR',
  biometricEnabled: false,
  pinEnabled: false,
  pinHash: null,
};

export async function getSettings(): Promise<AppSettings> {
  const settings = localStore.getJSON<AppSettings>(STORAGE_KEYS.settings, defaultSettings);
  return { ...defaultSettings, ...settings };
}

export async function saveSettings(settings: AppSettings): Promise<void> {
  localStore.setJSON(STORAGE_KEYS.settings, settings);
}

export async function patchSettings(partial: Partial<AppSettings>): Promise<AppSettings> {
  const current = await getSettings();
  const next = { ...current, ...partial };
  await saveSettings(next);
  return next;
}
