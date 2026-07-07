import * as LocalAuthentication from 'expo-local-authentication';
import * as SecureStore from 'expo-secure-store';

import { SECURITY_KEYS } from '@/constants';
import { hashText } from './crypto';

export async function isBiometricAvailable(): Promise<boolean> {
  const compatible = await LocalAuthentication.hasHardwareAsync();
  const enrolled = await LocalAuthentication.isEnrolledAsync();

  return compatible && enrolled;
}

export async function setPin(pin: string): Promise<string> {
  const hash = await hashText(pin);
  await SecureStore.setItemAsync(SECURITY_KEYS.pinHash, hash);
  return hash;
}

export async function clearPin(): Promise<void> {
  await SecureStore.deleteItemAsync(SECURITY_KEYS.pinHash);
}

export async function getPinHash(): Promise<string | null> {
  return SecureStore.getItemAsync(SECURITY_KEYS.pinHash);
}

export async function verifyPin(pin: string): Promise<boolean> {
  const storedHash = await getPinHash();
  if (!storedHash) {
    return true;
  }

  const hash = await hashText(pin);
  return hash === storedHash;
}

export async function authenticateBiometric(reason = 'Desbloqueie o app'): Promise<boolean> {
  const compatible = await isBiometricAvailable();
  if (!compatible) {
    return false;
  }

  const result = await LocalAuthentication.authenticateAsync({
    promptMessage: reason,
    fallbackLabel: 'Usar PIN',
    cancelLabel: 'Cancelar',
    disableDeviceFallback: false,
  });

  return result.success;
}
