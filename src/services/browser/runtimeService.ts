/**
 * Runtime Environment and Extension Helper Service
 */
import { getBrowserApi, hasExtensionRuntime } from './browserApi';

export class ExtensionRuntimeService {
  public isExtension(): boolean {
    return hasExtensionRuntime();
  }

  public getExtensionVersion(): string {
    const api = getBrowserApi();
    if (this.isExtension() && api?.runtime?.getManifest) {
      return api.runtime.getManifest().version || '1.0.0';
    }
    return '1.0.0-web';
  }

  public getExtensionURL(path = ''): string {
    const api = getBrowserApi();
    if (this.isExtension() && api?.runtime?.getURL) {
      return api.runtime.getURL(path);
    }
    return window.location.origin + '/' + path;
  }

  public openIDEInNewTab(): void {
    const api = getBrowserApi();
    if (this.isExtension() && api?.tabs?.create && api.runtime?.getURL) {
      api.tabs.create({ url: api.runtime.getURL('index.html') });
      return;
    }

    window.open(window.location.origin, '_blank');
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
