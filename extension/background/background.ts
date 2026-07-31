/**
 * Background Service Worker for Manifest V3 Extension
 */

const swSelf = self as unknown as {
  addEventListener: (type: string, listener: (e?: any) => void) => void;
  skipWaiting: () => void;
  clients: { claim: () => Promise<void> };
};

swSelf.addEventListener('install', () => {
  console.log('[PyLite Extension] Background Service Worker installed.');
  swSelf.skipWaiting();
});

swSelf.addEventListener('activate', (event) => {
  console.log('[PyLite Extension] Background Service Worker activated.');
  if (event && event.waitUntil) {
    event.waitUntil(swSelf.clients.claim());
  }
});

// Setup Extension Context Menu on Installed
if (typeof chrome !== 'undefined' && chrome.runtime?.onInstalled) {
  chrome.runtime.onInstalled.addListener(() => {
    if (chrome.contextMenus) {
      chrome.contextMenus.create({
        id: 'open-pylite-ide',
        title: 'Open in PyLite Python IDE',
        contexts: ['selection', 'page'],
      });
    }
  });

  if (chrome.contextMenus?.onClicked) {
    chrome.contextMenus.onClicked.addListener((info) => {
      if (info.menuItemId === 'open-pylite-ide') {
        chrome.tabs.create({ url: chrome.runtime.getURL('index.html') });
      }
    });
  }
}

// Background Message Router
if (typeof chrome !== 'undefined' && chrome.runtime?.onMessage) {
  chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.type === 'BACKGROUND_PING') {
      sendResponse({ success: true, version: '1.0.0', status: 'ready' });
    } else if (message.type === 'OPEN_IDE_NEW_TAB') {
      chrome.tabs.create({ url: chrome.runtime.getURL('index.html') });
      sendResponse({ success: true });
    } else if (message.type === 'GET_STATUS') {
      sendResponse({ success: true, offlineReady: true });
    }
    return true;
  });
}
