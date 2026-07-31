/**
 * Unified Storage Service for Chrome/Firefox extension and fallback IndexedDB
 */
import { getBrowserApi } from './browserApi';
import { db } from '../db';

export interface StorageAdapter {
  get<T>(key: string, defaultValue: T): Promise<T>;
  set<T>(key: string, value: T): Promise<void>;
  remove(key: string): Promise<void>;
  clear(): Promise<void>;
  getBytesInUse?(): Promise<number>;
}

class ExtensionStorageService implements StorageAdapter {
  private getExtensionStorage() {
    const api = getBrowserApi();
    return api?.storage?.local;
  }

  private isExtensionStorageAvailable(): boolean {
    return Boolean(this.getExtensionStorage());
  }

  async get<T>(key: string, defaultValue: T): Promise<T> {
    const storage = this.getExtensionStorage();
    if (this.isExtensionStorageAvailable() && storage?.get) {
      return new Promise((resolve) => {
        storage.get([key], (result) => {
          const value = result[key];
          if (value === undefined) {
            resolve(defaultValue);
          } else {
            resolve(value as T);
          }
        });
      });
    }

    try {
      const record = await db.preferences.get(key);
      return record ? (record.value as T) : defaultValue;
    } catch {
      return defaultValue;
    }
  }

  async set<T>(key: string, value: T): Promise<void> {
    const storage = this.getExtensionStorage();
    if (this.isExtensionStorageAvailable() && storage?.set) {
      return new Promise((resolve, reject) => {
        storage.set({ [key]: value }, () => {
          const runtime = getBrowserApi()?.runtime;
          if (runtime?.lastError || runtime?.getLastError?.()) {
            reject(runtime?.getLastError?.() ?? { message: 'Storage write failed' });
          } else {
            resolve();
          }
        });
      });
    }

    await db.preferences.put({ key, value });
  }

  async remove(key: string): Promise<void> {
    const storage = this.getExtensionStorage();
    if (this.isExtensionStorageAvailable() && storage?.remove) {
      return new Promise((resolve) => {
        storage.remove([key], () => resolve());
      });
    }

    await db.preferences.delete(key);
  }

  async clear(): Promise<void> {
    const storage = this.getExtensionStorage();
    if (this.isExtensionStorageAvailable() && storage?.clear) {
      return new Promise((resolve) => {
        storage.clear(() => resolve());
      });
    }

    await db.preferences.clear();
  }

  async getBytesInUse(): Promise<number> {
    const storage = this.getExtensionStorage();
    if (this.isExtensionStorageAvailable() && storage?.getBytesInUse) {
      return new Promise((resolve) => {
        storage.getBytesInUse(null, (bytes) => resolve(bytes || 0));
      });
    }

    if (navigator.storage && navigator.storage.estimate) {
      const estimate = await navigator.storage.estimate();
      return estimate.usage || 0;
    }

    return 0;
  }
}

export const storageService = new ExtensionStorageService();
