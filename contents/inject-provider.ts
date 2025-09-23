// Content script for injecting the Ethereum provider
import type { PlasmoCSConfig } from "plasmo"

export const config: PlasmoCSConfig = {
  matches: ["<all_urls>"],
  run_at: "document_start"
}

// 扩展 window 类型
declare global {
  interface Window {
    ethereum?: any;
    web3?: any;
  }
  
  const chrome: any;
}

// 创建并注入脚本到页面上下文
const injectScript = () => {
  const script = document.createElement('script');
  script.textContent = `
    // Ave Wallet Provider Implementation
    (() => {
      // 防止重复注入
      if (window.ethereum && window.ethereum.isAveWallet) {
        return;
      }

      // EIP-1193 Provider 实现
      class AveWalletProvider {
        constructor() {
          this.isMetaMask = false;
          this.isAveWallet = true;
          this.chainId = '0x1'; // Ethereum mainnet
          this.networkVersion = '1';
          this.selectedAddress = null;
          this.eventListeners = {};
          this.requestId = 0;
          
          // 监听来自 content script 的消息
          window.addEventListener('message', this.handleMessage.bind(this));
        }

        // EIP-1193 request 方法
        async request({ method, params = [] }) {
          // 验证参数
          if (!method) {
            throw new Error('Method is required');
          }
          
          return new Promise((resolve, reject) => {
            const id = ++this.requestId;
            
            // 发送请求到 content script
            window.postMessage({
              type: 'AVE_WALLET_REQUEST',
              id,
              method,
              params
            }, '*');

            // 设置超时
            const timeout = setTimeout(() => {
              reject(new Error('Request timeout'));
            }, 30000);

            // 监听响应
            const handleResponse = (event) => {
              // 安全检查
              if (event.source !== window) return;
              
              if (event.data.type === 'AVE_WALLET_RESPONSE' && event.data.id === id) {
                clearTimeout(timeout);
                window.removeEventListener('message', handleResponse);
                
                if (event.data.error) {
                  reject(new Error(event.data.error));
                } else {
                  resolve(event.data.result);
                }
              }
            };
            
            window.addEventListener('message', handleResponse);
          });
        }

        // 处理来自插件的消息
        handleMessage(event) {
          // 安全检查
          if (event.source !== window) return;
          
          if (event.data.type === 'AVE_WALLET_EVENT') {
            const { eventName, data } = event.data;
            this.emit(eventName, data);
          }
        }

        // 事件系统
        on(event, listener) {
          if (!this.eventListeners[event]) {
            this.eventListeners[event] = [];
          }
          this.eventListeners[event].push(listener);
        }

        removeListener(event, listener) {
          if (this.eventListeners[event]) {
            const index = this.eventListeners[event].indexOf(listener);
            if (index > -1) {
              this.eventListeners[event].splice(index, 1);
            }
          }
        }

        emit(event, data) {
          if (this.eventListeners[event]) {
            this.eventListeners[event].forEach(listener => {
              try {
                listener(data);
              } catch (error) {
                console.error('Error in event listener:', error);
              }
            });
          }
        }

        // 兼容性方法
        enable() {
          return this.request({ method: 'eth_requestAccounts' });
        }

        send(methodOrPayload, paramsOrCallback) {
          if (typeof methodOrPayload === 'string') {
            return this.request({ 
              method: methodOrPayload, 
              params: paramsOrCallback 
            });
          } else {
            const payload = methodOrPayload;
            const callback = paramsOrCallback;
            
            this.request(payload)
              .then(result => callback && callback(null, { result }))
              .catch(error => callback && callback(error));
          }
        }

        sendAsync(payload, callback) {
          this.request(payload)
            .then(result => callback(null, { id: payload.id, result }))
            .catch(error => callback(error));
        }

        isConnected() {
          return true;
        }
      }

      // 创建 Provider 实例
      const provider = new AveWalletProvider();
      
      // 安全地注入到 window.ethereum
      try {
        Object.defineProperty(window, 'ethereum', {
          value: provider,
          writable: false,
          configurable: false
        });
      } catch (e) {
        // 如果不能定义属性，尝试直接赋值
        window.ethereum = provider;
      }

      // 兼容旧版本的 web3
      if (typeof window.web3 !== 'undefined') {
        try {
          window.web3.currentProvider = provider;
        } catch (e) {
          // 忽略错误
        }
      }

      // 触发初始化事件
      try {
        window.dispatchEvent(new Event('ethereum#initialized'));
      } catch (e) {
        // 兼容旧浏览器
        const event = document.createEvent('Event');
        event.initEvent('ethereum#initialized', true, true);
        window.dispatchEvent(event);
      }
      
      console.log('Ave Wallet Provider injected successfully');
    })();
  `;
  
  // 安全地注入到页面
  const container = document.head || document.documentElement;
  if (container) {
    container.insertBefore(script, container.children[0]);
    script.remove();
  }
};

// 立即注入
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', injectScript);
} else {
  injectScript();
}

// 处理来自页面的消息，转发到 background script
window.addEventListener('message', (event) => {
  // 安全检查
  if (event.source !== window) return;
  
  if (event.data.type === 'AVE_WALLET_REQUEST') {
    // 验证消息格式
    if (!event.data.id || !event.data.method) {
      return;
    }
    
    // 转发到 background script
    chrome.runtime.sendMessage({
      type: 'PROVIDER_REQUEST',
      data: event.data
    }).then(response => {
      // 将响应发送回页面
      window.postMessage({
        type: 'AVE_WALLET_RESPONSE',
        id: event.data.id,
        result: response?.result,
        error: response?.error
      }, '*');
    }).catch(error => {
      window.postMessage({
        type: 'AVE_WALLET_RESPONSE',
        id: event.data.id,
        error: error.message
      }, '*');
    });
  }
});

// 监听来自 background script 的事件
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === 'PROVIDER_EVENT') {
    window.postMessage({
      type: 'AVE_WALLET_EVENT',
      eventName: message.eventName,
      data: message.data
    }, '*');
  }
});

console.log('Ave Wallet content script loaded');

export {};