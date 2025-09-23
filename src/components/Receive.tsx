import React, { useState } from 'react';
import { Button } from '~/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '~/components/ui/card';
import { ArrowLeft, Copy, QrCode, Check } from 'lucide-react';
import { useWalletStore } from '~/store/walletStore';

interface ReceiveProps {
  onBack: () => void;
}

export function Receive({ onBack }: ReceiveProps) {
  const [copied, setCopied] = useState(false);
  const { wallet, currentNetwork } = useWalletStore();
  const currentAccount = wallet?.accounts[wallet?.currentAccountIndex || 0];

  const handleCopyAddress = async () => {
    if (currentAccount?.address) {
      await navigator.clipboard.writeText(currentAccount.address);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const formatAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  return (
    <div className="h-full flex flex-col p-4">
      <div className="flex items-center mb-6">
        <Button variant="ghost" size="icon" onClick={onBack}>
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <h1 className="text-xl font-semibold ml-2">接收 {currentNetwork.nativeCurrency.symbol}</h1>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center space-y-6">
        {/* 二维码占位符 */}
        <Card className="w-full max-w-xs">
          <CardContent className="p-6">
            <div className="aspect-square bg-muted rounded-lg flex items-center justify-center">
              <QrCode className="h-24 w-24 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>

        {/* 地址信息 */}
        <Card className="w-full">
          <CardHeader>
            <CardTitle className="text-center text-sm">您的 {currentNetwork.name} 地址</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-center">
              <div className="font-mono text-sm bg-muted p-3 rounded-lg break-all">
                {currentAccount?.address}
              </div>
            </div>

            <Button
              onClick={handleCopyAddress}
              variant="outline"
              className="w-full"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 mr-2" />
                  已复制
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 mr-2" />
                  复制地址
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        {/* 提示信息 */}
        <div className="bg-blue-50 p-4 rounded-lg">
          <p className="text-sm text-blue-800 text-center">
            ⚠️ 仅发送 {currentNetwork.nativeCurrency.symbol} 和 {currentNetwork.name} 代币到此地址
          </p>
        </div>
      </div>
    </div>
  );
}