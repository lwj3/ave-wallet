import React, { useState } from 'react';
import { useWalletStore } from '../store/walletStore';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/card';

// 简单的复选框组件实现
const SimpleCheckbox = ({ 
  checked, 
  onChange, 
  children
}: { 
  checked: boolean; 
  onChange: (checked: boolean) => void; 
  children: React.ReactNode;
}) => (
  <div className="flex items-start space-x-3">
    <button
      type="button"
      className={`flex items-center justify-center w-5 h-5 rounded border-2 mt-0.5 ${
        checked 
          ? 'bg-blue-600 border-blue-600 text-white' 
          : 'border-gray-300 bg-white'
      }`}
      onClick={() => onChange(!checked)}
    >
      {checked && (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
        </svg>
      )}
    </button>
    <label 
      className="text-sm text-gray-700 leading-relaxed cursor-pointer"
      onClick={() => onChange(!checked)}
    >
      {children}
    </label>
  </div>
);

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
        <Card className="w-full max-w-md mx-auto shadow-lg">
          <CardHeader>
            <div className="flex items-center">
              <Button
                onClick={onBack}
                variant="ghost"
                size="icon"
                className="mr-2"
              >
                ←
              </Button>
              <CardTitle className="text-xl font-bold text-gray-800">
                创建新钱包
              </CardTitle>
            </div>
            <CardDescription>
              请设置一个安全的密码来保护您的钱包
            </CardDescription>
          </CardHeader>
          
          <CardContent className="space-y-6">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  设置密码
                </label>
                <Input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="请输入密码（至少8位）"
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
                />
              </div>
            </div>

            {/* 错误信息 */}
            {error && (
              <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-red-600 text-sm">
                <div className="flex items-center">
                  <span className="mr-2">⚠️</span>
                  {error}
                </div>
              </div>
            )}
          </CardContent>
          
          <CardFooter>
            <Button
              onClick={handleCreateWallet}
              disabled={isLoading || !password || !confirmPassword}
              className="w-full py-6 text-base font-semibold rounded-xl"
              variant={isLoading || !password || !confirmPassword ? "secondary" : "default"}
            >
              {isLoading ? (
                <div className="flex items-center justify-center">
                  <div className="shimmer w-4 h-4 rounded mr-2"></div>
                  创建中...
                </div>
              ) : (
                '创建钱包'
              )}
            </Button>
          </CardFooter>
        </Card>
      </div>
    );
  }

  if (step === 'mnemonic') {
    const words = mnemonic.split(' ');
    
    return (
      <div className="w-full h-full bg-white p-6 font-sans overflow-auto">
        <Card className="w-full max-w-md mx-auto shadow-lg">
          <CardHeader className="text-center">
            <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-blue-500 rounded-2xl mx-auto mb-4 flex items-center justify-center text-2xl text-white">
              🔐
            </div>
            <CardTitle className="text-xl font-bold text-gray-800">
              保存助记词
            </CardTitle>
            <CardDescription>
              请安全保存以下助记词，它是恢复钱包的唯一方式
            </CardDescription>
          </CardHeader>
          
          <CardContent className="space-y-6">
            {/* 助记词显示 */}
            <div className="bg-gradient-to-br from-yellow-50 to-orange-50 border-2 border-yellow-200 rounded-xl p-4">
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
            <div className="bg-red-50 border border-red-200 rounded-xl p-4">
              <SimpleCheckbox
                checked={mnemonicConfirmed}
                onChange={setMnemonicConfirmed}
              >
                <span>
                  <span className="font-semibold text-red-600">重要提示：</span>
                  我已安全保存助记词，理解丢失助记词将无法恢复钱包
                </span>
              </SimpleCheckbox>
            </div>
          </CardContent>
          
          <CardFooter>
            <Button
              onClick={handleFinish}
              disabled={!mnemonicConfirmed}
              className="w-full py-6 text-base font-semibold rounded-xl"
              variant={mnemonicConfirmed ? "default" : "secondary"}
            >
              完成
            </Button>
          </CardFooter>
        </Card>
      </div>
    );
  }

  return null;
}