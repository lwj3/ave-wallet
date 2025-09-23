import React from 'react';
import { useWalletStore } from '../store/walletStore';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';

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
        <CardHeader>
          <CardTitle>设置</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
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
                variant="ghost"
              >
                <span>浅色主题</span>
                {settings.theme === 'light' && <span>✓</span>}
              </Button>
              
              <Button
                onClick={() => handleThemeChange('dark')}
                className={`w-full justify-between ${
                  settings.theme === 'dark' 
                    ? 'bg-blue-500 text-white' 
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
                variant="ghost"
              >
                <span>深色主题</span>
                {settings.theme === 'dark' && <span>✓</span>}
              </Button>
              
              <Button
                onClick={() => handleThemeChange('system')}
                className={`w-full justify-between ${
                  settings.theme === 'system' 
                    ? 'bg-blue-500 text-white' 
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
                variant="ghost"
              >
                <span>跟随系统</span>
                {settings.theme === 'system' && <span>✓</span>}
              </Button>
            </div>
          </div>

          {/* 显示设置 */}
          <div>
            <h3 className="text-lg font-medium mb-3">显示</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span>显示测试网络</span>
                <Button
                  onClick={() => handleShowTestnetsChange(!settings.showTestnets)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    settings.showTestnets ? 'bg-blue-600' : 'bg-gray-300'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      settings.showTestnets ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </Button>
              </div>
            </div>
          </div>

          {/* 安全设置 */}
          <div>
            <h3 className="text-lg font-medium mb-3">安全</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span>自动锁定</span>
                <Button
                  onClick={() => handleAutoLockChange(!settings.autoLock)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    settings.autoLock ? 'bg-blue-600' : 'bg-gray-300'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      settings.autoLock ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </Button>
              </div>
              
              {settings.autoLock && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    自动锁定时间 (分钟)
                  </label>
                  <select
                    value={settings.autoLockTime}
                    onChange={(e) => handleAutoLockTimeChange(Number(e.target.value))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value={1}>1 分钟</option>
                    <option value={5}>5 分钟</option>
                    <option value={10}>10 分钟</option>
                    <option value={30}>30 分钟</option>
                    <option value={60}>1 小时</option>
                  </select>
                </div>
              )}
            </div>
          </div>

          {/* 语言设置 */}
          <div>
            <h3 className="text-lg font-medium mb-3">语言</h3>
            <select
              value={settings.language}
              onChange={(e) => handleLanguageChange(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="zh-CN">中文</option>
              <option value="en">English</option>
            </select>
          </div>

          {/* 货币设置 */}
          <div>
            <h3 className="text-lg font-medium mb-3">货币</h3>
            <select
              value={settings.currency}
              onChange={(e) => handleCurrencyChange(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="USD">美元 (USD)</option>
              <option value="CNY">人民币 (CNY)</option>
              <option value="EUR">欧元 (EUR)</option>
              <option value="JPY">日元 (JPY)</option>
            </select>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}