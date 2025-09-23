declare global {
  namespace chrome {
    namespace storage {
      interface StorageArea {
        get(keys?: string | string[] | object | null): Promise<{ [key: string]: any }>;
        set(items: object): Promise<void>;
        remove(keys: string | string[]): Promise<void>;
        clear(): Promise<void>;
      }
      
      const local: StorageArea;
      const sync: StorageArea;
    }
    
    namespace runtime {
      interface MessageSender {
        tab?: chrome.tabs.Tab;
        frameId?: number;
        id?: string;
        url?: string;
        nativeApplication?: string;
        tlsChannelId?: string;
      }
      
      function onMessage(callback: (message: any, sender: MessageSender, sendResponse: (response?: any) => void) => boolean | void): void;
      
      const onMessage: {
        addListener(callback: (message: any, sender: MessageSender, sendResponse: (response?: any) => void) => boolean | void): void;
        removeListener(callback: Function): void;
      };
    }
    
    namespace action {
      function openPopup(): Promise<void>;
    }
    
    namespace tabs {
      interface Tab {
        id?: number;
        index: number;
        windowId: number;
        openerTabId?: number;
        selected: boolean;
        highlighted: boolean;
        active: boolean;
        pinned: boolean;
        audible?: boolean;
        discarded: boolean;
        autoDiscardable: boolean;
        mutedInfo?: MutedInfo;
        url?: string;
        title?: string;
        favIconUrl?: string;
        status?: string;
        incognito: boolean;
        width?: number;
        height?: number;
        sessionId?: string;
      }
      
      interface MutedInfo {
        muted: boolean;
        reason?: string;
        extensionId?: string;
      }
    }
  }
}

export {};