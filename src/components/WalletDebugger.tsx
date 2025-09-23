import React, { useState } from 'react';
import { useWalletStore } from '../store/walletStore';
import { Button, Card, Input, message } from 'antd';
import { 
  LockOutlined, 
  UnlockOutlined, 
  PlusOutlined, 
  ReloadOutlined, 
  DatabaseOutlined, 
  ClearOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined
} from '@ant-design/icons';
import { useTranslation } from '../hooks/useTranslation';

/**
 * 钱包保存功能调试组件
 * 用于在开发环境中测试钱包的创建、保存和解锁功能
 */
export default function WalletDebugger() {
  const [password, setPassword] = useState('testPassword123');
  const [testResults, setTestResults] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  
  const {
    isUnlocked,
    wallet,
    createWallet,
    unlockWallet,
    lockWallet,
    initializeWallet
  } = useWalletStore();
  
  const { t } = useTranslation();

  const addLog = (message: string) => {
    const timestamp = new Date().toLocaleTimeString();
    setTestResults(prev => [...prev, `[${timestamp}] ${message}`]);
  };

  const clearLogs = () => {
    setTestResults([]);
  };

  const testCreateWallet = async () => {
    if (!password) {
      addLog(`❌ ${t('debug.enterPassword')}`);
      return;
    }

    setIsLoading(true);
    addLog(t('debug.startCreateWallet'));

    try {
      const result = await createWallet(password);
      
      if (result.success) {
        addLog(t('debug.walletCreateSuccess'));
        addLog(`${t('debug.mnemonic')}: ${result.mnemonic}`);
        addLog(`${t('debug.walletAddressLabel')}: ${wallet?.accounts[0]?.address}`);
        addLog(`${t('debug.unlockStatusLabel')}: ${isUnlocked ? t('debug.walletUnlocked') : t('debug.walletLocked')}`);
      } else {
        addLog(`${t('debug.walletCreateFailed')}: ${result.error}`);
      }
    } catch (error) {
      addLog(`❌ ${t('common.error')}: ${error instanceof Error ? error.message : String(error)}`);
    } finally {
      setIsLoading(false);
    }
  };

  const testUnlockWallet = async () => {
    if (!password) {
      addLog(`❌ ${t('debug.enterPassword')}`);
      return;
    }

    setIsLoading(true);
    addLog(t('debug.walletUnlockSuccess'));

    try {
      const result = await unlockWallet(password);
      
      if (result.success) {
        addLog(t('debug.walletUnlockSuccess'));
        addLog(`${t('debug.walletAddressLabel')}: ${wallet?.accounts[0]?.address}`);
        addLog(`${t('debug.unlockStatusLabel')}: ${isUnlocked ? t('debug.walletUnlocked') : t('debug.walletLocked')}`);
      } else {
        addLog(`${t('debug.walletUnlockFailed')}: ${result.error}`);
      }
    } catch (error) {
      addLog(`❌ ${t('common.error')}: ${error instanceof Error ? error.message : String(error)}`);
    } finally {
      setIsLoading(false);
    }
  };

  const testLockWallet = () => {
    addLog(t('debug.lockWalletLabel'));
    lockWallet();
    addLog(`${t('debug.unlockStatusLabel')}: ${isUnlocked ? t('debug.walletUnlocked') : t('debug.walletLocked')}`);
  };

  const testInitializeWallet = async () => {
    setIsLoading(true);
    addLog(t('debug.initializeWalletLabel'));

    try {
      await initializeWallet();
      addLog(t('debug.initializeSuccess'));
      addLog(`${t('debug.unlockStatusLabel')}: ${isUnlocked ? t('debug.walletUnlocked') : t('debug.walletLocked')}`);
      addLog(`${t('debug.walletData')}: ${wallet ? t('debug.exists') : t('debug.notExists')}`);
    } catch (error) {
      addLog(`❌ ${t('common.error')}: ${error instanceof Error ? error.message : String(error)}`);
    } finally {
      setIsLoading(false);
    }
  };

  const testStoragePermissions = async () => {
    addLog(t('debug.storageCheck'));

    try {
      // 检查 chrome.storage API 是否可用
      if (typeof chrome !== 'undefined' && chrome.storage) {
        addLog(t('debug.storageAvailable'));
        
        // 测试存储权限
        await chrome.storage.local.set({ testKey: 'testValue' });
        const result = await chrome.storage.local.get(['testKey']);
        
        if (result.testKey === 'testValue') {
          addLog(t('debug.storageReadWriteOk'));
          await chrome.storage.local.remove(['testKey']);
          addLog(t('debug.storageCleanup'));
        } else {
          addLog(t('debug.storageReadFailed'));
        }
      } else {
        addLog(t('debug.storageUnavailable'));
      }
    } catch (error) {
      addLog(`❌ ${t('common.error')}: ${error instanceof Error ? error.message : String(error)}`);
    }
  };

  const runCompleteTest = async () => {
    clearLogs();
    addLog(t('debug.fullTestStart'));
    
    setIsLoading(true);
    
    try {
      // 1. 检查存储权限
      await testStoragePermissions();
      
      // 2. 初始化
      await testInitializeWallet();
      
      // 3. 创建钱包
      await new Promise(resolve => setTimeout(resolve, 500));
      await testCreateWallet();
      
      // 4. 锁定钱包
      await new Promise(resolve => setTimeout(resolve, 500));
      testLockWallet();
      
      // 5. 解锁钱包
      await new Promise(resolve => setTimeout(resolve, 500));
      await testUnlockWallet();
      
      addLog(t('debug.fullTestComplete'));
    } catch (error) {
      addLog(`❌ ${t('common.error')}: ${error instanceof Error ? error.message : String(error)}`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-6 space-y-6">
      <Card>
        <div className="p-6">
          <h2 className="text-xl font-bold text-blue-600 mb-4">
            🧪 {t('debug.title')}
          </h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">{t('debug.password')}:</label>
              <Input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={t('debug.password')}
                className="w-full"
              />
            </div>
            
            <div className="flex flex-wrap gap-2">
              <Button 
                onClick={testCreateWallet} 
                disabled={isLoading}
                type="primary"
                icon={<PlusOutlined />}
              >
                {t('debug.createWallet')}
              </Button>
              
              <Button 
                onClick={testUnlockWallet} 
                disabled={isLoading}
                type="primary"
                icon={<UnlockOutlined />}
              >
                {t('debug.unlockWallet')}
              </Button>
              
              <Button 
                onClick={testLockWallet} 
                disabled={isLoading}
                type="default"
                icon={<LockOutlined />}
              >
                {t('debug.lockWallet')}
              </Button>
              
              <Button 
                onClick={testInitializeWallet} 
                disabled={isLoading}
                type="default"
                icon={<ReloadOutlined />}
              >
                {t('debug.initializeWallet')}
              </Button>
              
              <Button 
                onClick={testStoragePermissions} 
                disabled={isLoading}
                type="default"
                icon={<DatabaseOutlined />}
              >
                {t('debug.checkStorage')}
              </Button>
              
              <Button 
                onClick={runCompleteTest} 
                disabled={isLoading}
                danger
              >
                {t('debug.fullTest')}
              </Button>
              
              <Button 
                onClick={clearLogs} 
                disabled={isLoading}
                icon={<ClearOutlined />}
              >
                {t('debug.clearLogs')}
              </Button>
            </div>
          </div>
        </div>
      </Card>

      <Card>
        <div className="p-6">
          <h3 className="text-lg font-semibold mb-4">{t('debug.walletStatus')}</h3>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <strong>{t('debug.unlockStatus')}:</strong> 
              <span className={`ml-2 ${isUnlocked ? 'text-green-600' : 'text-red-600'}`}>
                {isUnlocked ? <><UnlockOutlined className="mr-1" />{t('debug.walletUnlocked')}</> : <><LockOutlined className="mr-1" />{t('debug.walletLocked')}</>}
              </span>
            </div>
            <div>
              <strong>{t('debug.walletData')}:</strong> 
              <span className={`ml-2 ${wallet ? 'text-green-600' : 'text-gray-500'}`}>
                {wallet ? <><CheckCircleOutlined className="mr-1" />{t('debug.exists')}</> : <><CloseCircleOutlined className="mr-1" />{t('debug.notExists')}</>}
              </span>
            </div>
            {wallet && (
              <>
                <div>
                  <strong>{t('debug.accountCount')}:</strong> 
                  <span className="ml-2">{wallet.accounts?.length || 0}</span>
                </div>
                <div>
                  <strong>{t('debug.currentAccount')}:</strong> 
                  <span className="ml-2">{wallet.currentAccountIndex + 1}</span>
                </div>
                {wallet.accounts?.[0]?.address && (
                  <div className="col-span-2">
                    <strong>{t('debug.walletAddress')}:</strong> 
                    <code className="ml-2 text-xs bg-gray-100 px-2 py-1 rounded">
                      {wallet.accounts[0].address}
                    </code>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </Card>

      <Card>
        <div className="p-6">
          <h3 className="text-lg font-semibold mb-4">{t('debug.title')}</h3>
          <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm h-64 overflow-y-auto">
            {testResults.length === 0 ? (
              <div className="text-gray-500">{t('debug.testInProgress')}</div>
            ) : (
              testResults.map((log, index) => (
                <div key={index} className="mb-1">
                  {log}
                </div>
              ))
            )}
            {isLoading && (
              <div className="text-yellow-400 animate-pulse">{t('debug.testInProgress')}</div>
            )}
          </div>
        </div>
      </Card>
    </div>
  );
}