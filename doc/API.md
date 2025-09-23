# 📚 Ave Wallet API参考文档

## WalletService API

钱包核心服务类，提供所有钱包相关功能。

### 钱包创建与管理

#### `createWallet()`
创建新的钱包

```typescript
static async createWallet(): Promise<{ mnemonic: string; wallet: Wallet }>
```

**返回值:**
- `mnemonic`: 12位助记词
- `wallet`: 钱包对象，包含账户信息

#### `createWalletFromMnemonic(mnemonic: string)`
从助记词创建钱包

```typescript
static async createWalletFromMnemonic(mnemonic: string): Promise<Wallet>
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

#### `importFromPrivateKey(privateKey: string)`
从私钥导入账户

```typescript
static async importFromPrivateKey(privateKey: string): Promise<Account>
```

**参数:**
- `privateKey`: 私钥字符串

**返回值:**
- `Account`: 导入的账户对象

### 账户管理

#### `addAccount(wallet: Wallet)`
添加新账户到钱包

```typescript
static async addAccount(wallet: Wallet): Promise<Wallet>
```

**参数:**
- `wallet`: 现有钱包对象

**返回值:**
- `Wallet`: 更新后的钱包对象

### 交易处理

#### `signTransaction(privateKey: string, transaction: any)`
签名交易

```typescript
static async signTransaction(privateKey: string, transaction: any): Promise<string>
```

**参数:**
- `privateKey`: 账户私钥
- `transaction`: 交易数据

**返回值:**
- `string`: 签名后的交易数据

#### `signMessage(privateKey: string, message: string)`
签名消息

```typescript
static async signMessage(privateKey: string, message: string): Promise<string>
```

**参数:**
- `privateKey`: 账户私钥
- `message`: 待签名的消息

**返回值:**
- `string`: 签名结果

#### `signTypedData(privateKey: string, typedData: any)`
签名类型化数据 (EIP-712)

```typescript
static async signTypedData(privateKey: string, typedData: any): Promise<string>
```

**参数:**
- `privateKey`: 账户私钥
- `typedData`: EIP-712类型化数据

**返回值:**
- `string`: 签名结果

#### `getBalance(address: string, rpcUrl: string)`
获取账户余额

```typescript
static async getBalance(address: string, rpcUrl: string): Promise<string>
```

**参数:**
- `address`: 账户地址
- `rpcUrl`: RPC节点URL

**返回值:**
- `string`: 账户余额（wei单位）

#### `sendTransaction(signedTx: string, rpcUrl: string)`
发送已签名交易

```typescript
static async sendTransaction(signedTx: string, rpcUrl: string): Promise<string>
```

**参数:**
- `signedTx`: 已签名的交易数据
- `rpcUrl`: RPC节点URL

**返回值:**
- `string`: 交易哈希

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

#### `saveSettings(settings: object)`
保存用户设置

```typescript
static async saveSettings(settings: object): Promise<void>
```

**参数:**
- `settings`: 用户设置对象

#### `getSettings()`
获取用户设置

```typescript
static async getSettings(): Promise<object | null>
```

**返回值:**
- `object | null`: 用户设置或null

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
  tokens: Token[];
  settings: {
    currency: string;
    language: string;
    showTestnets: boolean;
    autoLock: boolean;
    autoLockTime: number;
    theme: 'light' | 'dark' | 'system';
  };
  
  // 方法
  initializeWallet: () => Promise<void>;
  createWallet: (password: string) => Promise<{success: boolean; mnemonic?: string; error?: string}>;
  importWallet: (mnemonic: string, password: string) => Promise<{success: boolean; error?: string}>;
  unlockWallet: (password: string) => Promise<{success: boolean; error?: string}>;
  lockWallet: () => void;
  addAccount: () => Promise<void>;
  switchAccount: (index: number) => void;
  switchNetwork: (network: Network) => Promise<void>;
  addTransaction: (transaction: Transaction) => void;
  updateSettings: (newSettings: Partial<Settings>) => void;
  toggleTheme: () => void;
  applyTheme: (theme: 'light' | 'dark' | 'system') => void;
}
```

