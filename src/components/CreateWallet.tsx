import React, { useState } from 'react';
import { useWalletStore } from '../store/walletStore';
import { Input } from './ui/input';
import { Button } from './ui/button';

interface CreateWalletProps {
  onBack?: () => void;
  onSuccess?: (mnemonic: string) => void;
}

export function CreateWallet({ onBack, onSuccess }: CreateWalletProps) {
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
      // 钱包创建完成，回到主界面
      window.location.reload();
    }
  };

  if (step === 'password') {
    return (
      <div className="w-full h-full bg-white p-6 font-sans">
        {/* 头部 */}
        <div className="flex items-center mb-8">
          <Button
            onClick={onBack}
            className="btn-icon text-gray-600 hover:text-gray-800 text-2xl"
            variant="ghost"
            size="icon"
          >
            ←
          </Button>
          <h2 className="text-xl font-bold ml-4 text-gray-800">
            创建新钱包
          </h2>
        </div>
        
        {/* 表单 */}
        <div className="mb-6">
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            设置密码
          </label>
          <Input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="请输入密码（至少8位）"
            className="input-primary mb-4"
          />
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            确认密码
          </label>
          <Input
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="请再次输入密码"
            className="input-primary"
          />
        </div>

        {/* 错误信息 */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6 text-red-600 text-sm fade-in">
            <div className="flex items-center">
              <span className="mr-2">⚠️</span>
              {error}
            </div>
          </div>
        )}

        <Button
          onClick={handleCreateWallet}
          disabled={isLoading || !password || !confirmPassword}
          className={`w-full py-4 text-base font-semibold border-none rounded-xl transition-all duration-200 ${
            isLoading || !password || !confirmPassword
              ? 'bg-gray-400 cursor-not-allowed'
              : 'btn-primary'
          }`}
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
      </div>
    );
  }

  if (step === 'mnemonic') {
    const words = mnemonic.split(' ');
    
    return (
      <div className="w-full h-full bg-white p-6 font-sans overflow-auto">
        {/* 头部 */}
        <div className="text-center mb-6">
          <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-blue-500 rounded-2xl mx-auto mb-4 flex items-center justify-center text-2xl">
            🔐
          </div>
          <h2 className="text-xl font-bold text-gray-800 mb-2">
            保存助记词
          </h2>
          <p className="text-sm text-gray-600">
            请安全保存以下助记词，它是恢复钱包的唯一方式
          </p>
        </div>

        {/* 助记词显示 */}
        <div className="card-modern bg-gradient-to-br from-yellow-50 to-orange-50 border-2 border-yellow-200 mb-6">
          <div className="grid grid-cols-3 gap-3">
            {words.map((word, index) => (
              <div
                key={index}
                className="bg-white border border-gray-200 rounded-lg p-3 text-sm text-center shadow-sm hover:shadow-md transition-shadow duration-200"
              >
                <div className="text-xs text-gray-400 mb-1">{index + 1}</div>
                <div className="font-medium text-gray-800">{word}</div>
              </div>
            ))}
          </div>
        </div>

        {/* 确认复选框 */}
        <div className="card-modern bg-red-50 border-red-200 mb-6">
          <div className="flex items-start">
            <input
              type="checkbox"
              checked={mnemonicConfirmed}
              onChange={(e) => setMnemonicConfirmed(e.target.checked)}
              className="mr-3 mt-1 w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
            />
            <label className="text-sm text-gray-700 leading-relaxed">
              <span className="font-semibold text-red-600">重要提示：</span>
              我已安全保存助记词，理解丢失助记词将无法恢复钱包
            </label>
          </div>
        </div>

        {/* 完成按钮 */}
        <Button
          onClick={handleFinish}
          disabled={!mnemonicConfirmed}
          className={`w-full py-4 text-base font-semibold border-none rounded-xl cursor-pointer transition-all duration-200 ${
            mnemonicConfirmed
              ? 'btn-primary'
              : 'bg-gray-400 cursor-not-allowed text-white'
          }`}
          variant={mnemonicConfirmed ? "default" : "secondary"}
        >
          完成
        </Button>
      </div>
    );
  }

  return null;
}