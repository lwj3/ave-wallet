export interface Account {
  address: string;
  privateKey: string;
  publicKey: string;
  name: string;
  balance?: string;
}

export interface Wallet {
  mnemonic: string;
  accounts: Account[];
  currentAccountIndex: number;
}

export interface Transaction {
  hash: string;
  from: string;
  to: string;
  value: string;
  gasPrice: string;
  gasLimit: string;
  nonce: number;
  data?: string;
  timestamp: number;
  status: 'pending' | 'confirmed' | 'failed';
  chainId: number;
}

export interface Network {
  name: string;
  chainId: number;
  rpcUrl: string;
  blockExplorerUrl: string;
  nativeCurrency: {
    name: string;
    symbol: string;
    decimals: number;
  };
  testnet?: boolean;
}

// 代币类型
export interface Token {
  address: string;
  symbol: string;
  name: string;
  decimals: number;
  balance?: string;
  price?: number;
  chainId: number;
  logoUri?: string;
}

export interface WalletState {
  isUnlocked: boolean;
  wallet: Wallet | null;
  currentNetwork: Network;
  transactions: Transaction[];
  tokens: Token[];
  settings: {
    currency: string;
    language: string;
    showTestnets: boolean;
    autoLock: boolean;
    autoLockTime: number; // 分钟
    theme: 'light' | 'dark' | 'system'; // 添加主题设置
  };
}

export interface StorageData {
  encryptedWallet?: string;
  networks?: Network[];
  tokens?: Token[];
  settings?: {
    currency?: string;
    language?: string;
    showTestnets?: boolean;
    autoLock?: boolean;
    autoLockTime?: number;
    theme?: 'light' | 'dark' | 'system'; // 添加主题设置
  };
}