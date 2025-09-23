import React, { useState, useEffect, useReducer } from 'react';
import { ArrowLeft, Send } from 'lucide-react';
import { useWalletStore } from '~/store/walletStore';
import { WalletService } from '~/services/walletService';
import { RpcService } from '~/services/rpcService';
import { ethers } from 'ethers';
import { Button, Card, Input, message } from 'antd';
import { ArrowLeftOutlined, SendOutlined } from '@ant-design/icons';
import { useTranslation } from '../hooks/useTranslation';

interface SendTransactionProps {
  onBack: () => void;
}

export function SendTransaction({ onBack }: SendTransactionProps) {
  const [recipient, setRecipient] = useState('');
  const [amount, setAmount] = useState('');
  const [gasLimit, setGasLimit] = useState('21000');
  const [gasPrice, setGasPrice] = useState('');
  const [isEstimating, setIsEstimating] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [estimatedFee, setEstimatedFee] = useState('');
  const [error, setError] = useState('');

  const { wallet, currentNetwork } = useWalletStore();
  const { t } = useTranslation();
  const currentAccount = wallet?.accounts[wallet?.currentAccountIndex || 0];

  const handleEstimateGas = async () => {
    if (!recipient || !amount || !currentAccount) {
      setError(t('send.fillAllFields'));
      return;
    }

    setIsEstimating(true);
    setError('');
    
    try {
      // 验证地址格式
      if (!ethers.isAddress(recipient)) {
        throw new Error(t('send.invalidAddress'));
      }

      // 估算gas费用
      const estimation = await RpcService.estimateGas(currentNetwork, {
        from: currentAccount.address,
        to: recipient,
        value: ethers.parseEther(amount).toString()
      });

      setGasLimit(estimation);
      
      // 获取当前 gas 价格
      const currentGasPrice = await RpcService.getGasPrice(currentNetwork);
      setGasPrice(currentGasPrice);
      
      // 计算总费用
      const totalFee = (
        BigInt(estimation) * BigInt(currentGasPrice)
      ).toString();
      setEstimatedFee(ethers.formatEther(totalFee));
      
    } catch (error) {
      console.error('Gas estimation failed:', error);
      setError(t('send.gasEstimationFailed'));
    } finally {
      setIsEstimating(false);
    }
  };

  const handleSendTransaction = async () => {
    if (!recipient || !amount || !gasLimit || !gasPrice || !currentAccount) {
      setError(t('send.completeGasEstimation'));
      return;
    }

    setIsSending(true);
    setError('');

    try {
      // 获取 nonce
      const nonce = await RpcService.getTransactionCount(currentNetwork, currentAccount.address);
      
      // 构造交易对象
      const transaction = {
        to: recipient,
        value: ethers.parseEther(amount).toString(),
        gasLimit: gasLimit,
        gasPrice: gasPrice,
        nonce: nonce,
        chainId: currentNetwork.chainId
      };

      // 签名交易
      const signedTx = await WalletService.signTransaction(currentAccount.privateKey, transaction);

      // 发送交易
      const txHash = await RpcService.sendRawTransaction(currentNetwork, signedTx);

      // 添加交易到历史记录
      const transactionRecord = {
        hash: txHash,
        from: currentAccount.address,
        to: recipient,
        value: amount,
        gasPrice,
        gasLimit,
        timestamp: Date.now(),
        status: 'pending' as const
      };

      // 这里应该调用store的方法添加交易
      console.log('Transaction sent:', transactionRecord);
      message.success(t('send.transactionSent'));
      
      // 返回主界面
      window.dispatchEvent(new CustomEvent('backToDashboard'));
    } catch (error) {
      console.error('Transaction failed:', error);
      setError(t('send.transactionFailed'));
      message.error(t('send.transactionFailed'));
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="h-full flex flex-col p-4">
      <div className="flex items-center mb-6">
        <Button 
          type="text" 
          icon={<ArrowLeftOutlined />} 
          onClick={onBack}
        />
        <h1 className="text-xl font-semibold ml-2">{t('send.title')} {currentNetwork.nativeCurrency.symbol}</h1>
      </div>

      <div className="space-y-4 flex-1">
        {/* 账户余额 */}
        <Card>
          <div className="p-4">
            <div className="text-center">
              <div className="text-sm text-gray-500">{t('send.balance')}</div>
              <div className="text-2xl font-bold">
                {currentAccount?.balance || '0'} {currentNetwork.nativeCurrency.symbol}
              </div>
            </div>
          </div>
        </Card>

        {/* 收款地址 */}
        <div className="space-y-2">
          <label className="text-sm font-medium">{t('send.recipient')}</label>
          <Input
            value={recipient}
            onChange={(e) => setRecipient(e.target.value)}
            placeholder={t('send.recipient')}
          />
        </div>

        {/* 发送金额 */}
        <div className="space-y-2">
          <label className="text-sm font-medium">{t('send.amount')}</label>
          <div className="relative">
            <Input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.0"
              step="0.000001"
            />
            <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-sm text-gray-500">
              {currentNetwork.nativeCurrency.symbol}
            </div>
          </div>
        </div>

        {/* Gas费用设置 */}
        <Card>
          <div className="p-4">
            <h3 className="text-sm font-semibold mb-3">{t('send.gasFee')}</h3>
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs">{t('send.gasLimit')}</label>
                  <Input
                    value={gasLimit}
                    onChange={(e) => setGasLimit(e.target.value)}
                    placeholder="21000"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs">{t('send.gasPrice')}</label>
                  <Input
                    value={gasPrice ? ethers.formatUnits(gasPrice, 'gwei') : ''}
                    onChange={(e) => {
                      const gwei = e.target.value;
                      if (gwei) {
                        setGasPrice(ethers.parseUnits(gwei, 'gwei').toString());
                      } else {
                        setGasPrice('');
                      }
                    }}
                    placeholder="20"
                  />
                </div>
              </div>
              
              <Button
                onClick={handleEstimateGas}
                disabled={isEstimating || !recipient || !amount}
                className="w-full"
              >
                {isEstimating ? t('send.estimateGasInProgress') : t('send.estimateGas')}
              </Button>

              {estimatedFee && (
                <div className="text-center p-2 bg-gray-100 rounded">
                  <div className="text-xs text-gray-500">{t('send.estimatedFee')}</div>
                  <div className="font-medium">{estimatedFee} {currentNetwork.nativeCurrency.symbol}</div>
                </div>
              )}
            </div>
          </div>
        </Card>

        {error && (
          <div className="text-sm text-red-500 text-center p-2 bg-red-50 rounded">
            {error}
          </div>
        )}
      </div>

      {/* 发送按钮 */}
      <Button
        type="primary"
        onClick={handleSendTransaction}
        loading={isSending}
        disabled={isSending || !recipient || !amount || !gasPrice}
        className="w-full mt-4"
        size="large"
      >
        {isSending ? (
          t('send.sending')
        ) : (
          <>
            <SendOutlined className="mr-2" />
            {t('send.sendTransaction')}
          </>
        )}
      </Button>
    </div>
  );
}