**返回值:**
- `isUnlocked`: 钱包是否已解锁
- `wallet`: 钱包对象或null
- `currentNetwork`: 当前网络
- `transactions`: 交易记录数组
- `tokens`: 代币列表
- `settings`: 用户设置
- `initializeWallet()`: 初始化钱包
- `createWallet()`: 创建新钱包
- `importWallet()`: 导入钱包
- `unlockWallet()`: 解锁钱包
- `lockWallet()`: 锁定钱包
- `addAccount()`: 添加账户
- `switchAccount()`: 切换账户
- `switchNetwork()`: 切换网络
- `addTransaction()`: 添加交易记录
- `updateSettings()`: 更新设置
- `toggleTheme()`: 切换主题
- `applyTheme()`: 应用主题

### 使用示例

```typescript
import { useWalletStore } from './store/walletStore';

function WalletManager() {
  const { 
    isUnlocked, 
    wallet, 
    createWallet, 
    unlockWallet,
    settings,
    updateSettings,
    toggleTheme
  } = useWalletStore();

  const handleCreateWallet = async () => {
    const result = await createWallet('mypassword');
    if (result.success) {
      console.log('钱包创建成功:', result.mnemonic);
    }
  };

  const handleToggleTheme = () => {
    toggleTheme();
  };

  return (
    <div>
      <button onClick={handleToggleTheme}>
        切换主题 (当前: {settings.theme})
      </button>
      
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
  testnet?: boolean;
}
```

**属性说明:**
- `name`: 网络名称
- `chainId`: 链ID
- `rpcUrl`: RPC节点URL
- `blockExplorerUrl`: 区块浏览器URL
- `nativeCurrency`: 原生代币信息
- `testnet`: 是否为测试网络（可选）

### Token
```typescript
interface Token {
  address: string;
  symbol: string;
  name: string;
  decimals: number;
  balance?: string;
  price?: number;
  chainId: number;
  logoUri?: string;
}
```

**属性说明:**
- `address`: 代币合约地址
- `symbol`: 代币符号
- `name`: 代币名称
- `decimals`: 代币精度
- `balance`: 代币余额（可选）
- `price`: 代币价格（可选）
- `chainId`: 链ID
- `logoUri`: 代币Logo URI（可选）

### Transaction
```typescript
interface Transaction {
  hash: string;
  from: string;
  to: string;
  value: string;
  gasPrice: string;
  gasLimit: string;
  nonce: number;
  data?: string;
  timestamp: number;
  status: 'pending' | 'confirmed' | 'failed';
  chainId: number;
}
```

**属性说明:**
- `hash`: 交易哈希
- `from`: 发送方地址
- `to`: 接收方地址
- `value`: 交易金额
- `gasPrice`: Gas价格
- `gasLimit`: Gas限制
- `nonce`: 交易序号
- `data`: 交易数据（可选）
- `timestamp`: 时间戳
- `status`: 交易状态
- `chainId`: 链ID

### WalletState
```typescript
interface WalletState {
  isUnlocked: boolean;
  wallet: Wallet | null;
  currentNetwork: Network;
  transactions: Transaction[];
  tokens: Token[];
  settings: {
    currency: string;
    language: string;
    showTestnets: boolean;
    autoLock: boolean;
    autoLockTime: number;
    theme: 'light' | 'dark' | 'system';
  };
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
    case "SIGN_MESSAGE":
      // 处理消息签名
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
- `TRANSACTION_FAILED`: 交易失败
- `SIGNATURE_FAILED`: 签名失败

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
  
  // 根据错误类型显示不同提示
  if (error.message.includes('INVALID_MNEMONIC')) {
    alert('助记词无效');
  } else if (error.message.includes('WRONG_PASSWORD')) {
    alert('密码错误');
  }
}
```

**最佳实践:**
- 始终使用try/catch处理异步操作
- 向用户显示友好的错误信息
- 记录详细的错误日志用于调试
- 根据错误类型提供相应的解决方案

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
- 支持深色/浅色主题切换