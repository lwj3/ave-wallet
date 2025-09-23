import React from 'react';
import { Button, Card } from 'antd';
import { LockOutlined, ImportOutlined } from '@ant-design/icons';

interface WelcomeScreenProps {
  onCreateWallet?: () => void;
  onImportWallet?: () => void;
}

export function WelcomeScreen({ onCreateWallet, onImportWallet }: WelcomeScreenProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-full p-6 gradient-primary font-sans">
      <Card 
        className="w-full max-w-sm glass-effect fade-in border-0 shadow-xl bg-white/80 backdrop-blur-xl"
        style={{ borderRadius: '0.75rem' }}
      >
        <div className="text-center">
          <div 
            className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl mx-auto mb-4 flex items-center justify-center text-2xl text-white"
            style={{ borderRadius: '1rem' }}
          >
            🦋
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Ave Wallet
          </h1>
          <p className="text-base text-gray-600">
            安全、简单、强大的数字钱包
          </p>
        </div>
        
        <div className="flex flex-col gap-4 mt-8">
          <Button
            type="primary"
            size="large"
            onClick={onCreateWallet}
            className="w-full py-6 text-base font-semibold rounded-xl transition-all duration-200 transform hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl"
            style={{ borderRadius: '0.75rem' }}
          >
            <LockOutlined className="mr-2" />
            创建新钱包
          </Button>
          
          <Button
            size="large"
            onClick={onImportWallet}
            className="w-full py-6 text-base font-semibold rounded-xl transition-all duration-200 transform hover:scale-105 active:scale-95 shadow-md hover:shadow-lg"
            style={{ borderRadius: '0.75rem' }}
          >
            <ImportOutlined className="mr-2" />
            导入现有钱包
          </Button>
        </div>
        
        <div className="text-center mt-6">
          <p className="text-xs text-gray-400">
            通过创建或导入钱包，您同意我们的
            <span className="text-blue-600 underline cursor-pointer hover:text-blue-800">服务条款</span>
          </p>
        </div>
      </Card>
    </div>
  );
}