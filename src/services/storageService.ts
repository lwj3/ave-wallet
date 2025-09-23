import { StorageData, Wallet, Network } from '../types/wallet';
import CryptoJS from 'crypto-js';

export class StorageService {
  private static readonly STORAGE_KEY_WALLET = 'encryptedWallet';
  private static readonly STORAGE_KEY_NETWORKS = 'networks';
  private static readonly STORAGE_KEY_SETTINGS = 'settings';

  /**
   * 获取存储的钱包数据
   */
  static async getWalletData(): Promise<string | null> {
    try {
      // 检查 chrome.storage API 是否可用
      if (typeof chrome === 'undefined' || !chrome.storage) {
        console.warn('Chrome storage API 不可用，返回空数据');
        return null;
      }
      
      const result = await chrome.storage.local.get([this.STORAGE_KEY_WALLET]);
      const encryptedData = result[this.STORAGE_KEY_WALLET] || null;
      
      return encryptedData;
    } catch (error) {
      console.error('获取钱包数据失败:', error);
      return null;
    }
  }

  /**
   * 保存加密的钱包数据
   */
  static async saveWalletData(encryptedData: string): Promise<boolean> {
    try {
      // 检查 chrome.storage API 是否可用
      if (typeof chrome === 'undefined' || !chrome.storage) {
        console.error('Chrome storage API 不可用');
        return false;
      }
      
      await chrome.storage.local.set({ [this.STORAGE_KEY_WALLET]: encryptedData });
      
      // 验证保存结果
      const result = await chrome.storage.local.get([this.STORAGE_KEY_WALLET]);
      const savedData = result[this.STORAGE_KEY_WALLET];
      
      return savedData === encryptedData;
    } catch (error) {
      console.error('保存钱包数据失败:', error);
      return false;
    }
  }

  /**
   * 删除钱包数据
   */
  static async clearWalletData(): Promise<boolean> {
    try {
      await chrome.storage.local.remove([this.STORAGE_KEY_WALLET]);
      return true;
    } catch (error) {
      console.error('清除钱包数据失败:', error);
      return false;
    }
  }

  /**
   * 获取网络配置
   */
  static async getNetworks(): Promise<Network[]> {
    try {
      const result = await chrome.storage.local.get([this.STORAGE_KEY_NETWORKS]);
      return result[this.STORAGE_KEY_NETWORKS] || this.getDefaultNetworks();
    } catch (error) {
      console.error('获取网络配置失败:', error);
      return this.getDefaultNetworks();
    }
  }

  /**
   * 保存网络配置
   */
  static async saveNetworks(networks: Network[]): Promise<boolean> {
    try {
      await chrome.storage.local.set({ [this.STORAGE_KEY_NETWORKS]: networks });
      return true;
    } catch (error) {
      console.error('保存网络配置失败:', error);
      return false;
    }
  }

  /**
   * 获取设置
   */
  static async getSettings(): Promise<any> {
    try {
      const result = await chrome.storage.local.get([this.STORAGE_KEY_SETTINGS]);
      return result[this.STORAGE_KEY_SETTINGS] || {
        autoLock: true,
        lockTimeout: 5, // minutes
        language: 'zh-CN', // 添加默认语言设置
        theme: 'light', // 添加默认主题设置
        currency: 'USD', // 添加默认货币设置
        showTestnets: false, // 添加默认测试网络显示设置
        autoLockTime: 5 // 添加默认自动锁定时间设置
      };
    } catch (error) {
      console.error('获取设置失败:', error);
      return {
        autoLock: true,
        lockTimeout: 5,
        language: 'zh-CN', // 添加默认语言设置
        theme: 'light', // 添加默认主题设置
        currency: 'USD', // 添加默认货币设置
        showTestnets: false, // 添加默认测试网络显示设置
        autoLockTime: 5 // 添加默认自动锁定时间设置
      };
    }
  }

  /**
   * 保存设置
   */
  static async saveSettings(settings: any): Promise<boolean> {
    try {
      await chrome.storage.local.set({ [this.STORAGE_KEY_SETTINGS]: settings });
      return true;
    } catch (error) {
      console.error('保存设置失败:', error);
      return false;
    }
  }

  /**
   * 获取默认网络配置
   */
  private static getDefaultNetworks(): Network[] {
    return [
      {
        name: 'Ethereum Mainnet',
        chainId: 1,
        rpcUrl: 'https://mainnet.infura.io/v3/YOUR_PROJECT_ID',
        blockExplorerUrl: 'https://etherscan.io',
        nativeCurrency: {
          name: 'Ethereum',
          symbol: 'ETH',
          decimals: 18
        }
      },
      {
        name: 'Polygon Mainnet',
        chainId: 137,
        rpcUrl: 'https://polygon-rpc.com',
        blockExplorerUrl: 'https://polygonscan.com',
        nativeCurrency: {
          name: 'Polygon',
          symbol: 'MATIC',
          decimals: 18
        }
      },
      {
        name: 'BSC Mainnet',
        chainId: 56,
        rpcUrl: 'https://bsc-dataseed.binance.org',
        blockExplorerUrl: 'https://bscscan.com',
        nativeCurrency: {
          name: 'BNB',
          symbol: 'BNB',
          decimals: 18
        }
      }
    ];
  }

  /**
   * 使用AES加密数据
   */
  static encrypt(data: string, password: string): string {
    try {
      // 使用 CryptoJS 进行 AES 加密
      const encrypted = CryptoJS.AES.encrypt(data, password).toString();
      return encrypted;
    } catch (error) {
      console.error('加密失败:', error);
      // 降级到简单编码
      const combined = password + ':' + data;
      return btoa(combined);
    }
  }

  /**
   * 使用AES解密数据
   */
  static decrypt(encryptedData: string, password: string): string | null {
    try {
      // 尝试使用 CryptoJS 解密
      const bytes = CryptoJS.AES.decrypt(encryptedData, password);
      const decryptedData = bytes.toString(CryptoJS.enc.Utf8);
      
      if (decryptedData) {
        return decryptedData;
      }
      
      // 如果解密失败，尝试降级方法
      return this.decryptLegacy(encryptedData, password);
    } catch (error) {
      console.error('解密失败:', error);
      // 降级到简单解码
      return this.decryptLegacy(encryptedData, password);
    }
  }

  /**
   * 降级解密方法（兼容旧数据）
   */
  private static decryptLegacy(encryptedData: string, password: string): string | null {
    try {
      const decoded = atob(encryptedData);
      const [storedPassword, data] = decoded.split(':', 2);
      
      if (storedPassword === password) {
        return data;
      }
      return null;
    } catch (error) {
      console.error('降级解密失败:', error);
      return null;
    }
  }
}