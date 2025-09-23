# 📚 Ave Wallet API参考文档

## WalletService API

钱包核心服务类，提供所有钱包相关功能。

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

**参数:**
- `mnemonic`: 待验证的助记词

**返回值:**
- `boolean`: 助记词是否有效

### 账户管理

#### `addAccount(wallet: Wallet)`
添加新账户到钱包

```typescript
static addAccount(wallet: Wallet): Wallet
```

**参数:**
- `wallet`: 现有钱包对象

**返回值:**
- `Wallet`: 更新后的钱包对象

#### `importFromPrivateKey(privateKey: string)`
从私钥导入账户

```typescript
static importFromPrivateKey(privateKey: string): Account
```

**参数:**
- `privateKey`: 私钥字符串

**返回值:**
- `Account`: 导入的账户对象

---

## StorageService API

安全存储服务，管理本地数据。

### 数据存储

#### `saveWalletData(encryptedData: string)`
保存加密的钱包数据

```typescript
static async saveWalletData(encryptedData: string): Promise<boolean>
```

**参数:**
- `encryptedData`: 加密后的钱包数据

**返回值:**
- `boolean`: 保存是否成功

#### `getWalletData()`
获取存储的钱包数据

```typescript
static async getWalletData(): Promise<string | null>
```

**返回值:**
- `string | null`: 加密的钱包数据或null

### 加密解密

#### `encrypt(data: string, password: string)`
加密数据

```typescript
static encrypt(data: string, password: string): string
```

**参数:**
- `data`: 待加密的数据
- `password`: 加密密码

**返回值:**
- `string`: 加密后的数据

#### `decrypt(encryptedData: string, password: string)`
解密数据

```typescript
static decrypt(encryptedData: string, password: string): string | null
```

**参数:**
- `encryptedData`: 加密的数据
- `password`: 解密密码

**返回值:**
- `string | null`: 解密后的数据或null

---

## WalletStore API (React Hooks)

React状态管理Hook，提供钱包状态和操作方法。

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

**返回值:**
- `isUnlocked`: 钱包是否已解锁
- `wallet`: 钱包对象或null
- `currentNetwork`: 当前网络
- `transactions`: 交易记录数组
- `initializeWallet()`: 初始化钱包
- `createWallet()`: 创建新钱包
- `importWallet()`: 导入钱包
- `unlockWallet()`: 解锁钱包
- `lockWallet()`: 锁定钱包
- `addAccount()`: 添加账户
- `switchAccount()`: 切换账户
- `switchNetwork()`: 切换网络
- `addTransaction()`: 添加交易记录

### 使用示例

```typescript
import { useWalletStore } from './store/walletStore';

function WalletManager() {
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
        <button onClick={() => unlockWallet('mypassword')}>解锁钱包</button>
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

**属性说明:**
- `mnemonic`: 助记词
- `accounts`: 账户数组
- `currentAccountIndex`: 当前账户索引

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

**属性说明:**
- `address`: 账户地址
- `privateKey`: 私钥
- `publicKey`: 公钥
- `name`: 账户名称
- `balance`: 账户余额（可选）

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

**属性说明:**
- `name`: 网络名称
- `chainId`: 链ID
- `rpcUrl`: RPC节点URL
- `blockExplorerUrl`: 区块浏览器URL
- `nativeCurrency`: 原生代币信息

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

**属性说明:**
- `hash`: 交易哈希
- `from`: 发送方地址
- `to`: 接收方地址
- `value`: 交易金额
- `gasPrice`: Gas价格
- `gasLimit`: Gas限制
- `timestamp`: 时间戳
- `status`: 交易状态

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
  isAveWallet: true,
  isConnected: () => true
};
```

**属性说明:**
- `request`: 处理DApp请求的方法
- `isAveWallet`: 标识为Ave Wallet
- `isConnected`: 连接状态检查方法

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
  console.log('钱包创建成功');
} catch (error) {
  console.error('创建钱包失败:', error.message);
}
```

**最佳实践:**
- 始终使用try/catch处理异步操作
- 向用户显示友好的错误信息
- 记录详细的错误日志用于调试

---

## 开发最佳实践

### 安全性
- 始终验证用户输入
- 敏感数据加密存储
- 不在控制台输出私钥
- 使用HTTPS通信
- 实施内容安全策略

### 性能
- 使用React.memo优化组件渲染
- 合理使用useEffect依赖
- 懒加载非关键组件
- 优化图片和资源

### 用户体验
- 提供清晰的错误信息
- 适当的加载状态
- 响应式设计
- 一致的UI风格
- 无障碍访问支持