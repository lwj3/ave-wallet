import React, { useState, useEffect } from 'react';
import { ArrowLeft, Copy, QrCode, Check } from 'lucide-react';
import { useWalletStore } from '~/store/walletStore';
import { Button, Card, message } from 'antd';
import { CopyOutlined, CheckOutlined, ArrowLeftOutlined } from '@ant-design/icons';
import { useTranslation } from '../hooks/useTranslation';

interface ReceiveProps {
  onBack: () => void;
}

export function Receive({ onBack }: ReceiveProps) {
  const [copied, setCopied] = useState(false);
  const { wallet, currentNetwork } = useWalletStore();
  const { t } = useTranslation();
  const currentAccount = wallet?.accounts[wallet?.currentAccountIndex || 0];

  const handleCopyAddress = async () => {
    if (currentAccount?.address) {
      await navigator.clipboard.writeText(currentAccount.address);
      setCopied(true);
      message.success(t('common.copied'));
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const formatAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  return (
    <div className="h-full flex flex-col p-4">
      <div className="flex items-center mb-6">
        <Button 
          type="text" 
          icon={<ArrowLeftOutlined />} 
          onClick={onBack}
        />
        <h1 className="text-xl font-semibold ml-2">{t('receive.title')} {currentNetwork.nativeCurrency.symbol}</h1>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center space-y-6">
        {/* 二维码占位符 */}
        <Card className="w-full max-w-xs">
          <div className="p-6">
            <div className="aspect-square bg-gray-100 rounded-lg flex items-center justify-center">
              <QrCode className="h-24 w-24 text-gray-400" />
            </div>
          </div>
        </Card>

        {/* 地址信息 */}
        <Card className="w-full max-w-xs">
          <div className="p-6">
            <h3 className="text-center text-sm font-semibold mb-4">{t('receive.yourAddress', { network: currentNetwork.name })}</h3>
            <div className="space-y-4">
              <div className="text-center">
                <div className="font-mono text-sm bg-gray-100 p-3 rounded-lg break-all">
                  {currentAccount?.address}
                </div>
              </div>

              <Button
                onClick={handleCopyAddress}
                type={copied ? "default" : "primary"}
                className="w-full"
              >
                {copied ? (
                  <>
                    <CheckOutlined className="mr-2" />
                    {t('receive.copied')}
                  </>
                ) : (
                  <>
                    <CopyOutlined className="mr-2" />
                    {t('receive.copyAddress')}
                  </>
                )}
              </Button>
            </div>
          </div>
        </Card>

        {/* 提示信息 */}
        <div className="bg-blue-50 p-4 rounded-lg max-w-xs">
          <p className="text-sm text-blue-800 text-center">
            ⚠️ {t('receive.warning', { symbol: currentNetwork.nativeCurrency.symbol, network: currentNetwork.name })}
          </p>
        </div>
      </div>
    </div>
  );
}