import React, { useState } from 'react';
import { useWalletStore } from '../store/walletStore';
import { WalletService } from '../services/walletService';
import { Button, Card, Input, message } from 'antd';
import { KeyOutlined, LockOutlined, ImportOutlined } from '@ant-design/icons';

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

  const handleImportWallet = async () => {
    // 验证助记词
    if (!WalletService.validateMnemonic(mnemonic)) {
      setError('请输入有效的助记词（12或24个单词）');
      return;
    }
    
    // 验证密码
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
      const result = await importWallet(mnemonic.trim(), password);
      if (result.success) {
        if (onSuccess) {
          onSuccess();
        }
        // 导入成功，重新加载页面
        window.location.reload();
      } else {
        setError(result.error || '导入钱包失败');
      }
    } catch (err) {
      setError('导入钱包时发生错误');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full h-full bg-white p-6 font-sans overflow-auto">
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
            导入钱包
          </h1>
        </div>
        
        <p className="text-gray-600 mb-6">
          请输入您的助记词和新密码来导入现有钱包
        </p>

        <div className="space-y-6">
          {/* 助记词输入 */}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center">
                <span className="mr-2">🔑</span>
                助记词
              </label>
              <Input.TextArea
                value={mnemonic}
                onChange={(e) => setMnemonic(e.target.value)}
                placeholder="请输入12或24个助记词，用空格分隔"
                rows={4}
                className="text-sm"
              />
              <div className="flex justify-between items-center mt-2">
                <div className="text-xs text-gray-500">
                  当前输入: {mnemonic.trim().split(/\s+/).filter(word => word.length > 0).length} 个单词
                </div>
                <div className="text-xs text-blue-600">
                  支持 12/24 词助记词
                </div>
              </div>
            </div>
          </div>

          {/* 密码设置 */}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center">
                <span className="mr-2">🔐</span>
                设置新密码
              </label>
              <Input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="请输入密码（至少8位）"
                size="large"
                prefix={<LockOutlined />}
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
            {isLoading ? '导入中...' : '导入钱包'}
          </Button>
        </div>
      </Card>
    </div>
  );
}