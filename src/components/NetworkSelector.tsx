import React, { useState, useEffect } from 'react';
import { Network } from '../types/wallet';
import { NetworkService, NETWORKS } from '../services/networkService';
import { useWalletStore } from '../store/walletStore';
import { Button, Switch, Modal, Form, Input, message } from 'antd';
import { 
  CheckOutlined, 
  CloseOutlined, 
  DownOutlined, 
  PlusOutlined 
} from '@ant-design/icons';
import { useTranslation } from '../hooks/useTranslation';

interface NetworkSelectorProps {
  onClose?: () => void;
}

export function NetworkSelector({ onClose }: NetworkSelectorProps) {
  const { currentNetwork, switchNetwork } = useWalletStore();
  const [showTestnets, setShowTestnets] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [key, setKey] = useState(0); // 用于强制重新渲染
  const { t } = useTranslation();

  // 监听语言切换事件
  useEffect(() => {
    const handleLanguageChange = () => {
      // 强制重新渲染组件
      setKey(prev => prev + 1);
    };

    window.addEventListener('languageChanged', handleLanguageChange);
    return () => {
      window.removeEventListener('languageChanged', handleLanguageChange);
    };
  }, []);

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
      message.error(t('common.error'));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="card-modern max-w-md mx-auto" key={key}>
      {/* 标题栏 */}
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold text-gray-800">{t('network.selectNetwork')}</h3>
        <button
          onClick={onClose}
          className="btn-icon text-gray-500 hover:text-gray-700"
        >
          ✕
        </button>
      </div>

      {/* 测试网络开关 */}
      <div className="flex items-center justify-between mb-4 p-3 bg-gray-50 rounded-lg">
        <span className="text-sm font-medium text-gray-700">{t('network.showTestnets')}</span>
        <Switch
          checked={showTestnets}
          onChange={setShowTestnets}
        />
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
            t={t}
          />
        ))}
      </div>

      {/* 添加自定义网络按钮 */}
      <div className="mt-4 pt-4 border-t border-gray-200">
        <button className="btn-ghost w-full text-blue-600 hover:text-blue-700">
          <PlusOutlined className="mr-1" /> {t('network.addCustomNetwork')}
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
  t: (key: any) => string;
}

function NetworkItem({ network, isActive, isLoading, onClick, t }: NetworkItemProps) {
  return (
    <Button
      onClick={onClick}
      loading={isLoading}
      disabled={isLoading}
      size='large'
      className={`w-full px-3 py-6 rounded-lg text-left transition-all duration-200 ${
        isActive
          ? 'bg-blue-50 border-2 border-blue-500 text-blue-700'
          : 'bg-white border border-gray-200 hover:bg-gray-50 hover:border-gray-300'
      }`}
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
              <div className="font-sm text-gray-900">{network.name}</div>
              <div className="text-xs text-gray-500">
                {network.nativeCurrency.symbol} • Chain ID: {network.chainId}
              </div>
            </div>
          </div>
        </div>
        
        {isActive && (
          <div className="text-blue-600">
            <CheckOutlined />
          </div>
        )}
        
        {network.testnet && (
          <span className="ml-2 px-2 py-1 text-xs bg-orange-100 text-orange-600 rounded-full">
            {t('network.testnet')}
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
  const [key, setKey] = useState(0); // 用于强制重新渲染
  const { t } = useTranslation();

  // 监听语言切换事件
  useEffect(() => {
    const handleLanguageChange = () => {
      // 强制重新渲染组件
      setKey(prev => prev + 1);
    };

    window.addEventListener('languageChanged', handleLanguageChange);
    return () => {
      window.removeEventListener('languageChanged', handleLanguageChange);
    };
  }, []);

  return (
    <div className="relative" key={key}>
      <Button
        onClick={() => setShowSelector(!showSelector)}
        className="w-[115px] flex items-center px-3 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors duration-200"
      >
        <div
          className={`w-2 h-2 rounded-full mr-2 ${
            currentNetwork.testnet ? 'bg-orange-500' : 'bg-green-500'
          }`}
        />
        <span className="text-sm font-medium text-gray-700 max-w-24 truncate">
          {currentNetwork.name}
        </span>
        <DownOutlined className="ml-1 text-xs text-gray-500" />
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
  const [form] = Form.useForm();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [key, setKey] = useState(0); // 用于强制重新渲染
  const { t } = useTranslation();

  // 监听语言切换事件
  useEffect(() => {
    const handleLanguageChange = () => {
      // 强制重新渲染组件
      setKey(prev => prev + 1);
    };

    window.addEventListener('languageChanged', handleLanguageChange);
    return () => {
      window.removeEventListener('languageChanged', handleLanguageChange);
    };
  }, []);

  const handleSubmit = async (values: any) => {
    setIsLoading(true);
    setError('');

    try {
      const chainId = parseInt(values.chainId);
      if (isNaN(chainId) || chainId <= 0) {
        throw new Error(t('network.invalidChainId'));
      }

      const network: Network = {
        name: values.name,
        chainId,
        rpcUrl: values.rpcUrl,
        blockExplorerUrl: values.blockExplorerUrl,
        nativeCurrency: {
          name: values.symbol,
          symbol: values.symbol,
          decimals: parseInt(values.decimals)
        }
      };

      if (NetworkService.addCustomNetwork(network)) {
        onClose();
        form.resetFields();
        message.success(t('network.addSuccess'));
      } else {
        setError(t('network.addFailed'));
      }
    } catch (error) {
      setError(error instanceof Error ? error.message : t('network.addFailed'));
      message.error(t('network.addFailed'));
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <Modal
      title={t('network.addCustomNetwork')}
      open={isOpen}
      onCancel={onClose}
      footer={null}
      width={400}
      key={key}
    >
      <Form
        form={form}
        onFinish={handleSubmit}
        layout="vertical"
      >
        <Form.Item
          name="name"
          label={t('network.name')}
          rules={[{ required: true, message: t('network.name') }]}
        >
          <Input placeholder={t('network.name')} />
        </Form.Item>

        <Form.Item
          name="chainId"
          label={t('network.chainId')}
          rules={[{ required: true, message: t('network.chainId') }]}
        >
          <Input type="number" placeholder="例如：137" />
        </Form.Item>

        <Form.Item
          name="rpcUrl"
          label={t('network.rpcUrl')}
          rules={[{ required: true, message: t('network.rpcUrl') }]}
        >
          <Input placeholder="https://polygon-rpc.com" />
        </Form.Item>

        <Form.Item
          name="blockExplorerUrl"
          label={t('network.blockExplorerUrl')}
        >
          <Input placeholder="https://polygonscan.com" />
        </Form.Item>

        <Form.Item
          name="symbol"
          label={t('network.symbol')}
          rules={[{ required: true, message: t('network.symbol') }]}
        >
          <Input placeholder="例如：MATIC" />
        </Form.Item>

        <Form.Item
          name="decimals"
          label={t('network.decimals')}
          initialValue="18"
        >
          <Input type="number" placeholder="18" />
        </Form.Item>

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-3 text-red-600 text-sm mb-4">
            {error}
          </div>
        )}

        <div className="flex gap-3 pt-4">
          <Button onClick={onClose} disabled={isLoading} className="flex-1">
            {t('common.cancel')}
          </Button>
          <Button type="primary" htmlType="submit" loading={isLoading} className="flex-1">
            {isLoading ? t('network.adding') : t('network.addNetwork')}
          </Button>
        </div>
      </Form>
    </Modal>
  );
}