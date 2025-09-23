import React from 'react';
import { WalletState, Wallet, Network, Transaction } from '../types/wallet';
import { WalletService } from '../services/walletService';
import { StorageService } from '../services/storageService';

// 简化的状态管理，使用React的useState模式
class WalletStore {
  private state: WalletState = {
    isUnlocked: false,
    wallet: null,
    currentNetwork: {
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
    transactions: [],
    tokens: [],
    settings: {
      currency: 'USD',
      language: 'zh-CN',
      showTestnets: false,
      autoLock: true,
      autoLockTime: 5,
      theme: 'light' // 默认主题为浅色
    }
  };

  private listeners: Array<(state: WalletState) => void> = [];
  private walletPassword: string | null = null; // 用于保存钱包密码

  /**
   * 订阅状态变化
   */
  subscribe(callback: (state: WalletState) => void) {
    this.listeners.push(callback);
    return () => {
      this.listeners = this.listeners.filter(listener => listener !== callback);
    };
  }

  /**
   * 获取当前状态
   */
  getState(): WalletState {
    return { ...this.state };
  }

  /**
   * 更新状态
   */
  private setState(newState: Partial<WalletState>) {
    this.state = { ...this.state, ...newState };
    this.listeners.forEach(listener => listener(this.state));
    
    // 保存设置到存储
    if (newState.settings) {
      const updatedSettings = { ...this.state.settings };
      StorageService.saveSettings(updatedSettings);
    }
  }

  /**
   * 初始化钱包
   */
  async initializeWallet(): Promise<void> {
    try {
      const encryptedData = await StorageService.getWalletData();
      if (encryptedData) {
        // 有加密数据，需要用户输入密码解锁
        this.setState({ isUnlocked: false });
      } else {
        // 没有钱包数据，显示欢迎界面
        this.setState({ isUnlocked: false, wallet: null });
      }
      
      // 加载设置
      const settings = await StorageService.getSettings();
      if (settings) {
        this.setState({ settings: { ...this.state.settings, ...settings } });
      }
    } catch (error) {
      console.error('Failed to initialize wallet:', error);
    }
  }

  /**
   * 创建新钱包
   */
  async createWallet(password: string): Promise<{ success: boolean; mnemonic?: string; error?: string }> {
    try {
      console.log('开始创建钱包...');
      const { mnemonic, wallet } = await WalletService.createWallet();
      console.log('钱包创建成功，开始保存...');
      
      // 保存密码用于后续操作
      this.walletPassword = password;
      
      // 加密并保存钱包
      const walletData = JSON.stringify(wallet);
      console.log('钱包数据序列化完成，数据长度:', walletData.length);
      
      const encryptedData = StorageService.encrypt(walletData, password);
      console.log('钱包数据加密完成，加密数据长度:', encryptedData.length);
      
      const saved = await StorageService.saveWalletData(encryptedData);
      console.log('保存结果:', saved);
      
      if (saved) {
        // 注意：创建钱包后不自动解锁，而是让用户确认助记词后再手动解锁
        // this.setState({ isUnlocked: true, wallet });
        this.setState({ 
          isUnlocked: false, // 创建后保持锁定状态
          wallet: null // 不保存钱包实例到内存中
        });
        console.log('钱包创建并保存成功');
        return { success: true, mnemonic };
      } else {
        console.error('保存钱包数据失败');
        return { success: false, error: '保存钱包失败：存储操作失败' };
      }
    } catch (error) {
      console.error('创建钱包过程中发生错误:', error);
      return { success: false, error: `创建钱包失败: ${error instanceof Error ? error.message : String(error)}` };
    }
  }

  /**
   * 从助记词导入钱包
   */
  async importWallet(mnemonic: string, password: string): Promise<{ success: boolean; error?: string }> {
    try {
      if (!WalletService.validateMnemonic(mnemonic)) {
        return { success: false, error: '无效的助记词' };
      }

      const wallet = await WalletService.createWalletFromMnemonic(mnemonic);
      
      // 保存密码用于后续操作
      this.walletPassword = password;
      
      // 加密并保存钱包
      const walletData = JSON.stringify(wallet);
      const encryptedData = StorageService.encrypt(walletData, password);
      const saved = await StorageService.saveWalletData(encryptedData);
      
      if (saved) {
        this.setState({ 
          isUnlocked: true, 
          wallet 
        });
        return { success: true };
      } else {
        return { success: false, error: '保存钱包失败' };
      }
    } catch (error) {
      console.error('Failed to import wallet:', error);
      return { success: false, error: '导入钱包失败' };
    }
  }

  /**
   * 解锁钱包
   */
  async unlockWallet(password: string): Promise<{ success: boolean; error?: string }> {
    try {
      const encryptedData = await StorageService.getWalletData();
      if (!encryptedData) {
        return { success: false, error: '没有找到钱包数据' };
      }

      const walletData = StorageService.decrypt(encryptedData, password);
      if (!walletData) {
        return { success: false, error: '密码错误' };
      }

      // 保存密码用于后续操作
      this.walletPassword = password;
      
      const wallet = JSON.parse(walletData) as Wallet;
      this.setState({ 
        isUnlocked: true, 
        wallet 
      });
      
      return { success: true };
    } catch (error) {
      console.error('Failed to unlock wallet:', error);
      return { success: false, error: '解锁钱包失败' };
    }
  }

  /**
   * 锁定钱包
   */
  lockWallet(): void {
    this.setState({ 
      isUnlocked: false,
      wallet: null 
    });
    // 清除保存的密码
    this.walletPassword = null;
  }

  /**
   * 添加新账户
   */
  async addAccount(): Promise<void> {
    if (this.state.wallet && this.walletPassword) {
      const updatedWallet = await WalletService.addAccount(this.state.wallet);
      this.setState({ wallet: updatedWallet });
      
      // 将更新后的钱包数据保存到存储中
      const walletData = JSON.stringify(updatedWallet);
      const encryptedData = StorageService.encrypt(walletData, this.walletPassword);
      await StorageService.saveWalletData(encryptedData);
    } else if (!this.walletPassword) {
      console.error('无法添加账户：未保存钱包密码');
      throw new Error('无法添加账户：需要解锁钱包');
    }
  }

  /**
   * 切换当前账户
   */
  switchAccount(accountIndex: number): void {
    if (this.state.wallet && accountIndex < this.state.wallet.accounts.length) {
      const updatedWallet = {
        ...this.state.wallet,
        currentAccountIndex: accountIndex
      };
      this.setState({ wallet: updatedWallet });
      
      // 保存更新后的钱包数据
      if (this.walletPassword) {
        const walletData = JSON.stringify(updatedWallet);
        const encryptedData = StorageService.encrypt(walletData, this.walletPassword);
        StorageService.saveWalletData(encryptedData);
      }
    }
  }

  /**
   * 切换网络
   */
  async switchNetwork(network: Network): Promise<void> {
    this.setState({ currentNetwork: network });
    // 这里应该保存网络设置
  }

  /**
   * 添加交易记录
   */
  addTransaction(transaction: Transaction): void {
    const transactions = [...this.state.transactions, transaction];
    this.setState({ transactions });
  }
  
  /**
   * 更新设置
   */
  updateSettings(newSettings: Partial<WalletState['settings']>): void {
    const updatedSettings = { ...this.state.settings, ...newSettings };
    this.setState({ settings: updatedSettings });
  }
  
  /**
   * 切换主题
   */
  toggleTheme(): void {
    const themes: ('light' | 'dark' | 'system')[] = ['light', 'dark', 'system'];
    const currentIndex = themes.indexOf(this.state.settings.theme);
    const nextIndex = (currentIndex + 1) % themes.length;
    const newTheme = themes[nextIndex];
    
    this.updateSettings({ theme: newTheme });
    
    // 应用主题到DOM
    this.applyTheme(newTheme);
  }
  
  /**
   * 应用主题到DOM
   */
  applyTheme(theme: 'light' | 'dark' | 'system'): void {
    const root = document.documentElement;
    
    if (theme === 'system') {
      const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
      root.classList.toggle('dark', systemTheme === 'dark');
    } else {
      root.classList.toggle('dark', theme === 'dark');
    }
    
    // 保存主题偏好
    root.setAttribute('data-theme', theme);
  }
}

// 创建全局实例
export const walletStore = new WalletStore();

// React Hook 风格的接口
export function useWalletStore() {
  const [state, setState] = React.useState(walletStore.getState());

  React.useEffect(() => {
    const unsubscribe = walletStore.subscribe(setState);
    return unsubscribe;
  }, []);

  return {
    ...state,
    initializeWallet: () => walletStore.initializeWallet(),
    createWallet: (password: string) => walletStore.createWallet(password),
    importWallet: (mnemonic: string, password: string) => walletStore.importWallet(mnemonic, password),
    unlockWallet: (password: string) => walletStore.unlockWallet(password),
    lockWallet: () => walletStore.lockWallet(),
    addAccount: () => walletStore.addAccount(),
    switchAccount: (index: number) => walletStore.switchAccount(index),
    switchNetwork: (network: Network) => walletStore.switchNetwork(network),
    addTransaction: (transaction: Transaction) => walletStore.addTransaction(transaction),
    updateSettings: (newSettings: Partial<WalletState['settings']>) => walletStore.updateSettings(newSettings),
    toggleTheme: () => walletStore.toggleTheme(),
    applyTheme: (theme: 'light' | 'dark' | 'system') => walletStore.applyTheme(theme)
  };
}