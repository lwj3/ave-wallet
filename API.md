# API参考文档

## WalletService API

### 钱包创建与管理

#### `createWallet()`
创建新的钱包

```typescript
static createWallet(): { mnemonic: string; wallet: Wallet }
```

**返回值:**
- `mnemonic`: 12位助记词
- `wallet`: 钱包对象，包含账户信息

#### `createWalletFromMnemonic(mnemonic: string)`
从助记词创建钱包

```typescript
static createWalletFromMnemonic(mnemonic: string): Wallet
```

**参数:**
- `mnemonic`: 有效的助记词

**返回值:**
- `Wallet`: 钱包对象

#### `validateMnemonic(mnemonic: string)`
验证助记词有效性

```typescript
static validateMnemonic(mnemonic: string): boolean
```

### 账户管理

#### `addAccount(wallet: Wallet)`
添加新账户到钱包

```typescript
static addAccount(wallet: Wallet): Wallet
```

#### `importFromPrivateKey(privateKey: string)`
从私钥导入账户

```typescript
static importFromPrivateKey(privateKey: string): Account
```

---

## StorageService API

### 数据存储

#### `saveWalletData(encryptedData: string)`
保存加密的钱包数据

```typescript
static async saveWalletData(encryptedData: string): Promise<boolean>
```

#### `getWalletData()`
获取存储的钱包数据

```typescript
static async getWalletData(): Promise<string | null>
```

### 加密解密

#### `encrypt(data: string, password: string)`
加密数据

```typescript
static encrypt(data: string, password: string): string
```

#### `decrypt(encryptedData: string, password: string)`
解密数据

```typescript
static decrypt(encryptedData: string, password: string): string | null
```

---

## WalletStore API (React Hooks)

### 状态管理

#### `useWalletStore()`
主要的状态管理Hook

```typescript
function useWalletStore(): {
  // 状态
  isUnlocked: boolean;
  wallet: Wallet | null;
  currentNetwork: Network;
  transactions: Transaction[];
  
  // 方法
  initializeWallet: () => Promise<void>;
  createWallet: (password: string) => Promise<{success: boolean; mnemonic?: string; error?: string}>;
  importWallet: (mnemonic: string, password: string) => Promise<{success: boolean; error?: string}>;
  unlockWallet: (password: string) => Promise<{success: boolean; error?: string}>;
  lockWallet: () => void;
  addAccount: () => void;
  switchAccount: (index: number) => void;
  switchNetwork: (network: Network) => Promise<void>;
  addTransaction: (transaction: Transaction) => void;
}
```

### 使用示例

```typescript
import { useWalletStore } from './store/walletStore';

function MyComponent() {
  const { 
    isUnlocked, 
    wallet, 
    createWallet, 
    unlockWallet 
  } = useWalletStore();

  const handleCreateWallet = async () => {
    const result = await createWallet('mypassword');
    if (result.success) {
      console.log('钱包创建成功:', result.mnemonic);
    }
  };

  return (
    <div>
      {!wallet ? (
        <button onClick={handleCreateWallet}>创建钱包</button>
      ) : !isUnlocked ? (
        <button onClick={() => unlockWallet('password')}>解锁钱包</button>
      ) : (
        <div>钱包已解锁</div>
      )}
    </div>
  );
}
```

---

## 类型定义

### Wallet
```typescript
interface Wallet {
  mnemonic: string;
  accounts: Account[];
  currentAccountIndex: number;
}
```

### Account
```typescript
interface Account {
  address: string;
  privateKey: string;
  publicKey: string;
  name: string;
  balance?: string;
}
```

### Network
```typescript
interface Network {
  name: string;
  chainId: number;
  rpcUrl: string;
  blockExplorerUrl: string;
  nativeCurrency: {
    name: string;
    symbol: string;
    decimals: number;
  };
}
```

### Transaction
```typescript
interface Transaction {
  hash: string;
  from: string;
  to: string;
  value: string;
  gasPrice: string;
  gasLimit: string;
  timestamp: number;
  status: 'pending' | 'confirmed' | 'failed';
}
```

---

## Chrome Extension API

### Background Script
后台脚本监听来自content script的消息：

```typescript
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  switch (request.type) {
    case "GET_WALLET_STATE":
      // 返回钱包状态
      break;
    case "SIGN_TRANSACTION":
      // 处理交易签名
      break;
  }
});
```

### Content Script
内容脚本注入Ethereum provider到网页：

```typescript
// 注入window.ethereum对象
window.ethereum = {
  request: async (args) => {
    // 处理DApp请求
  },
  isMetaMask: true,
  isConnected: () => true
};
```

---

## 错误处理

### 常见错误码

- `INVALID_MNEMONIC`: 无效的助记词
- `WRONG_PASSWORD`: 密码错误
- `WALLET_LOCKED`: 钱包已锁定
- `INSUFFICIENT_FUNDS`: 余额不足
- `NETWORK_ERROR`: 网络错误

### 错误处理示例

```typescript
try {
  const result = await createWallet('password');
  if (!result.success) {
    throw new Error(result.error);
  }
} catch (error) {
  console.error('创建钱包失败:', error.message);
}
```

---

## 开发最佳实践

1. **安全性**
   - 始终验证用户输入
   - 敏感数据加密存储
   - 不在控制台输出私钥

2. **性能**
   - 使用React.memo优化组件渲染
   - 合理使用useEffect依赖

3. **用户体验**
   - 提供清晰的错误信息
   - 适当的加载状态
   - 响应式设计