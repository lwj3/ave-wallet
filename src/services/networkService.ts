// 网络配置管理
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

// 预定义的网络配置
export const NETWORKS: { [key: number]: Network } = {
  1: {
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
  11155111: {
    name: 'Sepolia Testnet',
    chainId: 11155111,
    rpcUrl: 'https://sepolia.infura.io/v3/YOUR_PROJECT_ID',
    blockExplorerUrl: 'https://sepolia.etherscan.io',
    nativeCurrency: {
      name: 'Sepolia Ethereum',
      symbol: 'SepoliaETH',
      decimals: 18
    },
    testnet: true
  },
  5: {
    name: 'Goerli Testnet',
    chainId: 5,
    rpcUrl: 'https://goerli.infura.io/v3/YOUR_PROJECT_ID',
    blockExplorerUrl: 'https://goerli.etherscan.io',
    nativeCurrency: {
      name: 'Goerli Ethereum',
      symbol: 'GoerliETH',
      decimals: 18
    },
    testnet: true
  },
  137: {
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
  80001: {
    name: 'Polygon Mumbai',
    chainId: 80001,
    rpcUrl: 'https://rpc-mumbai.maticvigil.com',
    blockExplorerUrl: 'https://mumbai.polygonscan.com',
    nativeCurrency: {
      name: 'Mumbai Polygon',
      symbol: 'MATIC',
      decimals: 18
    },
    testnet: true
  },
  56: {
    name: 'BNB Smart Chain',
    chainId: 56,
    rpcUrl: 'https://bsc-dataseed1.binance.org',
    blockExplorerUrl: 'https://bscscan.com',
    nativeCurrency: {
      name: 'BNB',
      symbol: 'BNB',
      decimals: 18
    }
  },
  97: {
    name: 'BNB Smart Chain Testnet',
    chainId: 97,
    rpcUrl: 'https://data-seed-prebsc-1-s1.binance.org:8545',
    blockExplorerUrl: 'https://testnet.bscscan.com',
    nativeCurrency: {
      name: 'BNB',
      symbol: 'tBNB',
      decimals: 18
    },
    testnet: true
  },
  43114: {
    name: 'Avalanche C-Chain',
    chainId: 43114,
    rpcUrl: 'https://api.avax.network/ext/bc/C/rpc',
    blockExplorerUrl: 'https://snowtrace.io',
    nativeCurrency: {
      name: 'Avalanche',
      symbol: 'AVAX',
      decimals: 18
    }
  },
  43113: {
    name: 'Avalanche Fuji Testnet',
    chainId: 43113,
    rpcUrl: 'https://api.avax-test.network/ext/bc/C/rpc',
    blockExplorerUrl: 'https://testnet.snowtrace.io',
    nativeCurrency: {
      name: 'Avalanche',
      symbol: 'AVAX',
      decimals: 18
    },
    testnet: true
  }
};

// 网络管理服务
export class NetworkService {
  /**
   * 获取网络配置
   */
  static getNetwork(chainId: number): Network | null {
    return NETWORKS[chainId] || null;
  }

  /**
   * 获取所有网络
   */
  static getAllNetworks(): Network[] {
    return Object.values(NETWORKS);
  }

  /**
   * 获取主网网络
   */
  static getMainnets(): Network[] {
    return Object.values(NETWORKS).filter(network => !network.testnet);
  }

  /**
   * 获取测试网络
   */
  static getTestnets(): Network[] {
    return Object.values(NETWORKS).filter(network => network.testnet);
  }

  /**
   * 添加自定义网络
   */
  static addCustomNetwork(network: Network): boolean {
    try {
      // 验证网络配置
      if (!this.validateNetwork(network)) {
        return false;
      }

      // 添加到网络列表
      NETWORKS[network.chainId] = network;
      return true;
    } catch (error) {
      console.error('Failed to add custom network:', error);
      return false;
    }
  }

  /**
   * 验证网络配置
   */
  static validateNetwork(network: Network): boolean {
    // 基本字段验证
    if (!network.name || !network.chainId || !network.rpcUrl) {
      return false;
    }

    // chainId 必须是正整数
    if (!Number.isInteger(network.chainId) || network.chainId <= 0) {
      return false;
    }

    // RPC URL 格式验证
    try {
      new URL(network.rpcUrl);
    } catch {
      return false;
    }

    // 区块浏览器 URL 验证（如果提供）
    if (network.blockExplorerUrl) {
      try {
        new URL(network.blockExplorerUrl);
      } catch {
        return false;
      }
    }

    // 原生货币验证
    if (!network.nativeCurrency?.name || !network.nativeCurrency?.symbol) {
      return false;
    }

    if (!Number.isInteger(network.nativeCurrency.decimals) || 
        network.nativeCurrency.decimals < 0) {
      return false;
    }

    return true;
  }

  /**
   * 格式化 chainId 为十六进制
   */
  static formatChainId(chainId: number): string {
    return `0x${chainId.toString(16)}`;
  }

  /**
   * 解析十六进制 chainId
   */
  static parseChainId(hexChainId: string): number {
    return parseInt(hexChainId, 16);
  }

  /**
   * 检查是否为测试网络
   */
  static isTestnet(chainId: number): boolean {
    const network = this.getNetwork(chainId);
    return network?.testnet || false;
  }

  /**
   * 获取网络显示名称
   */
  static getNetworkDisplayName(chainId: number): string {
    const network = this.getNetwork(chainId);
    if (!network) {
      return `Unknown Network (${chainId})`;
    }
    return network.testnet ? `${network.name} (Testnet)` : network.name;
  }

  /**
   * 生成默认 RPC URL（用于 Infura 等服务）
   */
  static generateRpcUrl(chainId: number, apiKey?: string): string {
    const network = this.getNetwork(chainId);
    if (!network) {
      throw new Error(`Unsupported network: ${chainId}`);
    }

    // 如果提供了 API key，替换模板中的占位符
    if (apiKey && network.rpcUrl.includes('YOUR_PROJECT_ID')) {
      return network.rpcUrl.replace('YOUR_PROJECT_ID', apiKey);
    }

    return network.rpcUrl;
  }
}

// 网络相关的常量
export const NETWORK_CONSTANTS = {
  DEFAULT_CHAIN_ID: 1, // Ethereum Mainnet
  SUPPORTED_CHAIN_IDS: Object.keys(NETWORKS).map(Number),
  TESTNET_CHAIN_IDS: Object.values(NETWORKS)
    .filter(network => network.testnet)
    .map(network => network.chainId),
  MAINNET_CHAIN_IDS: Object.values(NETWORKS)
    .filter(network => !network.testnet)
    .map(network => network.chainId)
};