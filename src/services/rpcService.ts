// RPC 服务，用于与区块链网络通信
import { Network } from '../types/wallet';

export interface RpcResponse<T = any> {
  jsonrpc: string;
  id: number;
  result?: T;
  error?: {
    code: number;
    message: string;
  };
}

export class RpcService {
  private static requestId = 0;

  /**
   * 发送 RPC 请求
   */
  static async sendRequest(
    network: Network,
    method: string,
    params: any[] = []
  ): Promise<any> {
    try {
      const response = await fetch(network.rpcUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          jsonrpc: '2.0',
          id: ++this.requestId,
          method,
          params,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data: RpcResponse = await response.json();

      if (data.error) {
        throw new Error(`RPC error: ${data.error.message}`);
      }

      return data.result;
    } catch (error) {
      console.error('RPC request failed:', error);
      throw error;
    }
  }

  /**
   * 获取账户余额
   */
  static async getBalance(network: Network, address: string): Promise<string> {
    try {
      const balance = await this.sendRequest(network, 'eth_getBalance', [
        address,
        'latest',
      ]);
      return balance;
    } catch (error) {
      console.error('Failed to get balance:', error);
      return '0x0';
    }
  }

  /**
   * 获取交易数量（nonce）
   */
  static async getTransactionCount(
    network: Network,
    address: string
  ): Promise<number> {
    try {
      const count = await this.sendRequest(network, 'eth_getTransactionCount', [
        address,
        'latest',
      ]);
      return parseInt(count, 16);
    } catch (error) {
      console.error('Failed to get transaction count:', error);
      return 0;
    }
  }

  /**
   * 获取当前 gas 价格
   */
  static async getGasPrice(network: Network): Promise<string> {
    try {
      const gasPrice = await this.sendRequest(network, 'eth_gasPrice', []);
      return gasPrice;
    } catch (error) {
      console.error('Failed to get gas price:', error);
      return '0x0';
    }
  }

  /**
   * 估算 gas 费用
   */
  static async estimateGas(
    network: Network,
    transaction: {
      from: string;
      to: string;
      value?: string;
      data?: string;
    }
  ): Promise<string> {
    try {
      const gasLimit = await this.sendRequest(network, 'eth_estimateGas', [
        transaction,
      ]);
      return gasLimit;
    } catch (error) {
      console.error('Failed to estimate gas:', error);
      return '0x5208'; // 默认 21000 gas
    }
  }

  /**
   * 发送原始交易
   */
  static async sendRawTransaction(
    network: Network,
    signedTransaction: string
  ): Promise<string> {
    try {
      const txHash = await this.sendRequest(network, 'eth_sendRawTransaction', [
        signedTransaction,
      ]);
      return txHash;
    } catch (error) {
      console.error('Failed to send raw transaction:', error);
      throw error;
    }
  }

  /**
   * 获取交易详情
   */
  static async getTransaction(
    network: Network,
    txHash: string
  ): Promise<any> {
    try {
      const transaction = await this.sendRequest(network, 'eth_getTransactionByHash', [
        txHash,
      ]);
      return transaction;
    } catch (error) {
      console.error('Failed to get transaction:', error);
      return null;
    }
  }

  /**
   * 获取交易收据
   */
  static async getTransactionReceipt(
    network: Network,
    txHash: string
  ): Promise<any> {
    try {
      const receipt = await this.sendRequest(network, 'eth_getTransactionReceipt', [
        txHash,
      ]);
      return receipt;
    } catch (error) {
      console.error('Failed to get transaction receipt:', error);
      return null;
    }
  }

  /**
   * 获取当前区块号
   */
  static async getBlockNumber(network: Network): Promise<number> {
    try {
      const blockNumber = await this.sendRequest(network, 'eth_blockNumber', []);
      return parseInt(blockNumber, 16);
    } catch (error) {
      console.error('Failed to get block number:', error);
      return 0;
    }
  }

  /**
   * 获取区块信息
   */
  static async getBlock(
    network: Network,
    blockNumber: string | number,
    includeTransactions = false
  ): Promise<any> {
    try {
      const blockParam = typeof blockNumber === 'number'
        ? `0x${blockNumber.toString(16)}`
        : blockNumber;
      
      const block = await this.sendRequest(network, 'eth_getBlockByNumber', [
        blockParam,
        includeTransactions,
      ]);
      return block;
    } catch (error) {
      console.error('Failed to get block:', error);
      return null;
    }
  }

  /**
   * 获取 ERC-20 代币余额
   */
  static async getTokenBalance(
    network: Network,
    tokenAddress: string,
    walletAddress: string
  ): Promise<string> {
    try {
      // ERC-20 balanceOf(address) 方法的函数签名
      const methodId = '0x70a08231';
      const paddedAddress = walletAddress.slice(2).padStart(64, '0');
      const data = methodId + paddedAddress;

      const balance = await this.sendRequest(network, 'eth_call', [
        {
          to: tokenAddress,
          data: data,
        },
        'latest',
      ]);

      return balance;
    } catch (error) {
      console.error('Failed to get token balance:', error);
      return '0x0';
    }
  }

  /**
   * 获取 ERC-20 代币信息
   */
  static async getTokenInfo(
    network: Network,
    tokenAddress: string
  ): Promise<{
    name: string;
    symbol: string;
    decimals: number;
  } | null> {
    try {
      // 并行获取代币信息
      const [name, symbol, decimals] = await Promise.all([
        this.callTokenMethod(network, tokenAddress, '0x06fdde03'), // name()
        this.callTokenMethod(network, tokenAddress, '0x95d89b41'), // symbol()
        this.callTokenMethod(network, tokenAddress, '0x313ce567'), // decimals()
      ]);

      return {
        name: this.hexToString(name),
        symbol: this.hexToString(symbol),
        decimals: parseInt(decimals, 16),
      };
    } catch (error) {
      console.error('Failed to get token info:', error);
      return null;
    }
  }

  /**
   * 调用代币合约方法
   */
  private static async callTokenMethod(
    network: Network,
    tokenAddress: string,
    methodId: string
  ): Promise<string> {
    const result = await this.sendRequest(network, 'eth_call', [
      {
        to: tokenAddress,
        data: methodId,
      },
      'latest',
    ]);
    return result;
  }

  /**
   * 将十六进制字符串转换为普通字符串
   */
  private static hexToString(hex: string): string {
    try {
      // 移除 0x 前缀和填充的零
      const cleanHex = hex.replace('0x', '').replace(/^0+/, '');
      
      // 转换为字符串
      let result = '';
      for (let i = 0; i < cleanHex.length; i += 2) {
        const byte = parseInt(cleanHex.substr(i, 2), 16);
        if (byte > 0) {
          result += String.fromCharCode(byte);
        }
      }
      
      return result.trim();
    } catch (error) {
      return '';
    }
  }

  /**
   * 格式化余额（从 wei 转换为 ether）
   */
  static formatBalance(balanceWei: string, decimals = 18): string {
    try {
      const balance = BigInt(balanceWei);
      const divisor = BigInt(10 ** decimals);
      
      const integerPart = balance / divisor;
      const fractionalPart = balance % divisor;
      
      if (fractionalPart === 0n) {
        return integerPart.toString();
      }
      
      const fractionalStr = fractionalPart.toString().padStart(decimals, '0');
      const trimmedFractional = fractionalStr.replace(/0+$/, '');
      
      return `${integerPart}.${trimmedFractional}`;
    } catch (error) {
      console.error('Failed to format balance:', error);
      return '0';
    }
  }

  /**
   * 将 ether 转换为 wei
   */
  static parseEther(etherAmount: string): string {
    try {
      const [integerPart = '0', fractionalPart = ''] = etherAmount.split('.');
      const paddedFractional = fractionalPart.padEnd(18, '0').slice(0, 18);
      
      const wei = BigInt(integerPart) * BigInt(10 ** 18) + BigInt(paddedFractional);
      return `0x${wei.toString(16)}`;
    } catch (error) {
      console.error('Failed to parse ether:', error);
      return '0x0';
    }
  }
}