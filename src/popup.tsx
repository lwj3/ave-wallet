import React, { useState, useEffect } from 'react';
import './style.css';
import { WelcomeScreen } from './components/WelcomeScreen';
import { CreateWallet } from './components/CreateWallet';
import { ImportWallet } from './components/ImportWallet';
import { UnlockScreen } from './components/UnlockScreen';
import { WalletDashboard } from './components/WalletDashboard';
import WalletDebugger from './components/WalletDebugger';
import { useWalletStore } from './store/walletStore';
import { Button } from './components/ui/button';

type ViewType = 'welcome' | 'create' | 'import' | 'unlock' | 'dashboard' | 'debug';

function PopupApp() {
  const { isUnlocked, wallet, initializeWallet } = useWalletStore();
  const [currentView, setCurrentView] = useState<ViewType>('welcome');
  const [hasWallet, setHasWallet] = useState(false);
  const [isDebugMode, setIsDebugMode] = useState(false);

  // 检查是否在开发环境中启用调试模式
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const debug = params.get('debug') === 'true' || process.env.NODE_ENV === 'development';
    setIsDebugMode(debug);
  }, []);

  useEffect(() => {
    const init = async () => {
      await initializeWallet();
      // 检查是否有钱包数据
      const hasWalletData = !!wallet;
      setHasWallet(hasWalletData);
      
      if (hasWalletData && !isUnlocked) {
        setCurrentView('unlock');
      } else if (hasWalletData && isUnlocked) {
        setCurrentView('dashboard');
      } else {
        setCurrentView('welcome');
      }
    };
    
    init();
  }, [wallet, isUnlocked]);

  // 根据当前视图显示不同的组件
  const renderCurrentView = () => {
    switch (currentView) {
      case 'debug':
        return <WalletDebugger />;
        
      case 'create':
        return (
          <CreateWallet
            onBack={() => setCurrentView('welcome')}
            onSuccess={() => setCurrentView('dashboard')}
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
            onClick={() => setCurrentView('debug')}
            className="text-xs bg-red-500 hover:bg-red-600 text-white px-2 py-1"
            size="sm"
            variant="default"
          >
            🔧 调试
          </Button>
        </div>
      )}
      
      {/* 从调试模式返回按钮 */}
      {currentView === 'debug' && (
        <div className="absolute top-2 left-2 z-50">
          <Button
            onClick={() => setCurrentView('welcome')}
            className="text-xs bg-gray-500 hover:bg-gray-600 text-white px-2 py-1"
            size="sm"
            variant="default"
          >
            ← 返回
          </Button>
        </div>
      )}
      
      <div className="w-full h-full">
        {renderCurrentView()}
      </div>
    </div>
  );
}

export default PopupApp;