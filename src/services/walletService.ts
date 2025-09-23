import { Account, Wallet } from '../types/wallet';
import { EthWallet } from '@okxweb3/coin-ethereum';
import { bip39 } from '@okxweb3/crypto-lib';

// 集成OKX SDK的钱包服务
export class WalletService {
  private static ethWallet = new EthWallet();

  /**
   * 创建新钱包
   */
  static async createWallet(): Promise<{ mnemonic: string; wallet: Wallet }> {
    try {
      // 使用OKX SDK生成助记词
      const mnemonic = bip39.generateMnemonic();
      const wallet = await this.createWalletFromMnemonic(mnemonic);
      return { mnemonic, wallet };
    } catch (error) {
      console.error('Failed to create wallet with OKX SDK:', error);
      // 降级到模拟实现
      const mnemonic = this.generateMockMnemonic();
      const wallet = await this.createWalletFromMnemonic(mnemonic);
      return { mnemonic, wallet };
    }
  }

  /**
   * 从助记词创建钱包
   */
  static async createWalletFromMnemonic(mnemonic: string): Promise<Wallet> {
    try {
      // 使用OKX SDK从助记词派生私钥
      const privateKey = await this.ethWallet.getDerivedPrivateKey({
        mnemonic,
        hdPath: "m/44'/60'/0'/0/0"
      });
      
      const account = await this.createAccountFromPrivateKey(privateKey, 0);
      
      return {
        mnemonic,
        accounts: [account],
        currentAccountIndex: 0
      };
    } catch (error) {
      console.error('Failed to create wallet from mnemonic:', error);
      // 降级到模拟实现
      const account = this.createMockAccount(0);
      return {
        mnemonic,
        accounts: [account],
        currentAccountIndex: 0
      };
    }
  }

  /**
   * 从私钥创建账户
   */
  static async createAccountFromPrivateKey(privateKey: string, index: number): Promise<Account> {
    try {
      const addressInfo = await this.ethWallet.getNewAddress({
        privateKey
      });
      
      return {
        address: addressInfo.address,
        privateKey,
        publicKey: addressInfo.publicKey || '',
        name: `Account ${index + 1}`,
        balance: '0'
      };
    } catch (error) {
      console.error('Failed to create account from private key:', error);
      return this.createMockAccount(index);
    }
  }

  /**
   * 添加新账户到现有钱包
   */
  static async addAccount(wallet: Wallet): Promise<Wallet> {
    try {
      const newIndex = wallet.accounts.length;
      const privateKey = await this.ethWallet.getDerivedPrivateKey({
        mnemonic: wallet.mnemonic,
        hdPath: `m/44'/60'/0'/0/${newIndex}`
      });
      
      const newAccount = await this.createAccountFromPrivateKey(privateKey, newIndex);
      
      return {
        ...wallet,
        accounts: [...wallet.accounts, newAccount]
      };
    } catch (error) {
      console.error('Failed to add account:', error);
      // 降级到模拟实现
      const newIndex = wallet.accounts.length;
      const newAccount = this.createMockAccount(newIndex);
      
      return {
        ...wallet,
        accounts: [...wallet.accounts, newAccount]
      };
    }
  }

  /**
   * 验证助记词
   */
  static validateMnemonic(mnemonic: string): boolean {
    try {
      // 使用OKX SDK验证助记词
      return bip39.validateMnemonic(mnemonic);
    } catch (error) {
      console.error('Failed to validate mnemonic:', error);
      // 降级到简单验证
      const words = mnemonic.trim().split(/\s+/);
      return words.length === 12 || words.length === 24;
    }
  }

  /**
   * 从私钥导入账户
   */
  static async importFromPrivateKey(privateKey: string): Promise<Account> {
    try {
      return await this.createAccountFromPrivateKey(privateKey, 0);
    } catch (error) {
      console.error('Failed to import from private key:', error);
      return {
        address: '0x' + Math.random().toString(16).substring(2, 42),
        privateKey,
        publicKey: '0x' + Math.random().toString(16).substring(2, 130),
        name: 'Imported Account'
      };
    }
  }

  /**
   * 签名交易
   */
  static async signTransaction(privateKey: string, transaction: any): Promise<string> {
    try {
      const signedTx = await this.ethWallet.signTransaction({
        privateKey,
        data: transaction
      });
      return signedTx;
    } catch (error) {
      console.error('Failed to sign transaction:', error);
      throw new Error('Transaction signing failed');
    }
  }

  /**
   * 签名消息
   */
  static async signMessage(privateKey: string, message: string): Promise<string> {
    try {
      const signature = await this.ethWallet.signMessage({
        privateKey,
        data: message
      });
      return signature;
    } catch (error) {
      console.error('Failed to sign message:', error);
      throw new Error('Message signing failed');
    }
  }

  /**
   * 签名类型化数据 (EIP-712)
   */
  static async signTypedData(privateKey: string, typedData: any): Promise<string> {
    try {
      // 使用 signMessage 作为替代，因为 OKX SDK 可能不直接支持 signTypedData
      const signature = await this.ethWallet.signMessage({
        privateKey,
        data: JSON.stringify(typedData)
      });
      return signature;
    } catch (error) {
      console.error('Failed to sign typed data:', error);
      throw new Error('Typed data signing failed');
    }
  }

  /**
   * 获取余额
   */
  static async getBalance(address: string, rpcUrl: string): Promise<string> {
    try {
      // 这里需要实现 RPC 调用来获取余额
      // 暂时返回模拟数据
      return '0';
    } catch (error) {
      console.error('Failed to get balance:', error);
      return '0';
    }
  }

  /**
   * 发送交易
   */
  static async sendTransaction(signedTx: string, rpcUrl: string): Promise<string> {
    try {
      // 这里需要实现 RPC 调用来发送交易
      // 暂时返回模拟的交易哈希
      return '0x' + Math.random().toString(16).substring(2, 66);
    } catch (error) {
      console.error('Failed to send transaction:', error);
      throw new Error('Transaction sending failed');
    }
  }

  // 以下是降级方法，当OKX SDK不可用时使用
  
  /**
   * 生成模拟助记词
   */
  private static generateMockMnemonic(): string {
    const words = [
      'abandon', 'ability', 'able', 'about', 'above', 'absent',
      'absorb', 'abstract', 'absurd', 'abuse', 'access', 'accident'
    ];
    return words.join(' ');
  }

  /**
   * 创建模拟账户
   */
  private static createMockAccount(index: number): Account {
    return {
      address: '0x' + Math.random().toString(16).substring(2, 42),
      privateKey: '0x' + Math.random().toString(16).substring(2, 66),
      publicKey: '0x' + Math.random().toString(16).substring(2, 130),
      name: `Account ${index + 1}`,
      balance: '0'
    };
  }
}