import React, { useState, useEffect } from 'react';
import { ArrowLeft, Plus, Copy, Edit, Check, MoreVertical } from 'lucide-react';
import { useWalletStore } from '~/store/walletStore';
import { Button, Card, Input, Modal, message } from 'antd';
import { 
  EditOutlined, 
  CopyOutlined, 
  CheckOutlined, 
  PlusOutlined, 
  ArrowLeftOutlined 
} from '@ant-design/icons';
import { useTranslation } from '../hooks/useTranslation';

interface AccountManagementProps {
  onBack: () => void;
}

export function AccountManagement({ onBack }: AccountManagementProps) {
  const [isAddingAccount, setIsAddingAccount] = useState(false);
  const [editingAccount, setEditingAccount] = useState<number | null>(null);
  const [newAccountName, setNewAccountName] = useState('');
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [key, setKey] = useState(0); // 用于强制重新渲染

  const { wallet, addAccount, switchAccount } = useWalletStore();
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

  const handleAddAccount = async () => {
    setIsAddingAccount(true);
    try {
      await addAccount();
      setIsModalOpen(false);
    } catch (error) {
      console.error('Failed to add account:', error);
      message.error(t('common.error'));
    } finally {
      setIsAddingAccount(false);
    }
  };

  const handleCopyAddress = async (address: string, index: number) => {
    await navigator.clipboard.writeText(address);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const formatAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  return (
    <div className="h-full flex flex-col p-4" key={key}>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center">
          <Button 
            type="text" 
            icon={<ArrowLeftOutlined />} 
            onClick={onBack}
            className="flex items-center"
          />
          <h1 className="text-xl font-semibold ml-2">{t('account.title')}</h1>
        </div>
        
        <Button 
          type="primary" 
          icon={<PlusOutlined />} 
          onClick={() => setIsModalOpen(true)}
          size="small"
        >
          {t('account.addAccount')}
        </Button>
        
        <Modal
          title={t('account.addNewAccount')}
          open={isModalOpen}
          onCancel={() => setIsModalOpen(false)}
          footer={[
            <Button key="cancel" onClick={() => setIsModalOpen(false)}>
              {t('common.cancel')}
            </Button>,
            <Button 
              key="add" 
              type="primary" 
              onClick={handleAddAccount}
              loading={isAddingAccount}
            >
              {isAddingAccount ? t('create.creating') : t('account.createAccount')}
            </Button>
          ]}
        >
          <p className="text-sm text-gray-600 mb-4">
            {t('account.addAccountDesc')}
          </p>
        </Modal>
      </div>

      <div className="flex-1 space-y-3">
        {wallet?.accounts.map((account, index) => (
          <Card
            key={index}
            className={`cursor-pointer transition-colors ${
              index === wallet.currentAccountIndex
                ? 'ring-2 ring-blue-500'
                : 'hover:bg-gray-50'
            }`}
            onClick={() => switchAccount(index)}
          >
            <div className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-2">
                    {editingAccount === index ? (
                      <Input
                        value={newAccountName}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setNewAccountName(e.target.value)}
                        onBlur={() => {
                          // 这里应该调用更新账户名的方法
                          setEditingAccount(null);
                        }}
                        onPressEnter={() => {
                          setEditingAccount(null);
                        }}
                        className="text-sm"
                        autoFocus
                      />
                    ) : (
                      <>
                        <h3 className="font-medium">{account.name}</h3>
                        <Button
                          type="text"
                          icon={<EditOutlined />}
                          className="h-6 w-6"
                          onClick={(e: React.MouseEvent) => {
                            e.stopPropagation();
                            setEditingAccount(index);
                            setNewAccountName(account.name);
                          }}
                        />
                      </>
                    )}
                  </div>
                  
                  <div className="flex items-center space-x-2 mt-1">
                    <span className="text-sm text-gray-500 font-mono">
                      {formatAddress(account.address)}
                    </span>
                    <Button
                      type="text"
                      icon={
                        copiedIndex === index ? (
                          <CheckOutlined className="text-green-600" />
                        ) : (
                          <CopyOutlined />
                        )
                      }
                      className="h-6 w-6"
                      onClick={(e: React.MouseEvent) => {
                        e.stopPropagation();
                        handleCopyAddress(account.address, index);
                      }}
                    />
                  </div>

                  <div className="text-lg font-semibold mt-2">
                    {account.balance || '0'} ETH
                  </div>
                </div>

                {index === wallet.currentAccountIndex && (
                  <div className="text-xs bg-blue-500 text-white px-2 py-1 rounded-full">
                    {t('account.current')}
                  </div>
                )}
              </div>
            </div>
          </Card>
        ))}
      </div>

      <div className="mt-6 p-4 bg-yellow-50 rounded-lg">
        <p className="text-sm text-yellow-800">
          {t('account.backupWarning')}
        </p>
      </div>
    </div>
  );
}