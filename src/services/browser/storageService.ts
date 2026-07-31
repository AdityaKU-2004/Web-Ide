/**
 * Unified Storage Service for Chrome/Firefox extension and fallback IndexedDB
 */
import { db } from '../db';

export interface StorageAdapter {
  get<T>(key: string, defaultValue: T): Promise<T>;
  set<T>(key: string, value: T): Promise<void>;
  remove(key: string): Promise<void>;
  clear(): Promise<void>;
  getBytesInUse?(): Promise<number>;
}

class ExtensionStorageService implements StorageAdapter {
  private isChromeExtension(): boolean {
    return (
      typeof window !== 'undefined' &&
      typeof chrome !== 'undefined' &&
      !!chrome.storage &&
      !!chrome.storage.local
    );
  }

  async get<T>(key: string, defaultValue: T): Promise<T> {
    if (this.isChromeExtension()) {
      return new Promise((resolve) => {
        chrome.storage.local.get([key], (result) => {
          if (chrome.runtime.lastError || result[key] === undefined) {
            resolve(defaultValue);
          } else {
            resolve(result[key] as T);
          }
        });
      });
    }

    // Fallback to IndexedDB (Dexie)
    try {
      const record = await db.preferences.get(key);
      return record ? (record.value as T) : defaultValue;
    } catch {
      return defaultValue;
    }
  }

  async set<T>(key: string, value: T): Promise<void> {
    if (this.isChromeExtension()) {
      return new Promise((resolve, reject) => {
        chrome.storage.local.set({ [key]: value }, () => {
          if (chrome.runtime.lastError) {
            reject(chrome.runtime.lastError);
          } else {
            resolve();
          }
        });
      });
    }

    // Fallback to IndexedDB
    await db.preferences.put({ key, value });
  }

  async remove(key: string): Promise<void> {
    if (this.isChromeExtension()) {
      return new Promise((resolve) => {
        chrome.storage.local.remove([key], () => resolve());
      });
    }

    await db.preferences.delete(key);
  }

  async clear(): Promise<void> {
    if (this.isChromeExtension()) {
      return new Promise((resolve) => {
        chrome.storage.local.clear(() => resolve());
      });
    }

    await db.preferences.clear();
  }

  async getBytesInUse(): Promise<number> {
    if (this.isChromeExtension() && chrome.storage.local.getBytesInUse) {
      return new Promise((resolve) => {
        chrome.storage.local.getBytesInUse(null, (bytes) => resolve(bytes || 0));
      });
    }

    // Estimate storage usage in web browser
    if (navigator.storage && navigator.storage.estimate) {
      const estimate = await navigator.storage.estimate();
      return estimate.usage || 0;
    }

    return 0;
  }
}

export const storageService = new ExtensionStorageService();
