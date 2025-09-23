import React, { useState } from 'react';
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

interface AccountManagementProps {
  onBack: () => void;
}

export function AccountManagement({ onBack }: AccountManagementProps) {
  const [isAddingAccount, setIsAddingAccount] = useState(false);
  const [editingAccount, setEditingAccount] = useState<number | null>(null);
  const [newAccountName, setNewAccountName] = useState('');
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { wallet, addAccount, switchAccount } = useWalletStore();

  const handleAddAccount = async () => {
    setIsAddingAccount(true);
    try {
      await addAccount();
      setIsModalOpen(false);
    } catch (error) {
      console.error('Failed to add account:', error);
      message.error('添加账户失败');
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
    <div className="h-full flex flex-col p-4">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center">
          <Button 
            type="text" 
            icon={<ArrowLeftOutlined />} 
            onClick={onBack}
            className="flex items-center"
          />
          <h1 className="text-xl font-semibold ml-2">账户管理</h1>
        </div>
        
        <Button 
          type="primary" 
          icon={<PlusOutlined />} 
          onClick={() => setIsModalOpen(true)}
          size="small"
        >
          添加账户
        </Button>
        
        <Modal
          title="添加新账户"
          open={isModalOpen}
          onCancel={() => setIsModalOpen(false)}
          footer={[
            <Button key="cancel" onClick={() => setIsModalOpen(false)}>
              取消
            </Button>,
            <Button 
              key="add" 
              type="primary" 
              onClick={handleAddAccount}
              loading={isAddingAccount}
            >
              {isAddingAccount ? '创建中...' : '创建账户'}
            </Button>
          ]}
        >
          <p className="text-sm text-gray-600 mb-4">
            新账户将使用相同的助记词派生，确保您已安全备份助记词。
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
                        onChange={(e) => setNewAccountName(e.target.value)}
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
                          onClick={(e) => {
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
                      onClick={(e) => {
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
                    当前
                  </div>
                )}
              </div>
            </div>
          </Card>
        ))}
      </div>

      <div className="mt-6 p-4 bg-yellow-50 rounded-lg">
        <p className="text-sm text-yellow-800">
          💡 所有账户都使用相同的助记词。如果您丢失助记词，将无法恢复任何账户。
        </p>
      </div>
    </div>
  );
}