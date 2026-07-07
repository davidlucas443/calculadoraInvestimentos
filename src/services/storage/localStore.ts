import { MMKV } from 'react-native-mmkv';

type Primitive = string | number | boolean | null;

interface KeyValueStore {
  getString(key: string): string | undefined;
  set(key: string, value: string): void;
  delete(key: string): void;
}

class MemoryStore implements KeyValueStore {
  private readonly values = new Map<string, string>();

  getString(key: string): string | undefined {
    return this.values.get(key);
  }

  set(key: string, value: string): void {
    this.values.set(key, value);
  }

  delete(key: string): void {
    this.values.delete(key);
  }
}

function createStore(): KeyValueStore {
  try {
    const mmkvModule = require('react-native-mmkv') as { MMKV?: new (options: { id: string }) => KeyValueStore };
    const MMKVClass = mmkvModule.MMKV;

    if (!MMKVClass) {
      throw new Error('MMKV unavailable');
    }

    return new MMKVClass({ id: 'patrimonios-storage' }) as unknown as KeyValueStore;
  } catch {
    return new MemoryStore();
  }
}

const store = createStore();

export const localStore = {
  getString(key: string): string | undefined {
    return store.getString(key);
  },
  getBoolean(key: string, fallback = false): boolean {
    const value = store.getString(key);
    if (value === undefined) return fallback;
    return value === 'true';
  },
  getNumber(key: string, fallback = 0): number {
    const value = store.getString(key);
    if (value === undefined) return fallback;
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : fallback;
  },
  setValue(key: string, value: Primitive): void {
    if (value === null) {
      store.delete(key);
      return;
    }

    store.set(key, String(value));
  },
  setJSON(key: string, value: unknown): void {
    store.set(key, JSON.stringify(value));
  },
  getJSON<T>(key: string, fallback: T): T {
    const value = store.getString(key);
    if (value === undefined) return fallback;

    try {
      return JSON.parse(value) as T;
    } catch {
      return fallback;
    }
  },
  delete(key: string): void {
    store.delete(key);
  },
};
