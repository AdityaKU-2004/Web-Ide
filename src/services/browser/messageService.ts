/**
 * Typed Messaging Service for Extension & Browser Communication
 */
import { getBrowserApi } from './browserApi';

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
    const api = getBrowserApi();
    if (typeof window !== 'undefined' && api?.runtime?.onMessage?.addListener) {
      api.runtime.onMessage.addListener((message, sender, sendResponse) => {
        this.notifyListeners(message as ExtensionMessage, sender, sendResponse);
        return true;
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

    const api = getBrowserApi();
    if (api?.runtime?.sendMessage) {
      return new Promise((resolve) => {
        api.runtime.sendMessage(msg, (response) => {
          const error = api.runtime?.getLastError?.();
          if (error) {
            resolve({ success: false, error: error.message });
          } else {
            resolve((response as ExtensionMessageResponse<TRes>) || { success: true });
          }
        });
      });
    }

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
