import React, { useState } from 'react';
import { Button } from '~/components/ui/button';
import { Input } from '~/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '~/components/ui/card';
import { ArrowLeft, Send } from 'lucide-react';
import { useWalletStore } from '~/store/walletStore';
import { walletService } from '~/services/walletService';
import { ethers } from 'ethers';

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
  const currentAccount = wallet?.accounts[wallet?.currentAccountIndex || 0];

  const handleEstimateGas = async () => {
    if (!recipient || !amount || !currentAccount) {
      setError('请填写完整信息');
      return;
    }

    setIsEstimating(true);
    setError('');
    
    try {
      // 验证地址格式
      if (!ethers.isAddress(recipient)) {
        throw new Error('无效的以太坊地址');
      }

      // 估算gas费用
      const estimation = await walletService.estimateGas(
        currentAccount.address,
        recipient,
        amount,
        '0x',
        currentNetwork
      );

      setGasLimit(estimation.gasLimit);
      setGasPrice(estimation.gasPrice);
      
      // 计算总费用
      const totalFee = (
        BigInt(estimation.gasLimit) * BigInt(estimation.gasPrice)
      ).toString();
      setEstimatedFee(ethers.formatEther(totalFee));
      
    } catch (error) {
      console.error('Gas estimation failed:', error);
      setError('Gas估算失败，请检查网络连接');
    } finally {
      setIsEstimating(false);
    }
  };

  const handleSendTransaction = async () => {
    if (!recipient || !amount || !gasLimit || !gasPrice || !currentAccount) {
      setError('请完成gas估算');
      return;
    }

    setIsSending(true);
    setError('');

    try {
      const txHash = await walletService.sendTransaction(
        currentAccount.privateKey,
        recipient,
        amount,
        gasLimit,
        gasPrice,
        currentNetwork
      );

      // 添加交易到历史记录
      const transaction = {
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
      console.log('Transaction sent:', transaction);
      
      // 返回主界面
      onBack();
    } catch (error) {
      console.error('Transaction failed:', error);
      setError('交易发送失败');
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="h-full flex flex-col p-4">
      <div className="flex items-center mb-6">
        <Button variant="ghost" size="icon" onClick={onBack}>
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <h1 className="text-xl font-semibold ml-2">发送 {currentNetwork.nativeCurrency.symbol}</h1>
      </div>

      <div className="space-y-4 flex-1">
        {/* 账户余额 */}
        <Card>
          <CardContent className="p-4">
            <div className="text-center">
              <div className="text-sm text-muted-foreground">可用余额</div>
              <div className="text-2xl font-bold">
                {currentAccount?.balance || '0'} {currentNetwork.nativeCurrency.symbol}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* 收款地址 */}
        <div className="space-y-2">
          <label className="text-sm font-medium">收款地址</label>
          <Input
            value={recipient}
            onChange={(e) => setRecipient(e.target.value)}
            placeholder="输入以太坊地址"
          />
        </div>

        {/* 发送金额 */}
        <div className="space-y-2">
          <label className="text-sm font-medium">金额</label>
          <div className="relative">
            <Input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.0"
              step="0.000001"
            />
            <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-sm text-muted-foreground">
              {currentNetwork.nativeCurrency.symbol}
            </div>
          </div>
        </div>

        {/* Gas费用设置 */}
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Gas费用</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs">Gas Limit</label>
                <Input
                  value={gasLimit}
                  onChange={(e) => setGasLimit(e.target.value)}
                  placeholder="21000"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs">Gas Price (Gwei)</label>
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
              variant="outline"
              className="w-full"
              onClick={handleEstimateGas}
              disabled={isEstimating || !recipient || !amount}
            >
              {isEstimating ? '估算中...' : '估算Gas费用'}
            </Button>

            {estimatedFee && (
              <div className="text-center p-2 bg-muted rounded">
                <div className="text-xs text-muted-foreground">预估费用</div>
                <div className="font-medium">{estimatedFee} {currentNetwork.nativeCurrency.symbol}</div>
              </div>
            )}
          </CardContent>
        </Card>

        {error && (
          <div className="text-sm text-destructive text-center p-2 bg-destructive/10 rounded">
            {error}
          </div>
        )}
      </div>

      {/* 发送按钮 */}
      <Button
        onClick={handleSendTransaction}
        disabled={isSending || !recipient || !amount || !gasPrice}
        className="w-full mt-4"
        size="lg"
      >
        {isSending ? (
          '发送中...'
        ) : (
          <>
            <Send className="h-4 w-4 mr-2" />
            发送交易
          </>
        )}
      </Button>
    </div>
  );
}