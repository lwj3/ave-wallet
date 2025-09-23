import React, { useState, useEffect } from 'react';
import { Transaction } from '../types/wallet';
import { useWalletStore } from '../store/walletStore';
import { RpcService } from '../services/rpcService';
import { useTranslation } from '../hooks/useTranslation';
import { Button } from 'antd';
import { CopyOutlined, CheckOutlined, ArrowLeftOutlined } from '@ant-design/icons';

interface TransactionListProps {
  limit?: number;
  onBack: () => void;
}

export function TransactionList({ onBack, limit = 10 }: TransactionListProps) {
  const { wallet, currentNetwork, transactions } = useWalletStore();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [key, setKey] = useState(0); // 用于强制重新渲染
  const { t } = useTranslation();

  const handleBack = () => {
    // onBack();
    window.dispatchEvent(new CustomEvent('backToDashboard'));
  };

  // 监听语言切换事件
  useEffect(() => {
    const handleLanguageChange = () => {
      // 强制重新渲染组件
      setKey(prev => prev + 1);
    };

    window.addEventListener('languageChanged', handleLanguageChange);
    return () => {
      window.removeEventListener('languageChanged', handleLanguageChange);
    };
  }, []);

  const currentAccount = wallet?.accounts[wallet.currentAccountIndex];

  // 格式化地址显示
  const formatAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  // 格式化时间
  const formatTime = (timestamp: number) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffHours = diffMs / (1000 * 60 * 60);
    const diffDays = diffMs / (1000 * 60 * 60 * 24);

    if (diffHours < 1) {
      return t('transactions.justNow');
    } else if (diffHours < 24) {
      return `${Math.floor(diffHours)} ${t('transactions.hoursAgo')}`;
    } else if (diffDays < 7) {
      return `${Math.floor(diffDays)} ${t('transactions.daysAgo')}`;
    } else {
      return date.toLocaleDateString();
    }
  };

  // 格式化金额
  const formatAmount = (value: string, symbol: string = 'ETH') => {
    const amount = RpcService.formatBalance(value);
    const numAmount = parseFloat(amount);

    if (numAmount === 0) return '0';
    if (numAmount < 0.0001) return '< 0.0001';
    if (numAmount < 1) return numAmount.toFixed(6);
    return numAmount.toFixed(4);
  };

  // 获取交易类型
  const getTransactionType = (tx: Transaction): 'sent' | 'received' => {
    if (!currentAccount) return 'sent';
    return tx.from.toLowerCase() === currentAccount.address.toLowerCase() ? 'sent' : 'received';
  };

  // 获取交易状态图标
  const getStatusIcon = (status: Transaction['status']) => {
    switch (status) {
      case 'confirmed':
        return '✅';
      case 'pending':
        return '⏳';
      case 'failed':
        return '❌';
      default:
        return '❓';
    }
  };

  // 获取交易状态颜色
  const getStatusColor = (status: Transaction['status']) => {
    switch (status) {
      case 'confirmed':
        return 'text-green-600';
      case 'pending':
        return 'text-yellow-600';
      case 'failed':
        return 'text-red-600';
      default:
        return 'text-gray-600';
    }
  };

  // 打开区块浏览器
  const openInExplorer = (txHash: string) => {
    if (currentNetwork.blockExplorerUrl) {
      const url = `${currentNetwork.blockExplorerUrl}/tx/${txHash}`;
      window.open(url, '_blank');
    }
  };

  const displayTransactions = transactions
    .filter(tx => tx.chainId === currentNetwork.chainId)
    .slice(0, limit);

  if (displayTransactions.length === 0) {
    return (
      <div className="text-center py-4 px-5 text-gray-500" key={key}>
        <div className="flex items-center mb-6">
          <Button
            type="text"
            icon={<ArrowLeftOutlined />}
            onClick={handleBack}
          />
          <h1 className="text-xl font-semibold ml-2">{t('transactions.transactionDetails')}</h1>
        </div>

        <div className="text-5xl mb-4">📝</div>
        <p className="text-base mb-2 font-medium">{t('transactions.noTransactions')}</p>
        <p className="text-sm text-gray-400">{t('transactions.noTransactionsDesc')}</p>
      </div>
    );
  }

  return (
    <div key={key}>
      <div className="flex items-center mb-4">
        <Button
          type="text"
          icon={<ArrowLeftOutlined />}
          onClick={handleBack}
        />
        <h1 className="text-xl font-semibold ml-2">{t('transactions.transactionDetails')}</h1>
      </div>
      <div className="flex items-center mb-6">
      </div>
      {displayTransactions.map((transaction) => {
        const type = getTransactionType(transaction);
        const isOutgoing = type === 'sent';

        return (
          <div
            key={transaction.hash}
            className="card-modern p-4 hover:shadow-lg transition-all duration-200 cursor-pointer"
            onClick={() => openInExplorer(transaction.hash)}
          >
            <div className="flex items-center justify-between">
              {/* 交易信息 */}
              <div className="flex items-center space-x-3">
                {/* 方向图标 */}
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center text-lg ${isOutgoing
                    ? 'bg-red-50 text-red-600'
                    : 'bg-green-50 text-green-600'
                    }`}
                >
                  {isOutgoing ? '↗️' : '↙️'}
                </div>

                {/* 交易详情 */}
                <div className="flex-1">
                  <div className="flex items-center space-x-2">
                    <span className="font-medium text-gray-900">
                      {isOutgoing ? t('transactions.sent') : t('transactions.received')}
                    </span>
                    <span className={`text-xs ${getStatusColor(transaction.status)}`}>
                      {getStatusIcon(transaction.status)}
                    </span>
                  </div>

                  <div className="text-sm text-gray-500 mt-1">
                    {isOutgoing ? t('transactions.to') : t('transactions.from')}{' '}
                    <span className="font-mono">
                      {formatAddress(isOutgoing ? transaction.to : transaction.from)}
                    </span>
                  </div>

                  <div className="text-xs text-gray-400 mt-1">
                    {formatTime(transaction.timestamp)}
                  </div>
                </div>
              </div>

              {/* 金额 */}
              <div className="text-right">
                <div
                  className={`font-semibold ${isOutgoing ? 'text-red-600' : 'text-green-600'
                    }`}
                >
                  {isOutgoing ? '-' : '+'}
                  {formatAmount(transaction.value)} {currentNetwork.nativeCurrency.symbol}
                </div>

                {transaction.status === 'pending' && (
                  <div className="text-xs text-yellow-600 mt-1">
                    {t('transactions.processing')}
                  </div>
                )}
              </div>
            </div>

            {/* Gas 费用信息（仅发送交易显示） */}
            {isOutgoing && (
              <div className="mt-3 pt-3 border-t border-gray-100">
                <div className="flex justify-between items-center text-xs text-gray-500">
                  <span>{t('transactions.networkFee')}</span>
                  <span>
                    {formatAmount(
                      (BigInt(transaction.gasPrice) * BigInt(transaction.gasLimit)).toString()
                    )} {currentNetwork.nativeCurrency.symbol}
                  </span>
                </div>
              </div>
            )}
          </div>
        );
      })}

      {/* 查看更多按钮 */}
      {transactions.length > limit && (
        <button className="btn-ghost w-full py-3 text-blue-600 hover:text-blue-700">
          {t('transactions.viewMore')}
        </button>
      )}
    </div>
  );
}

// 交易详情模态框
interface TransactionDetailProps {
  transaction: Transaction | null;
  onClose: () => void;
}

export function TransactionDetail({ transaction, onClose }: TransactionDetailProps) {
  const { currentNetwork } = useWalletStore();
  const { t } = useTranslation();

  if (!transaction) return null;

  const formatAmount = (value: string) => {
    return RpcService.formatBalance(value);
  };

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      // 这里可以添加复制成功的提示
    } catch (error) {
      console.error('Failed to copy:', error);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="card-modern max-w-md w-full max-h-[80vh] overflow-y-auto">
        {/* 标题栏 */}
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-bold text-gray-800">{t('transactions.transactionDetails')}</h3>
          <button
            onClick={onClose}
            className="btn-icon text-gray-500 hover:text-gray-700"
          >
            ✕
          </button>
        </div>

        {/* 交易状态 */}
        <div className="text-center mb-6">
          <div className="text-4xl mb-2">
            {transaction.status === 'confirmed' ? '✅' :
              transaction.status === 'pending' ? '⏳' : '❌'}
          </div>
          <div className="text-lg font-semibold text-gray-800">
            {transaction.status === 'confirmed' ? t('transactions.transactionSuccess') :
              transaction.status === 'pending' ? t('transactions.transactionProcessing') : t('transactions.transactionFailed')}
          </div>
        </div>

        {/* 交易信息 */}
        <div className="space-y-4">
          <DetailItem
            label={t('transactions.hash')}
            value={transaction.hash}
            copyable
            onCopy={() => copyToClipboard(transaction.hash)}
          />

          <DetailItem
            label={t('transactions.status')}
            value={
              transaction.status === 'confirmed' ? t('transactions.confirmed') :
                transaction.status === 'pending' ? t('transactions.pending') : t('transactions.failed')
            }
          />

          <DetailItem
            label={t('transactions.amount')}
            value={`${formatAmount(transaction.value)} ${currentNetwork.nativeCurrency.symbol}`}
          />

          <DetailItem
            label={t('transactions.sender')}
            value={transaction.from}
            copyable
            onCopy={() => copyToClipboard(transaction.from)}
          />

          <DetailItem
            label={t('transactions.receiver')}
            value={transaction.to}
            copyable
            onCopy={() => copyToClipboard(transaction.to)}
          />

          <DetailItem
            label={t('transactions.networkFee')}
            value={`${formatAmount(
              (BigInt(transaction.gasPrice) * BigInt(transaction.gasLimit)).toString()
            )} ${currentNetwork.nativeCurrency.symbol}`}
          />

          <DetailItem
            label={t('transactions.gasPrice')}
            value={`${parseInt(transaction.gasPrice, 16)} Gwei`}
          />

          <DetailItem
            label={t('transactions.gasLimit')}
            value={parseInt(transaction.gasLimit, 16).toLocaleString()}
          />

          <DetailItem
            label={t('transactions.nonce')}
            value={transaction.nonce.toString()}
          />

          <DetailItem
            label={t('transactions.time')}
            value={new Date(transaction.timestamp).toLocaleString()}
          />
        </div>

        {/* 操作按钮 */}
        <div className="mt-6 pt-4 border-t border-gray-200">
          <button
            onClick={() => {
              if (currentNetwork.blockExplorerUrl) {
                window.open(`${currentNetwork.blockExplorerUrl}/tx/${transaction.hash}`, '_blank');
              }
            }}
            className="btn-primary w-full"
          >
            {t('transactions.viewInExplorer')}
          </button>
        </div>
      </div>
    </div>
  );
}

// 详情项组件
interface DetailItemProps {
  label: string;
  value: string;
  copyable?: boolean;
  onCopy?: () => void;
}

function DetailItem({ label, value, copyable, onCopy }: DetailItemProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    onCopy?.();
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex justify-between items-start">
      <span className="text-sm text-gray-600 w-20 flex-shrink-0">{label}</span>
      <div className="flex-1 text-right">
        <span className="text-sm text-gray-900 break-all">{value}</span>
        {copyable && (
          <button
            onClick={handleCopy}
            className="ml-2 text-xs text-blue-600 hover:text-blue-700"
          >
            {copied ? '✓' : '📋'}
          </button>
        )}
      </div>
    </div>
  );
}