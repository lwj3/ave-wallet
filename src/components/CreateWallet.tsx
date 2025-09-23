import React, { useState } from 'react';
import { useWalletStore } from '../store/walletStore';
import { Button, Card, Input, Checkbox, message } from 'antd';
import { LockOutlined, KeyOutlined, SafetyOutlined } from '@ant-design/icons';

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

  const handleCreateWallet = async () => {
    if (password !== confirmPassword) {
      setError('密码不匹配');
      return;
    }
    
    if (password.length < 8) {
      setError('密码长度至少8位');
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
        setError(result.error || '创建钱包失败');
      }
    } catch (err) {
      setError('创建钱包时发生错误');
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
      // 跳转到欢迎页面，让 useEffect 重新检查状态
      window.location.reload();
    }
  };

  if (step === 'password') {
    return (
      <div className="w-full h-full bg-white p-6 font-sans">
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
              创建新钱包
            </h1>
          </div>
          
          <p className="text-gray-600 mb-6">
            请设置一个安全的密码来保护您的钱包
          </p>
          
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                设置密码
              </label>
              <Input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="请输入密码（至少8位）"
                size="large"
                prefix={<KeyOutlined />}
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                确认密码
              </label>
              <Input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="请再次输入密码"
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
              {isLoading ? '创建中...' : '创建钱包'}
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  if (step === 'mnemonic') {
    const words = mnemonic.split(' ');
    
    return (
      <div className="w-full h-full bg-white p-6 font-sans overflow-auto">
        <Card 
          className="w-full max-w-md mx-auto shadow-lg"
          style={{ borderRadius: '0.75rem' }}
        >
          <div className="text-center">
            <div 
              className="w-16 h-16 bg-gradient-to-r from-green-500 to-blue-500 rounded-2xl mx-auto mb-4 flex items-center justify-center text-2xl text-white"
              style={{ borderRadius: '1rem' }}
            >
              🔐
            </div>
            <h1 className="text-xl font-bold text-gray-800 mb-2">
              保存助记词
            </h1>
            <p className="text-gray-600">
              请安全保存以下助记词，它是恢复钱包的唯一方式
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
            <div className="bg-red-50 border border-red-200 rounded-xl p-4" style={{ borderRadius: '0.75rem' }}>
              <Checkbox 
                checked={mnemonicConfirmed} 
                onChange={(e) => setMnemonicConfirmed(e.target.checked)}
              >
                <span>
                  <span className="font-semibold text-red-600">重要提示：</span>
                  我已安全保存助记词，理解丢失助记词将无法恢复钱包
                </span>
              </Checkbox>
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
              完成
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  return null;
}