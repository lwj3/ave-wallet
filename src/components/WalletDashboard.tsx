import React, { useState, useEffect } from 'react';
import { useWalletStore } from '../store/walletStore';
import { NetworkIndicator } from './NetworkSelector';
import { Settings } from './Settings';
import { Button, Dropdown, Menu, message } from 'antd';
import { SettingOutlined, LockOutlined, CopyOutlined, CheckOutlined, DownOutlined, SendOutlined, HistoryOutlined, UserOutlined } from '@ant-design/icons';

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
      message.success('地址已复制到剪贴板');
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy address:', err);
      message.error('复制地址失败');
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

  // 账户菜单
  const accountMenu = (
    <Menu className="min-w-[200px]">
      {/* 账户列表 */}
      {wallet.accounts.map((account, index) => (
        <Menu.Item
          key={index}
          onClick={() => handleSwitchAccount(index)}
          className={`${
            index === wallet.currentAccountIndex
              ? 'bg-blue-50 text-blue-700'
              : 'text-gray-700'
          }`}
        >
          <div className="font-semibold mb-1">{account.name}</div>
          <div className="text-xs text-gray-500 font-mono">
            {formatAddress(account.address)}
          </div>
        </Menu.Item>
      ))}
      
      {/* 分隔线 */}
      <Menu.Divider />
      
      {/* 添加账户按钮 */}
      <Menu.Item onClick={handleAddAccount} className="text-blue-600 font-semibold">
        + 添加账户
      </Menu.Item>
    </Menu>
  );

  return (
    <div className="w-full h-full bg-white font-sans">
      {/* 头部导航 */}
      <div className="px-5 py-4 border-b border-gray-100 flex justify-between items-center bg-gradient-to-r from-blue-50 to-purple-50">
        <div className="relative">
          <Dropdown overlay={accountMenu} trigger={['click']}>
            <Button className="btn-secondary py-2 px-4 text-sm">
              {currentAccount.name}
              <DownOutlined className="ml-2 text-xs" />
            </Button>
          </Dropdown>
        </div>
        
        {/* 右侧按钮组 */}
        <div className="flex items-center space-x-2">
          {/* 设置按钮 */}
          <Button
            onClick={() => setShowSettings(true)}
            icon={<SettingOutlined />}
            type="text"
          />
          
          {/* 锁定按钮 */}
          <Button
            onClick={lockWallet}
            icon={<LockOutlined />}
            type="text"
          />
        </div>
      </div>

      {/* 主要内容区域 */}
      <div className="px-5 py-6 h-[550px] overflow-y-auto">
        {/* 账户信息 */}
        <div className="text-center mb-8">
          <div className="card-modern bg-gradient-to-br from-blue-50 to-purple-50 border-0 mb-4 slide-up">
            <div className="text-sm text-gray-500 mb-2">余额</div>
            <div className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
              {currentAccount.balance || '0'}
              <span className="text-lg ml-2 text-gray-500">ETH</span>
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
              {copied ? <CheckOutlined /> : <CopyOutlined />}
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
          <Button 
            type="primary" 
            className="flex-1"
            icon={<SendOutlined />}
            onClick={() => {
              // 这里应该通知父组件切换到发送页面
              // 但由于这是dashboard组件，我们需要通过其他方式导航
              window.dispatchEvent(new CustomEvent('navigate', { detail: 'send' }));
            }}
          >
            发送
          </Button>
          <Button 
            className="flex-1"
            icon={<UserOutlined />}
            onClick={() => {
              window.dispatchEvent(new CustomEvent('navigate', { detail: 'account' }));
            }}
          >
            账户
          </Button>
        </div>

        {/* 交易历史 */}
        <div>
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-bold text-gray-800 flex items-center">
              <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
              交易历史
            </h3>
            <Button 
              type="link" 
              icon={<HistoryOutlined />}
              onClick={() => {
                window.dispatchEvent(new CustomEvent('navigate', { detail: 'transactions' }));
              }}
            >
              查看全部
            </Button>
          </div>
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
                  type="text"
                  className="btn-icon text-gray-500 hover:text-gray-700"
                >
                  ✕
                </Button>
              </div>
              <Settings />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}