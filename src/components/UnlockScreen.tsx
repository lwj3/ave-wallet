import React, { useState, useEffect } from 'react';
import { useWalletStore } from '../store/walletStore';
import { Button, Card, Input, message } from 'antd';
import { LockOutlined, KeyOutlined } from '@ant-design/icons';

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
        // 解锁成功后发送导航事件到 PopupApp
        window.dispatchEvent(new CustomEvent('navigate', { detail: 'dashboard' }));
        onUnlockSuccess?.();
      }, 100); // 增加延迟确保事件被正确处理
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
        // 解锁失败，重置loading状态
        setIsLoading(false);
      }
    } catch (err) {
      console.error('解锁钱包时发生错误:', err);
      setError('解锁钱包时发生错误');
      // 解锁出错，重置loading状态
      setIsLoading(false);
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
      <Card 
        className="w-full max-w-sm glass-effect border-0 shadow-xl bg-white/80 backdrop-blur-xl"
        style={{ borderRadius: '0.75rem' }}
      >
        <div className="text-center">
          {/* 钱包图标 */}
          <div 
            className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl mx-auto mb-4 flex items-center justify-center text-2xl text-white"
            style={{ borderRadius: '1rem' }}
          >
            🦋
          </div>
          
          {/* 标题 */}
          <h2 className="text-3xl font-bold text-gray-800 mb-2">
            解锁钱包
          </h2>
          
          {/* 描述 */}
          <p className="text-base text-gray-600 mb-6">
            请输入您的密码来解锁 Ave Wallet
          </p>
        </div>
        
        <div className="space-y-6">
          {/* 密码输入框 */}
          <div className="space-y-4">
            <Input
              type="password"
              value={password}
              onChange={handleInputChange}
              onPressEnter={handleKeyPress}
              placeholder="输入密码"
              autoFocus={true}
              status={error ? 'error' : ''}
              size="large"
              prefix={<KeyOutlined />}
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
        </div>
        
        <div className="flex flex-col space-y-4 mt-6">
          {/* 解锁按钮 */}
          <Button
            type="primary"
            size="large"
            onClick={handleUnlock}
            loading={isLoading}
            disabled={isLoading || !password}
            className="w-full py-6 text-base font-semibold rounded-xl transition-all duration-200 transform hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl"
            style={{ borderRadius: '0.75rem' }}
          >
            <LockOutlined className="mr-2" />
            {isLoading ? '解锁中...' : '解锁'}
          </Button>

          {/* 忘记密码链接 */}
          <Button
            type="link"
            onClick={onForgotPassword}
            className="w-full p-3 text-sm cursor-pointer transition-colors duration-200"
          >
            忘记密码？
          </Button>
        </div>
      </Card>
    </div>
  );
}