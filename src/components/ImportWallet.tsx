import React, { useState, useEffect } from 'react';
import { useWalletStore } from '../store/walletStore';
import { WalletService } from '../services/walletService';
import { Button, Card, Input, message } from 'antd';
import { KeyOutlined, LockOutlined, ImportOutlined } from '@ant-design/icons';
import { useTranslation } from '../hooks/useTranslation';

interface ImportWalletProps {
  onBack?: () => void;
  onSuccess?: () => void;
}

export function ImportWallet({ onBack, onSuccess }: ImportWalletProps) {
  const { importWallet } = useWalletStore();
  const [mnemonic, setMnemonic] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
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

  const handleImportWallet = async () => {
    // 验证助记词
    if (!WalletService.validateMnemonic(mnemonic)) {
      setError(t('import.invalidMnemonic'));
      return;
    }
    
    // 验证密码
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
      const result = await importWallet(mnemonic.trim(), password);
      if (result.success) {
        if (onSuccess) {
          onSuccess();
        }
        // 导入成功，重新加载页面
        window.location.reload();
      } else {
        setError(result.error || t('common.error'));
      }
    } catch (err) {
      setError(t('common.error'));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full h-full bg-white p-6 font-sans overflow-auto" key={key}>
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
            {t('import.title')}
          </h1>
        </div>
        
        <p className="text-gray-600 mb-6">
          {t('import.enterMnemonic')}
        </p>

        <div className="space-y-6">
          {/* 助记词输入 */}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center">
                <span className="mr-2">🔑</span>
                {t('import.enterMnemonic')}
              </label>
              <Input.TextArea
                value={mnemonic}
                onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setMnemonic(e.target.value)}
                placeholder={t('import.mnemonicPlaceholder')}
                rows={4}
                className="text-sm"
              />
              <div className="flex justify-between items-center mt-2">
                <div className="text-xs text-gray-500">
                  {t('import.wordCount')}: {mnemonic.trim().split(/\s+/).filter(word => word.length > 0).length} {t('import.supportedWords')}
                </div>
                <div className="text-xs text-blue-600">
                  {t('import.supportedWords')}
                </div>
              </div>
            </div>
          </div>

          {/* 密码设置 */}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center">
                <span className="mr-2">🔐</span>
                {t('import.setPassword')}
              </label>
              <Input
                type="password"
                value={password}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)}
                placeholder={t('create.passwordRequired')}
                size="large"
                prefix={<LockOutlined />}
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
                prefix={<LockOutlined />}
              />
            </div>
          </div>

          {/* 错误信息 */}
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-red-600 text-sm" style={{ borderRadius: '0.75rem' }}>
              <div className="flex items-center">
                <span className="mr-2">⚠️</span>
                {error}
              </div>
            </div>
          )}
        </div>
        
        <div className="mt-8">
          <Button
            type="primary"
            size="large"
            onClick={handleImportWallet}
            loading={isLoading}
            disabled={isLoading || !mnemonic.trim() || !password || !confirmPassword}
            className="w-full py-6 text-base font-semibold rounded-xl"
            style={{ borderRadius: '0.75rem' }}
          >
            <ImportOutlined className="mr-2" />
            {isLoading ? t('import.importing') : t('import.importWallet')}
          </Button>
        </div>
      </Card>
    </div>
  );
}