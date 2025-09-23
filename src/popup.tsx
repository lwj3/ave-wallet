import React, { useState, useEffect } from 'react';
import './style.css';
import { WelcomeScreen } from './components/WelcomeScreen';
import { CreateWallet } from './components/CreateWallet';
import { ImportWallet } from './components/ImportWallet';
import { UnlockScreen } from './components/UnlockScreen';
import { WalletDashboard } from './components/WalletDashboard';
import WalletDebugger from './components/WalletDebugger';
import { AccountManagement } from './components/AccountManagement';
import { SendTransaction } from './components/SendTransaction';
import { TransactionList } from './components/TransactionList';
import { useWalletStore } from './store/walletStore';
import { StorageService } from './services/storageService';
import { Button } from 'antd';
import { BugOutlined, ArrowLeftOutlined } from '@ant-design/icons';

type ViewType = 'welcome' | 'create' | 'import' | 'unlock' | 'dashboard' | 'debug' | 'account' | 'send' | 'transactions';

function PopupApp() {
  const { isUnlocked, wallet, initializeWallet, settings, applyTheme } = useWalletStore();
  const [currentView, setCurrentView] = useState<ViewType>('welcome');
  const [isDebugMode, setIsDebugMode] = useState(false);

  // 检查是否在开发环境中启用调试模式
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const debug = params.get('debug') === 'true' || process.env.NODE_ENV === 'development';
    setIsDebugMode(debug);
  }, []);

  // 监听导航事件
  useEffect(() => {
    const handleNavigate = (event: CustomEvent) => {
      const view = event.detail as ViewType;
      console.log('收到导航事件，切换到视图:', view);
      setCurrentView(view);
    };

    console.log('添加导航事件监听器');
    window.addEventListener('navigate', handleNavigate as EventListener);
    return () => {
      console.log('移除导航事件监听器');
      window.removeEventListener('navigate', handleNavigate as EventListener);
    };
  }, []);

  // 初始化钱包和应用主题
  useEffect(() => {
    const init = async () => {
      await initializeWallet();
      // 应用保存的主题设置
      applyTheme(settings.theme);
    };
    
    init();
  }, [initializeWallet, settings.theme, applyTheme]);

  // 根据钱包状态和解锁状态切换视图
  useEffect(() => {
    // 检查存储中是否有钱包数据
    const checkWalletData = async () => {
      try {
        const walletData = await StorageService.getWalletData();
        const hasWalletData = !!walletData;
        console.log('视图切换检查 - 当前视图:', currentView);
        console.log('视图切换检查 - isUnlocked:', isUnlocked);
        console.log('视图切换检查 - wallet:', wallet);
        console.log('视图切换检查 - hasWalletData:', hasWalletData);
        console.log('视图切换检查 - walletData:', walletData);
        
        // 只有在当前视图不是创建钱包相关视图时才进行自动切换
        if (currentView !== 'create') {
          if (hasWalletData && !isUnlocked) {
            console.log('切换到解锁视图');
            setCurrentView('unlock');
          } else if (hasWalletData && isUnlocked) {
            console.log('切换到仪表板视图');
            setCurrentView('dashboard');
          } else if (!hasWalletData) {
            console.log('切换到欢迎视图');
            setCurrentView('welcome');
          }
        }
      } catch (error) {
        console.error('检查钱包数据时出错:', error);
      }
    };
    
    checkWalletData();
  }, [wallet, isUnlocked]); // 依赖 wallet、isUnlocked 和 currentView 状态

  // 根据当前视图显示不同的组件
  const renderCurrentView = () => {
    switch (currentView) {
      case 'debug':
        return <WalletDebugger />;
        
      case 'account':
        return <AccountManagement onBack={() => setCurrentView('dashboard')} />;
        
      case 'send':
        return <SendTransaction onBack={() => setCurrentView('dashboard')} />;
        
      case 'transactions':
        return (
          <div className="h-full flex flex-col">
            <div className="flex items-center p-4 border-b">
              <Button 
                type="text" 
                icon={<ArrowLeftOutlined />} 
                onClick={() => setCurrentView('dashboard')}
              />
              <h1 className="text-xl font-semibold ml-2">交易记录</h1>
            </div>
            <div className="flex-1 p-4 overflow-y-auto">
              <TransactionList />
            </div>
          </div>
        );
        
      case 'create':
        return (
          <CreateWallet
            onBack={() => setCurrentView('welcome')}
            onSuccess={(mnemonic) => {
              // 创建钱包成功后，不直接跳转到仪表板
              // 而是让用户先确认助记词
              console.log('钱包创建成功，助记词:', mnemonic);
            }}
            onWalletCreated={() => {
              console.log('钱包创建完成，跳转到解锁页面');
              setCurrentView('unlock');
            }}
          />
        );
        
      case 'import':
        return (
          <ImportWallet
            onBack={() => setCurrentView('welcome')}
            onSuccess={() => setCurrentView('dashboard')}
          />
        );
        
      case 'unlock':
        return (
          <UnlockScreen
            onForgotPassword={() => setCurrentView('welcome')}
            onUnlockSuccess={() => {
              console.log('收到解锁成功回调');
            }}
          />
        );
        
      case 'dashboard':
        return <WalletDashboard />;
        
      case 'welcome':
      default:
        return (
          <WelcomeScreen
            onCreateWallet={() => setCurrentView('create')}
            onImportWallet={() => setCurrentView('import')}
          />
        );
    }
  };

  return (
    <div className="wallet-container w-[375px] h-[600px] mx-auto overflow-hidden bg-white rounded-xl shadow-2xl border border-gray-100 font-sans">
      {/* 调试模式切换按钮 */}
      {isDebugMode && currentView !== 'debug' && (
        <div className="absolute top-2 right-2 z-50">
          <Button
            type="primary"
            danger
            icon={<BugOutlined />}
            onClick={() => setCurrentView('debug')}
            size="small"
          >
            调试
          </Button>
        </div>
      )}
      
      {/* 从调试模式返回按钮 */}
      {currentView === 'debug' && (
        <div className="absolute top-2 left-2 z-50">
          <Button
            type="default"
            icon={<ArrowLeftOutlined />}
            onClick={() => setCurrentView('welcome')}
            size="small"
          >
            返回
          </Button>
        </div>
      )}
      
      <div className="w-full h-full overflow-auto">
        {renderCurrentView()}
      </div>
    </div>
  );
}

export default PopupApp;