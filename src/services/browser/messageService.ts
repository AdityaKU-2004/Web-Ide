/**
 * Typed Messaging Service for Extension & Browser Communication
 */

export type ExtensionMessageType =
  | 'GET_STATUS'
  | 'RUN_PYTHON'
  | 'CLEAR_CACHE'
  | 'GET_RECENT_PROJECTS'
  | 'OPEN_IDE_NEW_TAB'
  | 'PYTHON_OUTPUT'
  | 'BACKGROUND_PING';

export interface ExtensionMessage<T = unknown> {
  type: ExtensionMessageType;
  payload?: T;
  source?: string;
  timestamp?: number;
}

export interface ExtensionMessageResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
}

export type MessageListener<T = unknown> = (
  message: ExtensionMessage<T>,
  sender?: unknown,
  sendResponse?: (response: ExtensionMessageResponse) => void
) => void | boolean;

class ExtensionMessageService {
  private listeners: Set<MessageListener> = new Set();

  constructor() {
    if (typeof window !== 'undefined' && typeof chrome !== 'undefined' && chrome.runtime?.onMessage) {
      chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
        this.notifyListeners(message, sender, sendResponse);
        return true; // Keep channel open for async response
      });
    }
  }

  public async sendMessage<TReq = unknown, TRes = unknown>(
    type: ExtensionMessageType,
    payload?: TReq
  ): Promise<ExtensionMessageResponse<TRes>> {
    const msg: ExtensionMessage<TReq> = {
      type,
      payload,
      source: 'pylite-ide',
      timestamp: Date.now(),
    };

    if (typeof chrome !== 'undefined' && chrome.runtime?.sendMessage) {
      return new Promise((resolve) => {
        chrome.runtime.sendMessage(msg, (response) => {
          if (chrome.runtime.lastError) {
            resolve({
              success: false,
              error: chrome.runtime.lastError.message,
            });
          } else {
            resolve(response || { success: true });
          }
        });
      });
    }

    // In-memory fallback
    this.notifyListeners(msg);
    return { success: true };
  }

  public broadcast<T = unknown>(type: ExtensionMessageType, payload?: T): void {
    const msg: ExtensionMessage<T> = {
      type,
      payload,
      source: 'pylite-ide',
      timestamp: Date.now(),
    };

    if (typeof window !== 'undefined') {
      window.postMessage({ ...msg, __isPyLiteEvent: true }, '*');
    }

    this.notifyListeners(msg);
  }

  public addListener(listener: MessageListener): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  private notifyListeners(
    msg: ExtensionMessage,
    sender?: unknown,
    sendResponse?: (res: ExtensionMessageResponse) => void
  ) {
    this.listeners.forEach((listener) => {
      try {
        listener(msg, sender, sendResponse);
      } catch (err) {
        console.error('Error in message listener:', err);
      }
    });
  }
}

export const messageService = new ExtensionMessageService();
