import React, { useState } from 'react';
import { useWalletStore } from '../store/walletStore';
import { Button } from './ui/button';

interface UnlockScreenProps {
  onForgotPassword?: () => void;
}

export function UnlockScreen({ onForgotPassword }: UnlockScreenProps) {
  const { unlockWallet } = useWalletStore();
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleUnlock = async () => {
    if (!password) {
      setError('请输入密码');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      const result = await unlockWallet(password);
      if (result.success) {
        // 解锁成功，钱包状态会自动更新
        console.log('解锁成功');
      } else {
        setError(result.error || '密码错误');
      }
    } catch (err) {
      setError('解锁钱包时发生错误');
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleUnlock();
    }
  };

  return (
    <div className="w-full h-full gradient-primary p-6 flex flex-col justify-center items-center font-sans">
      {/* 钱包图标 */}
      <div className="w-24 h-24 glass-effect rounded-3xl flex items-center justify-center mb-8 shadow-lg">
        <div className="text-5xl">🦋</div>
      </div>

      {/* 标题 */}
      <h2 className="text-3xl font-bold mb-3 text-white text-center">
        解锁钱包
      </h2>

      {/* 描述 */}
      <p className="text-base text-white/80 mb-10 text-center leading-6 max-w-sm">
        请输入您的密码来解锁 Ave Wallet
      </p>

      {/* 密码输入框 */}
      <div className="w-full max-w-sm">
        <div className="card-modern glass-effect border-0 mb-6">
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="输入密码"
            autoFocus={true}
            className={`w-full p-4 text-base bg-transparent border-none outline-none text-center placeholder-gray-400 ${
              error ? 'text-red-600' : 'text-gray-800'
            }`}
          />
        </div>

        {/* 错误信息 */}
        {error && (
          <div className="glass-effect border border-red-300 rounded-xl p-4 mb-6 text-red-600 text-sm text-center fade-in">
            <div className="flex items-center justify-center">
              <span className="mr-2">⚠️</span>
              {error}
            </div>
          </div>
        )}

        {/* 解锁按钮 */}
        <Button
          onClick={handleUnlock}
          disabled={isLoading || !password}
          className={`w-full py-4 text-base font-semibold border-none rounded-xl mb-6 transition-all duration-200 ${
            isLoading || !password
              ? 'bg-gray-400/70 cursor-not-allowed text-white'
              : 'glass-effect hover:bg-white/20 text-white border border-white/30 hover:border-white/50'
          }`}
          variant={isLoading || !password ? "secondary" : "default"}
        >
          {isLoading ? (
            <div className="flex items-center justify-center">
              <div className="shimmer w-4 h-4 rounded mr-2"></div>
              解锁中...
            </div>
          ) : (
            '解锁'
          )}
        </Button>

        {/* 忘记密码链接 */}
        <Button
          onClick={onForgotPassword}
          className="w-full p-3 text-sm bg-transparent text-white/80 border-none cursor-pointer hover:text-white transition-colors duration-200"
          variant="ghost"
        >
          忘记密码？
        </Button>
      </div>
    </div>
  );
}