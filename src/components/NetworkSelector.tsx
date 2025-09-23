import React, { useState } from 'react';
import { Network } from '../types/wallet';
import { NetworkService, NETWORKS } from '../services/networkService';
import { useWalletStore } from '../store/walletStore';
import { Button } from './ui/button';

interface NetworkSelectorProps {
  onClose?: () => void;
}

export function NetworkSelector({ onClose }: NetworkSelectorProps) {
  const { currentNetwork, switchNetwork } = useWalletStore();
  const [showTestnets, setShowTestnets] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const mainnets = NetworkService.getMainnets();
  const testnets = NetworkService.getTestnets();
  
  const networksToShow = showTestnets 
    ? [...mainnets, ...testnets] 
    : mainnets;

  const handleNetworkSwitch = async (network: Network) => {
    if (network.chainId === currentNetwork.chainId) {
      onClose?.();
      return;
    }

    setIsLoading(true);
    try {
      await switchNetwork(network);
      onClose?.();
    } catch (error) {
      console.error('Failed to switch network:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="card-modern max-w-md mx-auto">
      {/* 标题栏 */}
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold text-gray-800">选择网络</h3>
        <button
          onClick={onClose}
          className="btn-icon text-gray-500 hover:text-gray-700"
        >
          ✕
        </button>
      </div>

      {/* 测试网络开关 */}
      <div className="flex items-center justify-between mb-4 p-3 bg-gray-50 rounded-lg">
        <span className="text-sm font-medium text-gray-700">显示测试网络</span>
        <Button
          onClick={() => setShowTestnets(!showTestnets)}
          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
            showTestnets ? 'bg-blue-600' : 'bg-gray-300'
          }`}
        >
          <span
            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
              showTestnets ? 'translate-x-6' : 'translate-x-1'
            }`}
          />
        </Button>
      </div>

      {/* 网络列表 */}
      <div className="space-y-2 max-h-64 overflow-y-auto scrollbar-thin">
        {networksToShow.map((network) => (
          <NetworkItem
            key={network.chainId}
            network={network}
            isActive={network.chainId === currentNetwork.chainId}
            isLoading={isLoading}
            onClick={() => handleNetworkSwitch(network)}
          />
        ))}
      </div>

      {/* 添加自定义网络按钮 */}
      <div className="mt-4 pt-4 border-t border-gray-200">
        <button className="btn-ghost w-full text-blue-600 hover:text-blue-700">
          + 添加自定义网络
        </button>
      </div>
    </div>
  );
}

interface NetworkItemProps {
  network: Network;
  isActive: boolean;
  isLoading: boolean;
  onClick: () => void;
}

function NetworkItem({ network, isActive, isLoading, onClick }: NetworkItemProps) {
  return (
    <Button
      onClick={onClick}
      disabled={isLoading}
      className={`w-full p-3 rounded-lg text-left transition-all duration-200 ${
        isActive
          ? 'bg-blue-50 border-2 border-blue-500 text-blue-700'
          : 'bg-white border border-gray-200 hover:bg-gray-50 hover:border-gray-300'
      } ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
    >
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <div className="flex items-center">
            <div
              className={`w-3 h-3 rounded-full mr-3 ${
                network.testnet ? 'bg-orange-500' : 'bg-green-500'
              }`}
            />
            <div>
              <div className="font-medium text-gray-900">{network.name}</div>
              <div className="text-sm text-gray-500">
                {network.nativeCurrency.symbol} • Chain ID: {network.chainId}
              </div>
            </div>
          </div>
        </div>
        
        {isActive && (
          <div className="text-blue-600">
            ✓
          </div>
        )}
        
        {network.testnet && (
          <span className="ml-2 px-2 py-1 text-xs bg-orange-100 text-orange-600 rounded-full">
            测试网
          </span>
        )}
      </div>
    </Button>
  );
}

// 网络状态指示器组件
export function NetworkIndicator() {
  const { currentNetwork } = useWalletStore();
  const [showSelector, setShowSelector] = useState(false);

  return (
    <div className="relative">
      <Button
        onClick={() => setShowSelector(!showSelector)}
        className="flex items-center px-3 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors duration-200"
      >
        <div
          className={`w-2 h-2 rounded-full mr-2 ${
            currentNetwork.testnet ? 'bg-orange-500' : 'bg-green-500'
          }`}
        />
        <span className="text-sm font-medium text-gray-700 max-w-24 truncate">
          {currentNetwork.name}
        </span>
        <span className="ml-1 text-xs text-gray-500">▼</span>
      </Button>

      {showSelector && (
        <>
          {/* 遮罩层 */}
          <div
            className="fixed inset-0 z-10"
            onClick={() => setShowSelector(false)}
          />
          
          {/* 网络选择器 */}
          <div className="absolute top-full right-0 mt-2 z-20">
            <NetworkSelector onClose={() => setShowSelector(false)} />
          </div>
        </>
      )}
    </div>
  );
}

// 添加自定义网络对话框
export function AddNetworkDialog({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [formData, setFormData] = useState({
    name: '',
    chainId: '',
    rpcUrl: '',
    blockExplorerUrl: '',
    symbol: '',
    decimals: '18'
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      const chainId = parseInt(formData.chainId);
      if (isNaN(chainId) || chainId <= 0) {
        throw new Error('无效的链 ID');
      }

      const network: Network = {
        name: formData.name,
        chainId,
        rpcUrl: formData.rpcUrl,
        blockExplorerUrl: formData.blockExplorerUrl,
        nativeCurrency: {
          name: formData.symbol,
          symbol: formData.symbol,
          decimals: parseInt(formData.decimals)
        }
      };

      if (NetworkService.addCustomNetwork(network)) {
        onClose();
        // 重置表单
        setFormData({
          name: '',
          chainId: '',
          rpcUrl: '',
          blockExplorerUrl: '',
          symbol: '',
          decimals: '18'
        });
      } else {
        setError('添加网络失败');
      }
    } catch (error) {
      setError(error instanceof Error ? error.message : '添加网络失败');
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="card-modern max-w-md w-full mx-4">
        <h3 className="text-lg font-bold text-gray-800 mb-6">添加自定义网络</h3>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              网络名称
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="input-primary"
              placeholder="例如：Polygon"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              链 ID
            </label>
            <input
              type="number"
              value={formData.chainId}
              onChange={(e) => setFormData({ ...formData, chainId: e.target.value })}
              className="input-primary"
              placeholder="例如：137"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              RPC URL
            </label>
            <input
              type="url"
              value={formData.rpcUrl}
              onChange={(e) => setFormData({ ...formData, rpcUrl: e.target.value })}
              className="input-primary"
              placeholder="https://polygon-rpc.com"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              区块浏览器 URL（可选）
            </label>
            <input
              type="url"
              value={formData.blockExplorerUrl}
              onChange={(e) => setFormData({ ...formData, blockExplorerUrl: e.target.value })}
              className="input-primary"
              placeholder="https://polygonscan.com"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              货币符号
            </label>
            <input
              type="text"
              value={formData.symbol}
              onChange={(e) => setFormData({ ...formData, symbol: e.target.value })}
              className="input-primary"
              placeholder="例如：MATIC"
              required
            />
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-3 text-red-600 text-sm">
              {error}
            </div>
          )}

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="btn-secondary flex-1"
              disabled={isLoading}
            >
              取消
            </button>
            <button
              type="submit"
              className="btn-primary flex-1"
              disabled={isLoading}
            >
              {isLoading ? '添加中...' : '添加网络'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}