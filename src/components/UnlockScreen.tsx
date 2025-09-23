import React, { useState, useEffect } from 'react';
import { useWalletStore } from '../store/walletStore';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';

interface UnlockScreenProps {
  onForgotPassword?: () => void;
  onUnlockSuccess?: () => void; // 添加解锁成功回调
}

export function UnlockScreen({ onForgotPassword, onUnlockSuccess }: UnlockScreenProps) {
  const { unlockWallet, isUnlocked, wallet } = useWalletStore();
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  // 监听解锁状态变化
  useEffect(() => {
    if (isUnlocked && wallet) {
      console.log('钱包已解锁，调用成功回调');
      // 使用 setTimeout 确保状态完全更新后再调用回调
      setTimeout(() => {
        onUnlockSuccess?.();
      }, 0);
    }
  }, [isUnlocked, wallet, onUnlockSuccess]);

  const handleUnlock = async () => {
    if (!password) {
      setError('请输入密码');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      console.log('开始解锁钱包...');
      const result = await unlockWallet(password);
      console.log('解锁结果:', result);
      
      if (result.success) {
        // 解锁成功，状态变化会通过 useEffect 触发回调
        console.log('解锁成功，等待状态更新');
      } else {
        setError(result.error || '密码错误');
      }
    } catch (err) {
      console.error('解锁钱包时发生错误:', err);
      setError('解锁钱包时发生错误');
    } finally {
      // 不要在这里重置 isLoading，而是让 useEffect 处理
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleUnlock();
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPassword(e.target.value);
  };

  return (
    <div className="w-full h-full gradient-primary p-6 flex flex-col justify-center items-center font-sans">
      <Card className="w-full max-w-sm glass-effect border-0 shadow-xl bg-white/80 backdrop-blur-xl">
        <CardHeader className="text-center">
          {/* 钱包图标 */}
          <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl mx-auto mb-4 flex items-center justify-center text-2xl text-white">
            🦋
          </div>
          
          {/* 标题 */}
          <CardTitle className="text-3xl font-bold text-gray-800">
            解锁钱包
          </CardTitle>
          
          {/* 描述 */}
          <CardDescription className="text-base text-gray-600">
            请输入您的密码来解锁 Ave Wallet
          </CardDescription>
        </CardHeader>
        
        <CardContent className="space-y-6">
          {/* 密码输入框 */}
          <div className="space-y-4">
            <Input
              type="password"
              value={password}
              onChange={handleInputChange}
              onKeyPress={handleKeyPress}
              placeholder="输入密码"
              autoFocus={true}
              className={`w-full text-base ${error ? 'border-red-500' : ''}`}
              disabled={isLoading}
            />
          </div>

          {/* 错误信息 */}
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-red-600 text-sm text-center fade-in" style={{ borderRadius: '0.75rem' }}>
              <div className="flex items-center justify-center">
                <span className="mr-2">⚠️</span>
                {error}
              </div>
            </div>
          )}
        </CardContent>
        
        <CardFooter className="flex flex-col space-y-4">
          {/* 解锁按钮 */}
          <Button
            onClick={handleUnlock}
            disabled={isLoading || !password}
            className="w-full py-6 text-base font-semibold rounded-xl transition-all duration-200 transform hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl"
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
            className="w-full p-3 text-sm cursor-pointer transition-colors duration-200"
            variant="ghost"
          >
            忘记密码？
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}