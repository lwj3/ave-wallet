import React, { useState, useEffect } from 'react';
import { useWalletStore } from '../store/walletStore';
import { NetworkIndicator } from './NetworkSelector';
import { Button } from './ui/button';
import { Settings } from './Settings';

export function WalletDashboard() {
  const { wallet, lockWallet, addAccount, switchAccount, settings, applyTheme } = useWalletStore();
  const [showAccountMenu, setShowAccountMenu] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  // 应用主题
  useEffect(() => {
    applyTheme(settings.theme);
  }, [settings.theme, applyTheme]);

  if (!wallet) return null;

  const currentAccount = wallet.accounts[wallet.currentAccountIndex];

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(currentAccount.address);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy address:', err);
    }
  };

  const handleAddAccount = () => {
    addAccount();
    setShowAccountMenu(false);
  };

  const handleSwitchAccount = (index: number) => {
    switchAccount(index);
    setShowAccountMenu(false);
  };

  const formatAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  return (
    <div className="w-full h-full bg-white font-sans">
      {/* 头部导航 */}
      <div className="px-5 py-4 border-b border-gray-100 flex justify-between items-center bg-gradient-to-r from-blue-50 to-purple-50">
        <div className="relative">
          <Button
            onClick={() => setShowAccountMenu(!showAccountMenu)}
            className="btn-secondary py-2 px-4 text-sm"
            variant="secondary"
            size="sm"
          >
            {currentAccount.name}
            <span className="ml-2 text-xs transform transition-transform duration-200 ${
              showAccountMenu ? 'rotate-180' : ''
            }">▼</span>
          </Button>
          
          {/* 账户菜单 */}
          {showAccountMenu && (
            <div className="absolute top-full left-0 card-modern border border-gray-200 rounded-xl shadow-xl z-10 min-w-[200px] mt-2 scale-in">
              <div className="py-2">
                {/* 账户列表 */}
                {wallet.accounts.map((account, index) => (
                  <Button
                    key={index}
                    onClick={() => handleSwitchAccount(index)}
                    className={`menu-item w-full px-4 py-3 text-left transition-all duration-200 hover:bg-gray-50 rounded-lg cursor-pointer ${
                      index === wallet.currentAccountIndex
                        ? 'menu-item-active bg-blue-50 text-blue-700 border-l-4 border-blue-500'
                        : 'text-gray-700'
                    }`}
                    variant="ghost"
                  >
                    <div className="font-semibold mb-1">{account.name}</div>
                    <div className="text-xs text-gray-500 font-mono">
                      {formatAddress(account.address)}
                    </div>
                  </Button>
                ))}
                
                {/* 分隔线 */}
                <div className="h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent my-2"></div>
                
                {/* 添加账户按钮 */}
                <button
                  onClick={handleAddAccount}
                  className="menu-item text-blue-600 font-semibold hover:bg-blue-50 w-full px-4 py-3 text-left transition-all duration-200 hover:bg-gray-50 rounded-lg cursor-pointer"
                >
                  + 添加账户
                </button>
              </div>
            </div>
          )}
        </div>
        
        {/* 右侧按钮组 */}
        <div className="flex items-center space-x-2">
          {/* 设置按钮 */}
          <Button
            onClick={() => setShowSettings(true)}
            className="btn-icon text-gray-600 hover:text-gray-800 text-lg"
            variant="ghost"
            size="icon"
          >
            ⚙️
          </Button>
          
          {/* 锁定按钮 */}
          <Button
            onClick={lockWallet}
            className="btn-icon text-gray-600 hover:text-gray-800 text-lg"
            variant="ghost"
            size="icon"
          >
            🔒
          </Button>
        </div>
      </div>

      {/* 主要内容区域 */}
      <div className="px-5 py-6">
        {/* 账户信息 */}
        <div className="text-center mb-8">
          <div className="card-modern bg-gradient-to-br from-blue-50 to-purple-50 border-0 mb-4 slide-up">
            <div className="text-sm text-gray-500 mb-2">余额</div>
            <div className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
              {currentAccount.balance || '0'}
              <span className="text-lg ml-2 text-gray-500">✕</span>
            </div>
          </div>
          
          {/* 地址显示 */}
          <div
            className="glass-effect border border-gray-200 px-4 py-3 rounded-xl cursor-pointer hover:shadow-lg transition-all duration-200 transform hover:scale-[1.02]"
            onClick={handleCopyAddress}
          >
            <span className="text-sm font-mono text-gray-700 mr-2">
              {formatAddress(currentAccount.address)}
            </span>
            <span className="text-sm">
              {copied ? '✓' : '📋'}
            </span>
          </div>
          
          {copied && (
            <div className="text-xs text-green-600 mt-1 fade-in">
              地址已复制
            </div>
          )}
        </div>

        {/* 操作按钮 */}
        <div className="flex gap-3 mb-8">
          <Button className="flex-1" variant="default">
            发送
          </Button>
          <Button className="flex-1" variant="secondary">
            接收
          </Button>
        </div>

        {/* 交易历史 */}
        <div>
          <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
            <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
            交易历史
          </h3>
          <div className="card-modern border-dashed border-2 border-gray-200 text-center py-10 px-5 text-gray-500">
            <div className="text-5xl mb-4">📝</div>
            <p className="text-base mb-2 font-medium">暂无交易记录</p>
            <p className="text-sm text-gray-400">您的交易记录将在这里显示</p>
          </div>
        </div>
      </div>

      {/* 设置面板 */}
      {showSettings && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="w-full h-full bg-white overflow-auto">
            <div className="p-4">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold">设置</h2>
                <Button
                  onClick={() => setShowSettings(false)}
                  className="btn-icon text-gray-500 hover:text-gray-700"
                  variant="ghost"
                  size="icon"
                >
                  ✕
                </Button>
              </div>
              <Settings />
            </div>
          </div>
        </div>
      )}

      {/* 点击外部关闭菜单 */}
      {showAccountMenu && (
        <div
          className="fixed inset-0 z-[5]"
          onClick={() => setShowAccountMenu(false)}
        />
      )}
    </div>
  );
}