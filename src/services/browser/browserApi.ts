type BrowserNamespace = {
  runtime?: {
    onMessage?: {
      addListener?: (listener: (message: unknown, sender: unknown, sendResponse: (response: unknown) => void) => boolean | void) => void;
    };
    sendMessage?: (message: unknown, callback: (response?: unknown) => void) => void;
    getURL?: (path: string) => string;
    getManifest?: () => { version?: string };
    onInstalled?: {
      addListener?: (callback: () => void) => void;
    };
    lastError?: { message?: string };
    id?: string;
    getLastError?: () => { message?: string } | undefined;
  };
  storage?: {
    local?: {
      get?: (keys: string[] | null, callback: (result: Record<string, unknown>) => void) => void;
      set?: (items: Record<string, unknown>, callback?: () => void) => void;
      remove?: (keys: string[], callback?: () => void) => void;
      clear?: (callback?: () => void) => void;
      getBytesInUse?: (keys: string[] | null, callback: (bytes: number) => void) => void;
    };
  };
  tabs?: {
    create?: (details: { url: string }) => void;
  };
  contextMenus?: {
    create?: (createProperties: Record<string, unknown>) => void;
    onClicked?: {
      addListener?: (listener: (info: { menuItemId: string }, tab?: unknown) => void) => void;
    };
  };
};

export function getBrowserApi(): BrowserNamespace | undefined {
  if (typeof globalThis === 'undefined') {
    return undefined;
  }

  const browser = (globalThis as typeof globalThis & { browser?: BrowserNamespace }).browser;
  if (browser) {
    return browser;
  }

  const chrome = (globalThis as typeof globalThis & { chrome?: BrowserNamespace }).chrome;
  if (chrome) {
    return chrome;
  }

  return undefined;
}

export function hasExtensionRuntime(): boolean {
  const api = getBrowserApi();
  return Boolean(api?.runtime?.id || api?.runtime?.getURL);
}
