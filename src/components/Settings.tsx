import React from 'react';
import { useWalletStore } from '../store/walletStore';
import { Button, Card, Switch, Select } from 'antd';
import { CheckOutlined } from '@ant-design/icons';

const { Option } = Select;

export function Settings() {
  const { settings, updateSettings } = useWalletStore();

  const handleThemeChange = (theme: 'light' | 'dark' | 'system') => {
    updateSettings({ theme });
  };

  const handleCurrencyChange = (currency: string) => {
    updateSettings({ currency });
  };

  const handleLanguageChange = (language: string) => {
    updateSettings({ language });
  };

  const handleAutoLockChange = (autoLock: boolean) => {
    updateSettings({ autoLock });
  };

  const handleAutoLockTimeChange = (autoLockTime: number) => {
    updateSettings({ autoLockTime });
  };

  const handleShowTestnetsChange = (showTestnets: boolean) => {
    updateSettings({ showTestnets });
  };

  return (
    <div className="w-full h-full bg-white font-sans p-4">
      <Card className="max-w-md mx-auto">
        <div className="p-6">
          <h2 className="text-xl font-semibold mb-6">设置</h2>
          <div className="space-y-6">
            {/* 主题设置 */}
            <div>
              <h3 className="text-lg font-medium mb-3">主题</h3>
              <div className="space-y-2">
                <Button
                  onClick={() => handleThemeChange('light')}
                  className={`w-full justify-between ${
                    settings.theme === 'light' 
                      ? 'bg-blue-500 text-white' 
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                  type={settings.theme === 'light' ? 'primary' : 'default'}
                >
                  <span>浅色主题</span>
                  {settings.theme === 'light' && <CheckOutlined />}
                </Button>
                
                <Button
                  onClick={() => handleThemeChange('dark')}
                  className={`w-full justify-between ${
                    settings.theme === 'dark' 
                      ? 'bg-blue-500 text-white' 
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                  type={settings.theme === 'dark' ? 'primary' : 'default'}
                >
                  <span>深色主题</span>
                  {settings.theme === 'dark' && <CheckOutlined />}
                </Button>
                
                <Button
                  onClick={() => handleThemeChange('system')}
                  className={`w-full justify-between ${
                    settings.theme === 'system' 
                      ? 'bg-blue-500 text-white' 
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                  type={settings.theme === 'system' ? 'primary' : 'default'}
                >
                  <span>跟随系统</span>
                  {settings.theme === 'system' && <CheckOutlined />}
                </Button>
              </div>
            </div>

            {/* 显示设置 */}
            <div>
              <h3 className="text-lg font-medium mb-3">显示</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span>显示测试网络</span>
                  <Switch
                    checked={settings.showTestnets}
                    onChange={handleShowTestnetsChange}
                  />
                </div>
              </div>
            </div>

            {/* 安全设置 */}
            <div>
              <h3 className="text-lg font-medium mb-3">安全</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span>自动锁定</span>
                  <Switch
                    checked={settings.autoLock}
                    onChange={handleAutoLockChange}
                  />
                </div>
                
                {settings.autoLock && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      自动锁定时间 (分钟)
                    </label>
                    <Select
                      value={settings.autoLockTime}
                      onChange={handleAutoLockTimeChange}
                      className="w-full"
                    >
                      <Option value={1}>1 分钟</Option>
                      <Option value={5}>5 分钟</Option>
                      <Option value={10}>10 分钟</Option>
                      <Option value={30}>30 分钟</Option>
                      <Option value={60}>1 小时</Option>
                    </Select>
                  </div>
                )}
              </div>
            </div>

            {/* 语言设置 */}
            <div>
              <h3 className="text-lg font-medium mb-3">语言</h3>
              <Select
                value={settings.language}
                onChange={handleLanguageChange}
                className="w-full"
              >
                <Option value="zh-CN">中文</Option>
                <Option value="en">English</Option>
              </Select>
            </div>

            {/* 货币设置 */}
            <div>
              <h3 className="text-lg font-medium mb-3">货币</h3>
              <Select
                value={settings.currency}
                onChange={handleCurrencyChange}
                className="w-full"
              >
                <Option value="USD">美元 (USD)</Option>
                <Option value="CNY">人民币 (CNY)</Option>
                <Option value="EUR">欧元 (EUR)</Option>
                <Option value="JPY">日元 (JPY)</Option>
              </Select>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}