/**
 * Runtime Environment and Extension Helper Service
 */

export class ExtensionRuntimeService {
  public isExtension(): boolean {
    return (
      typeof window !== 'undefined' &&
      typeof chrome !== 'undefined' &&
      !!chrome.runtime &&
      !!chrome.runtime.id
    );
  }

  public getExtensionVersion(): string {
    if (this.isExtension() && chrome.runtime.getManifest) {
      return chrome.runtime.getManifest().version;
    }
    return '1.0.0-web';
  }

  public getExtensionURL(path = ''): string {
    if (this.isExtension() && chrome.runtime.getURL) {
      return chrome.runtime.getURL(path);
    }
    return window.location.origin + '/' + path;
  }

  public openIDEInNewTab(): void {
    if (this.isExtension() && chrome.tabs) {
      chrome.tabs.create({ url: chrome.runtime.getURL('index.html') });
    } else {
      window.open(window.location.origin, '_blank');
    }
  }

  public async getStorageUsage(): Promise<{ usedMb: string; formatted: string }> {
    if (navigator.storage && navigator.storage.estimate) {
      const estimate = await navigator.storage.estimate();
      const bytes = estimate.usage || 0;
      const mb = (bytes / (1024 * 1024)).toFixed(2);
      return { usedMb: mb, formatted: `${mb} MB` };
    }
    return { usedMb: '0.00', formatted: '0 KB' };
  }
}

export const runtimeService = new ExtensionRuntimeService();
