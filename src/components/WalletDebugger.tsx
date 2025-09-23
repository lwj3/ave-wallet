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

  const addLog = (message: string) => {
    const timestamp = new Date().toLocaleTimeString();
    setTestResults(prev => [...prev, `[${timestamp}] ${message}`]);
  };

  const clearLogs = () => {
    setTestResults([]);
  };

  const testCreateWallet = async () => {
    if (!password) {
      addLog('❌ 请输入密码');
      return;
    }

    setIsLoading(true);
    addLog('🚀 开始创建钱包测试...');

    try {
      const result = await createWallet(password);
      
      if (result.success) {
        addLog('✅ 钱包创建成功!');
        addLog(`📝 助记词: ${result.mnemonic}`);
        addLog(`🏠 钱包地址: ${wallet?.accounts[0]?.address}`);
        addLog(`🔓 解锁状态: ${isUnlocked ? '已解锁' : '已锁定'}`);
      } else {
        addLog(`❌ 钱包创建失败: ${result.error}`);
      }
    } catch (error) {
      addLog(`❌ 创建钱包时发生错误: ${error instanceof Error ? error.message : String(error)}`);
    } finally {
      setIsLoading(false);
    }
  };

  const testUnlockWallet = async () => {
    if (!password) {
      addLog('❌ 请输入密码');
      return;
    }

    setIsLoading(true);
    addLog('🔓 开始解锁钱包测试...');

    try {
      const result = await unlockWallet(password);
      
      if (result.success) {
        addLog('✅ 钱包解锁成功!');
        addLog(`🏠 钱包地址: ${wallet?.accounts[0]?.address}`);
        addLog(`🔓 解锁状态: ${isUnlocked ? '已解锁' : '已锁定'}`);
      } else {
        addLog(`❌ 钱包解锁失败: ${result.error}`);
      }
    } catch (error) {
      addLog(`❌ 解锁钱包时发生错误: ${error instanceof Error ? error.message : String(error)}`);
    } finally {
      setIsLoading(false);
    }
  };

  const testLockWallet = () => {
    addLog('🔒 锁定钱包...');
    lockWallet();
    addLog(`🔓 解锁状态: ${isUnlocked ? '已解锁' : '已锁定'}`);
  };

  const testInitializeWallet = async () => {
    setIsLoading(true);
    addLog('🔄 初始化钱包状态...');

    try {
      await initializeWallet();
      addLog('✅ 钱包初始化完成');
      addLog(`🔓 解锁状态: ${isUnlocked ? '已解锁' : '已锁定'}`);
      addLog(`💾 钱包数据: ${wallet ? '存在' : '不存在'}`);
    } catch (error) {
      addLog(`❌ 初始化失败: ${error instanceof Error ? error.message : String(error)}`);
    } finally {
      setIsLoading(false);
    }
  };

  const testStoragePermissions = async () => {
    addLog('🔍 检查存储权限...');

    try {
      // 检查 chrome.storage API 是否可用
      if (typeof chrome !== 'undefined' && chrome.storage) {
        addLog('✅ Chrome storage API 可用');
        
        // 测试存储权限
        await chrome.storage.local.set({ testKey: 'testValue' });
        const result = await chrome.storage.local.get(['testKey']);
        
        if (result.testKey === 'testValue') {
          addLog('✅ 存储读写权限正常');
          await chrome.storage.local.remove(['testKey']);
          addLog('✅ 存储清理完成');
        } else {
          addLog('❌ 存储读取失败');
        }
      } else {
        addLog('❌ Chrome storage API 不可用');
      }
    } catch (error) {
      addLog(`❌ 存储权限检查失败: ${error instanceof Error ? error.message : String(error)}`);
    }
  };

  const runCompleteTest = async () => {
    clearLogs();
    addLog('🧪 开始完整的钱包功能测试...');
    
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
      
      addLog('🎉 完整测试流程完成!');
    } catch (error) {
      addLog(`❌ 测试流程中断: ${error instanceof Error ? error.message : String(error)}`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-6 space-y-6">
      <Card>
        <div className="p-6">
          <h2 className="text-xl font-bold text-blue-600 mb-4">
            🧪 Ave Wallet 功能调试器
          </h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">测试密码:</label>
              <Input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="输入测试密码"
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
                创建钱包
              </Button>
              
              <Button 
                onClick={testUnlockWallet} 
                disabled={isLoading}
                type="primary"
                icon={<UnlockOutlined />}
              >
                解锁钱包
              </Button>
              
              <Button 
                onClick={testLockWallet} 
                disabled={isLoading}
                type="default"
                icon={<LockOutlined />}
              >
                锁定钱包
              </Button>
              
              <Button 
                onClick={testInitializeWallet} 
                disabled={isLoading}
                type="default"
                icon={<ReloadOutlined />}
              >
                初始化钱包
              </Button>
              
              <Button 
                onClick={testStoragePermissions} 
                disabled={isLoading}
                type="default"
                icon={<DatabaseOutlined />}
              >
                检查存储
              </Button>
              
              <Button 
                onClick={runCompleteTest} 
                disabled={isLoading}
                danger
              >
                完整测试
              </Button>
              
              <Button 
                onClick={clearLogs} 
                disabled={isLoading}
                icon={<ClearOutlined />}
              >
                清除日志
              </Button>
            </div>
          </div>
        </div>
      </Card>

      <Card>
        <div className="p-6">
          <h3 className="text-lg font-semibold mb-4">当前钱包状态</h3>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <strong>解锁状态:</strong> 
              <span className={`ml-2 ${isUnlocked ? 'text-green-600' : 'text-red-600'}`}>
                {isUnlocked ? <><UnlockOutlined className="mr-1" />已解锁</> : <><LockOutlined className="mr-1" />已锁定</>}
              </span>
            </div>
            <div>
              <strong>钱包数据:</strong> 
              <span className={`ml-2 ${wallet ? 'text-green-600' : 'text-gray-500'}`}>
                {wallet ? <><CheckCircleOutlined className="mr-1" />存在</> : <><CloseCircleOutlined className="mr-1" />不存在</>}
              </span>
            </div>
            {wallet && (
              <>
                <div>
                  <strong>账户数量:</strong> 
                  <span className="ml-2">{wallet.accounts?.length || 0}</span>
                </div>
                <div>
                  <strong>当前账户:</strong> 
                  <span className="ml-2">{wallet.currentAccountIndex + 1}</span>
                </div>
                {wallet.accounts?.[0]?.address && (
                  <div className="col-span-2">
                    <strong>钱包地址:</strong> 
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
          <h3 className="text-lg font-semibold mb-4">测试日志</h3>
          <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm h-64 overflow-y-auto">
            {testResults.length === 0 ? (
              <div className="text-gray-500">等待测试开始...</div>
            ) : (
              testResults.map((log, index) => (
                <div key={index} className="mb-1">
                  {log}
                </div>
              ))
            )}
            {isLoading && (
              <div className="text-yellow-400 animate-pulse">正在处理...</div>
            )}
          </div>
        </div>
      </Card>
    </div>
  );
}