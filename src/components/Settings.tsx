import React, { useEffect } from 'react';
import { useWalletStore } from '../store/walletStore';
import { Button, Card, Switch, Select } from 'antd';
import { ArrowLeftOutlined, CheckOutlined } from '@ant-design/icons';
import { useTranslation } from '../hooks/useTranslation';

const { Option } = Select;

export function Settings({ onBack }: { onBack: () => void }) {
  const { settings, updateSettings } = useWalletStore();
  const { t, language } = useTranslation();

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

  // 语言切换后刷新页面以确保所有组件都使用新语言
  useEffect(() => {
    // 触发自定义事件通知其他组件语言已更改
    const event = new CustomEvent('languageChanged', { detail: language });
    window.dispatchEvent(event);
  }, [language]);

  return (
    <div className="w-full h-full bg-white font-sans">
      <div className="p-4">
        <div className="flex items-center mb-6">
          <Button
            type="text"
            icon={<ArrowLeftOutlined />}
            onClick={onBack}
          />
          <h1 className="text-xl font-semibold ml-2">{t('settings.title')}</h1>
        </div>
        
        <Card className="max-w-md mx-auto">
          <div className="p-2">
            <div className="space-y-6">
              {/* 主题设置 */}
              <div>
                <h3 className="text-lg font-medium mb-3">{t('settings.theme')}</h3>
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
                    <span>{t('settings.lightTheme')}</span>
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
                    <span>{t('settings.darkTheme')}</span>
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
                    <span>{t('settings.systemTheme')}</span>
                    {settings.theme === 'system' && <CheckOutlined />}
                  </Button>
                </div>
              </div>

              {/* 显示设置 */}
              <div>
                <h3 className="text-lg font-medium mb-3">{t('settings.display')}</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span>{t('settings.showTestnets')}</span>
                    <Switch
                      checked={settings.showTestnets}
                      onChange={handleShowTestnetsChange}
                    />
                  </div>
                </div>
              </div>

              {/* 安全设置 */}
              <div>
                <h3 className="text-lg font-medium mb-3">{t('settings.security')}</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span>{t('settings.autoLock')}</span>
                    <Switch
                      checked={settings.autoLock}
                      onChange={handleAutoLockChange}
                    />
                  </div>
                  
                  {settings.autoLock && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        {t('settings.autoLockTime')}
                      </label>
                      <Select
                        value={settings.autoLockTime}
                        onChange={handleAutoLockTimeChange}
                        className="w-full"
                      >
                        <Option value={1}>1 {t('common.minute')}</Option>
                        <Option value={5}>5 {t('common.minute')}</Option>
                        <Option value={10}>10 {t('common.minute')}</Option>
                        <Option value={30}>30 {t('common.minute')}</Option>
                        <Option value={60}>1 {t('common.hour')}</Option>
                      </Select>
                    </div>
                  )}
                </div>
              </div>

              {/* 语言设置 */}
              <div>
                <h3 className="text-lg font-medium mb-3">{t('settings.language')}</h3>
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
                <h3 className="text-lg font-medium mb-3">{t('settings.currency')}</h3>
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
    </div>
  );
}