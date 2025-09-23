import React, { useState } from 'react';
import { Button } from '~/components/ui/button';
import { Input } from '~/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '~/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '~/components/ui/dialog';
import { ArrowLeft, Plus, Copy, Edit, Check, MoreVertical } from 'lucide-react';
import { useWalletStore } from '~/store/walletStore';

interface AccountManagementProps {
  onBack: () => void;
}

export function AccountManagement({ onBack }: AccountManagementProps) {
  const [isAddingAccount, setIsAddingAccount] = useState(false);
  const [editingAccount, setEditingAccount] = useState<number | null>(null);
  const [newAccountName, setNewAccountName] = useState('');
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const { wallet, addAccount, switchAccount } = useWalletStore();

  const handleAddAccount = async () => {
    setIsAddingAccount(true);
    try {
      await addAccount();
    } catch (error) {
      console.error('Failed to add account:', error);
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
          <Button variant="ghost" size="icon" onClick={onBack}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <h1 className="text-xl font-semibold ml-2">账户管理</h1>
        </div>
        
        <Dialog>
          <DialogTrigger asChild>
            <Button size="sm">
              <Plus className="h-4 w-4 mr-1" />
              添加账户
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>添加新账户</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <p className="text-sm text-muted-foreground">
                新账户将使用相同的助记词派生，确保您已安全备份助记词。
              </p>
              <Button
                onClick={handleAddAccount}
                disabled={isAddingAccount}
                className="w-full"
              >
                {isAddingAccount ? '创建中...' : '创建账户'}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="flex-1 space-y-3">
        {wallet?.accounts.map((account, index) => (
          <Card
            key={index}
            className={`cursor-pointer transition-colors ${
              index === wallet.currentAccountIndex
                ? 'ring-2 ring-primary'
                : 'hover:bg-muted/50'
            }`}
            onClick={() => switchAccount(index)}
          >
            <CardContent className="p-4">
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
                        onKeyPress={(e) => {
                          if (e.key === 'Enter') {
                            setEditingAccount(null);
                          }
                        }}
                        className="text-sm"
                        autoFocus
                      />
                    ) : (
                      <>
                        <h3 className="font-medium">{account.name}</h3>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-6 w-6"
                          onClick={(e) => {
                            e.stopPropagation();
                            setEditingAccount(index);
                            setNewAccountName(account.name);
                          }}
                        >
                          <Edit className="h-3 w-3" />
                        </Button>
                      </>
                    )}
                  </div>
                  
                  <div className="flex items-center space-x-2 mt-1">
                    <span className="text-sm text-muted-foreground font-mono">
                      {formatAddress(account.address)}
                    </span>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-6 w-6"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleCopyAddress(account.address, index);
                      }}
                    >
                      {copiedIndex === index ? (
                        <Check className="h-3 w-3 text-green-600" />
                      ) : (
                        <Copy className="h-3 w-3" />
                      )}
                    </Button>
                  </div>

                  <div className="text-lg font-semibold mt-2">
                    {account.balance || '0'} ETH
                  </div>
                </div>

                {index === wallet.currentAccountIndex && (
                  <div className="text-xs bg-primary text-primary-foreground px-2 py-1 rounded-full">
                    当前
                  </div>
                )}
              </div>
            </CardContent>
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