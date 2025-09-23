import React, { useState, useEffect } from 'react';
import { useWalletStore } from '../store/walletStore';
import { Button, Card, Input, Checkbox, message } from 'antd';
import { LockOutlined, KeyOutlined, SafetyOutlined } from '@ant-design/icons';
import { useTranslation } from '../hooks/useTranslation';
import type { CheckboxChangeEvent } from 'antd/es/checkbox';

interface CreateWalletProps {
  onBack?: () => void;
  onSuccess?: (mnemonic: string) => void;
  onWalletCreated?: () => void; // 添加钱包创建完成后的回调
}

export function CreateWallet({ onBack, onSuccess, onWalletCreated }: CreateWalletProps) {
  const { createWallet } = useWalletStore();
  const [step, setStep] = useState<'password' | 'confirm' | 'mnemonic'>('password');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [mnemonic, setMnemonic] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [mnemonicConfirmed, setMnemonicConfirmed] = useState(false);
  const [key, setKey] = useState(0); // 用于强制重新渲染
  const { t } = useTranslation();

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

  const handleCreateWallet = async () => {
    if (password !== confirmPassword) {
      setError(t('create.passwordMismatch'));
      return;
    }
    
    if (password.length < 8) {
      setError(t('create.passwordMinLength'));
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      const result = await createWallet(password);
      if (result.success && result.mnemonic) {
        setMnemonic(result.mnemonic);
        setStep('mnemonic');
        if (onSuccess) {
          onSuccess(result.mnemonic);
        }
      } else {
        setError(result.error || t('common.error'));
      }
    } catch (err) {
      setError(t('common.error'));
    } finally {
      setIsLoading(false);
    }
  };

  const handleFinish = () => {
    if (mnemonicConfirmed) {
      // 钱包创建完成，通知父组件
      if (onWalletCreated) {
        onWalletCreated();
      }
    }
  };

  if (step === 'password') {
    return (
      <div className="flex flex-col items-center justify-center min-h-full p-6 gradient-primary font-sans w-full h-full bg-white  p-6 font-sans" key={key}>
        <Card 
          className="w-full max-w-md mx-auto shadow-lg"
          style={{ borderRadius: '0.75rem' }}
        >
          <div className="flex items-center mb-6">
            <Button
              type="text"
              icon={<span className="text-2xl">←</span>}
              onClick={onBack}
              className="mr-2"
            />
            <h1 className="text-xl font-bold text-gray-800">
              {t('create.title')}
            </h1>
          </div>
          
          <p className="text-gray-600 mb-6">
            {t('create.setPassword')}
          </p>
          
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                {t('create.setPassword')}
              </label>
              <Input
                type="password"
                value={password}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)}
                placeholder={t('create.passwordRequired')}
                size="large"
                prefix={<KeyOutlined />}
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                {t('create.confirmPassword')}
              </label>
              <Input
                type="password"
                value={confirmPassword}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setConfirmPassword(e.target.value)}
                placeholder={t('create.confirmPassword')}
                size="large"
                prefix={<KeyOutlined />}
              />
            </div>
          </div>

          {/* 错误信息 */}
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-red-600 text-sm mt-4" style={{ borderRadius: '0.75rem' }}>
              <div className="flex items-center">
                <span className="mr-2">⚠️</span>
                {error}
              </div>
            </div>
          )}
          
          <div className="mt-8">
            <Button
              type="primary"
              size="large"
              onClick={handleCreateWallet}
              loading={isLoading}
              disabled={isLoading || !password || !confirmPassword}
              className="w-full py-6 text-base font-semibold rounded-xl"
              style={{ borderRadius: '0.75rem' }}
            >
              <LockOutlined className="mr-2" />
              {isLoading ? t('create.creating') : t('create.createWallet')}
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  if (step === 'mnemonic') {
    const words = mnemonic.split(' ');
    
    return (
      <div className="w-full h-full bg-white p-6 font-sans overflow-auto" key={key}>
        <Card 
          className="w-full max-w-md mx-auto shadow-lg"
          style={{ borderRadius: '0.75rem' }}
        >
          <div className="text-center">
  
            <h1 className="text-xl font-bold text-gray-800 mb-2">
              {t('create.confirmMnemonic')}
            </h1>
            <p className="text-gray-600 text-xs">
              {t('create.mnemonicDesc')}
            </p>
          </div>
          
          <div className="space-y-6 mt-6">
            {/* 助记词显示 */}
            <div className="bg-gradient-to-br from-yellow-50 to-orange-50 border-2 border-yellow-200 rounded-xl p-4" style={{ borderRadius: '0.75rem' }}>
              <div className="grid grid-cols-3 gap-3">
                {words.map((word, index) => (
                  <div
                    key={index}
                    className="bg-white border border-gray-200 rounded-lg p-3 text-sm text-center shadow-sm"
                    style={{ borderRadius: '0.5rem' }} // 添加内联样式确保圆角生效
                  >
                    <div className="text-xs text-gray-400 mb-1">{index + 1}</div>
                    <div className="font-medium text-gray-800">{word}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* 确认复选框 */}
            <div className="bg-red-50 border border-red-200 rounded-xl p-2">
              <Checkbox 
                checked={mnemonicConfirmed} 
                onChange={(e: CheckboxChangeEvent) => setMnemonicConfirmed(e.target.checked)}
              >
                <span className='text-red-600 text-xs'>
                  {t('create.mnemonicWarning')}
                </span>
              </Checkbox>
            </div>
            
            <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-3">
              <p className="text-yellow-700 text-xs">
                {t('create.mnemonicConfirm')}
              </p>
            </div>
          </div>
          
          <div className="mt-8">
            <Button
              type="primary"
              size="large"
              onClick={handleFinish}
              disabled={!mnemonicConfirmed}
              className="w-full py-6 text-base font-semibold rounded-xl"
              style={{ borderRadius: '0.75rem' }}
            >
              {t('common.confirm')}
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  return null;
}