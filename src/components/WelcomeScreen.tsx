import React from 'react';
import { Button } from './ui/button';

interface WelcomeScreenProps {
  onCreateWallet?: () => void;
  onImportWallet?: () => void;
}

export function WelcomeScreen({ onCreateWallet, onImportWallet }: WelcomeScreenProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-full p-6 gradient-primary font-sans">
      <div className="w-full max-w-sm card-modern glass-effect fade-in">
        {/* 标题区域 */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl mx-auto mb-4 flex items-center justify-center text-2xl">🦋</div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Ave Wallet
          </h1>
          <p className="text-base text-gray-600">
            安全、简单、强大的数字钱包
          </p>
        </div>
        
        {/* 按钮区域 */}
        <div className="flex flex-col gap-4">
          <Button
            onClick={onCreateWallet}
            className="btn-primary w-full mb-4"
            variant="default"
          >
            创建新钱包
          </Button>
          
          <Button
            onClick={onImportWallet}
            className="btn-secondary w-full"
            variant="secondary"
          >
            导入现有钱包
          </Button>
        </div>
        
        {/* 底部说明 */}
        <div className="text-center mt-6 text-xs text-gray-400">
          通过创建或导入钱包，您同意我们的
          <span className="text-blue-600 underline cursor-pointer">服务条款</span>
        </div>
      </div>
    </div>
  );
}