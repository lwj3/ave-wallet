# 🦋 Ave Wallet - Web3浏览器钱包插件

一个使用现代技术栈开发的安全、易用的Web3加密钱包浏览器插件。

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Version](https://img.shields.io/badge/version-1.0.0-green.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue.svg)
![React](https://img.shields.io/badge/React-18.3-blue.svg)
![Plasmo](https://img.shields.io/badge/Plasmo-0.90.5-purple.svg)

## 📋 目录

- [🌟 特性](#-特性)
- [🛠️ 技术栈](#️-技术栈)
- [📁 项目结构](#-项目结构)
- [🚀 快速开始](#-快速开始)
- [💻 开发指南](#-开发指南)
- [🔧 配置说明](#-配置说明)
- [📱 功能介绍](#-功能介绍)
- [🔒 安全特性](#-安全特性)
- [🌐 Web3集成](#-web3集成)
- [📚 API文档](#-api文档)
- [🧪 测试](#-测试)
- [🚢 部署](#-部署)
- [📖 详细文档](#-详细文档)


## 🌟 特性

### 核心功能
- ✅ **完整的钱包管理** - 创建、导入、备份钱包
- ✅ **多账户支持** - HD钱包账户管理
- ✅ **安全存储** - AES加密的本地存储
- ✅ **账户切换** - 轻松在多个账户间切换
- ✅ **网络切换** - 支持多个以太坊网络
- ✅ **地址管理** - 便捷查看和复制钱包地址

### Web3集成
- ✅ **EIP-1193标准** - 符合以太坊Provider标准
- ✅ **DApp连接** - 与去中心化应用无缝交互
- ✅ **Provider注入** - 标准的Web3 Provider
- ✅ **消息签名** - 支持个人签名和类型化数据签名
- ✅ **交易确认** - 安全的交易确认流程

### 用户体验
- ✅ **现代化UI** - 基于Ant Design的精美界面
- ✅ **响应式设计** - 适配不同屏幕尺寸
- ✅ **玻璃态效果** - 现代化的视觉设计
- ✅ **流畅动画** - 优雅的过渡动画效果
- ✅ **直观操作** - 简单易懂的用户流程

## 🛠️ 技术栈

### 框架和工具
- **[Plasmo](https://plasmo.com/)** `v0.90.5` - 现代化浏览器扩展开发框架
- **[React](https://react.dev/)** `v18.3.1` - 用户界面库
- **[TypeScript](https://www.typescriptlang.org/)** `v5.9.2` - 类型安全的JavaScript

### UI和样式
- **[TailwindCSS](https://tailwindcss.com/)** `v3.4.17` - 实用优先的CSS框架
- **[Ant Design](https://ant.design/)** `v5.27.4` - 高质量React组件库
- **[Lucide React](https://lucide.dev/)** `v0.544.0` - 图标库

### 区块链和加密
- **[@okxweb3/coin-ethereum](https://github.com/okx/js-wallet-sdk)** - OKX Ethereum钱包SDK
- **[@okxweb3/crypto-lib](https://github.com/okx/js-wallet-sdk)** - OKX加密库
- **[crypto-js](https://cryptojs.gitbook.io/)** - 加密库
- **[bip39](https://github.com/bitcoinjs/bip39)** - 助记词生成和验证
- **[ethers.js](https://docs.ethers.io/)** `v6.15.0` - 以太坊JavaScript库

### 状态管理
- **[Zustand](https://github.com/pmndrs/zustand)** `v4.5.2` - 轻量级状态管理库

### 开发工具
- **[PostCSS](https://postcss.org/)** - CSS处理工具
- **[Autoprefixer](https://autoprefixer.github.io/)** - CSS前缀自动添加

## 📁 项目结构

```
ave-wallet/
├── src/                          # 源代码目录
│   ├── components/               # React组件
│   │   ├── WelcomeScreen.tsx    # 欢迎界面
│   │   ├── CreateWallet.tsx     # 创建钱包
│   │   ├── ImportWallet.tsx     # 导入钱包
│   │   ├── UnlockScreen.tsx     # 解锁界面
│   │   ├── WalletDashboard.tsx  # 钱包主界面
│   │   ├── SendTransaction.tsx  # 发送交易
│   │   ├── Receive.tsx          # 接收界面
│   │   ├── AccountManagement.tsx # 账户管理
│   │   ├── NetworkSelector.tsx  # 网络选择器
│   │   ├── TransactionList.tsx  # 交易列表
│   │   └── WalletDebugger.tsx   # 调试工具
│   ├── services/                # 服务层
│   │   ├── walletService.ts     # 钱包服务
│   │   ├── storageService.ts    # 存储服务
│   │   ├── networkService.ts    # 网络服务
│   │   └── rpcService.ts        # RPC服务
│   ├── store/                   # 状态管理
│   │   └── walletStore.ts       # 钱包状态
│   ├── types/                   # 类型定义
│   │   ├── wallet.ts            # 钱包类型
│   │   ├── chrome.d.ts          # Chrome扩展类型
│   │   └── global.d.ts          # 全局类型定义
│   ├── utils/                   # 工具函数
│   │   ├── cn.ts                # 样式合并工具
│   │   └── i18n.ts              # 国际化
│   ├── background.ts            # Background Script
│   ├── popup.tsx                # Popup入口文件
│   └── style.css                # 全局样式
├── contents/                    # Content Scripts
│   └── inject-provider.ts       # Web3 Provider注入
├── assets/                      # 静态资源
│   └── icon.png                 # 插件图标
├── static/                      # 静态文件
│   └── background/              # Background脚本
├── doc/                         # 详细文档
│   ├── API.md                   # API参考文档
│   ├── DEMO_SCRIPT.md           # 演示脚本文档
│   ├── DEPLOYMENT.md            # 部署指南
│   ├── QUICKSTART.md            # 快速开始指南
│   └── TESTING.md               # 测试指南
├── package.json                 # 项目配置
├── tsconfig.json                # TypeScript配置
├── tailwind.config.js           # Tailwind配置
├── postcss.config.js            # PostCSS配置
└── README.md                    # 项目说明
```

## 🚀 快速开始

### 环境要求
- **Node.js** >= 18.0.0
- **npm** >= 9.0.0 或 **yarn** >= 1.22.0
- **Chrome浏览器** >= 88

### 安装依赖
```bash
# 克隆项目
git clone https://github.com/lwj3/ave-wallet
cd ave-wallet

# 安装依赖
npm install
# 或使用 yarn
# yarn install
```

### 开发模式
```bash
# 启动开发服务器
npm run dev
# 或使用 yarn
# yarn dev
```

### 在Chrome中加载扩展
1. 打开Chrome浏览器
2. 访问 `chrome://extensions/`
3. 启用 "开发者模式"
4. 点击 "加载已解压的扩展程序"
5. 选择项目的 `build/chrome-mv3-dev` 目录

### 构建生产版本
```bash
# 构建项目
npm run build
# 或使用 yarn
# yarn build

# 打包扩展
npm run package
# 或使用 yarn
# yarn package
```

## 💻 开发指南

### 开发环境设置
1. **IDE推荐**: VS Code
2. **推荐扩展**:
   - TypeScript Hero
   - Tailwind CSS IntelliSense
   - ES7+ React/Redux/React-Native snippets
   - Prettier - Code formatter
   - ESLint

### 代码规范
- 使用TypeScript进行类型检查
- 遵循ESLint和Prettier配置
- 组件使用函数式组件和Hooks
- 使用semantic commit messages
- 遵循React最佳实践

### 添加新功能
1. 在 `src/components/` 中创建新组件
2. 在 `src/services/` 中添加业务逻辑
3. 更新 `src/store/` 中的状态管理
4. 添加必要的类型定义到 `src/types/`
5. 更新相关文档

## 🔧 配置说明

### TailwindCSS配置
```javascript
// tailwind.config.js
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        border: "hsl(var(--border))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
    },
  },
  plugins: [],
}
```

### PostCSS配置
```javascript
// postcss.config.js
module.exports = {
  plugins: [
    require('tailwindcss'),
    require('autoprefixer')
  ]
}
```

### Plasmo配置
Plasmo会自动处理大部分配置，但你可以在 `package.json` 中自定义：

```json
{
  "scripts": {
    "dev": "plasmo dev",
    "build": "plasmo build",
    "package": "plasmo package",
    "test": "jest",
    "lint": "eslint src --ext .ts,.tsx"
  }
}
```

### TypeScript配置
项目使用严格的TypeScript配置，支持路径映射：

```json
{
  "compilerOptions": {
    "strict": true,
    "baseUrl": ".",
    "paths": {
      "~*": ["./src/*"]
    }
  }
}
```

## 📱 功能介绍

### 钱包管理
- **创建钱包**: 生成12位助记词，设置密码保护
- **导入钱包**: 使用助记词恢复现有钱包
- **账户管理**: 支持创建和管理多个账户
- **备份提醒**: 引导用户安全备份助记词
- **钱包锁定**: 自动锁定保护隐私

### 交易功能
- **发送交易**: 支持ETH和ERC-20代币转账
- **Gas费估算**: 智能计算最优gas价格
- **交易历史**: 完整的交易记录和状态追踪
- **交易确认**: 详细的交易信息展示
- **地址簿**: 保存常用收款地址

### 网络管理
- **多网络支持**: 以太坊主网、测试网等
- **自定义网络**: 添加自定义RPC网络
- **网络切换**: 快速切换不同网络
- **网络状态**: 实时显示网络连接状态
- **网络配置**: 管理RPC节点设置

### 安全功能
- **密码保护**: 钱包解锁需要密码验证
- **自动锁定**: 设置自动锁定时间
- **助记词加密**: 使用AES加密存储敏感数据
- **交易签名**: 安全的交易签名流程
- **私钥保护**: 私钥永不离开本地环境

## 🔒 安全特性

### 数据保护
- **本地存储**: 所有数据存储在浏览器本地
- **AES加密**: 使用AES-256加密算法保护私钥
- **密码策略**: 强制使用强密码
- **会话管理**: 自动过期和锁定机制
- **数据隔离**: 敏感数据与页面环境隔离

### 私钥安全
- **HD钱包**: 使用BIP44标准派生账户
- **助记词备份**: 12位助记词备份和恢复
- **私钥隔离**: 私钥永不离开本地环境
- **签名隔离**: 交易签名在沙盒环境中进行
- **加密存储**: 所有敏感数据加密保存

### 代码安全
- **内容安全策略**: 严格的CSP配置
- **输入验证**: 所有用户输入都经过验证
- **依赖扫描**: 定期扫描依赖项安全漏洞
- **代码审计**: 定期进行代码安全审计
- **权限控制**: 最小化扩展权限需求

## 🌐 Web3集成

### Provider API
钱包实现了完整的EIP-1193 Provider API：

```
// 连接钱包
await window.ethereum.request({ method: 'eth_requestAccounts' });

// 发送交易
await window.ethereum.request({
  method: 'eth_sendTransaction',
  params: [{
    from: '0x...',
    to: '0x...',
    value: '0x...'
  }]
});

// 签名消息
await window.ethereum.request({
  method: 'personal_sign',
  params: [message, address]
});

// 签名类型化数据
await window.ethereum.request({
  method: 'eth_signTypedData_v4',
  params: [address, typedData]
});
```

### 支持的方法
- `eth_requestAccounts` - 请求账户访问
- `eth_accounts` - 获取已连接账户
- `eth_chainId` - 获取当前链ID
- `eth_sendTransaction` - 发送交易
- `eth_signTransaction` - 签名交易
- `personal_sign` - 个人签名
- `eth_signTypedData_v4` - 类型化数据签名
- `wallet_switchEthereumChain` - 切换网络
- `wallet_addEthereumChain` - 添加网络
- `eth_getBalance` - 获取账户余额

### 事件系统
```
// 监听账户变化
window.ethereum.on('accountsChanged', (accounts) => {
  console.log('账户已切换:', accounts);
});

// 监听网络变化
window.ethereum.on('chainChanged', (chainId) => {
  console.log('网络已切换:', chainId);
});

// 监听连接状态
window.ethereum.on('connect', (connectInfo) => {
  console.log('已连接到网络:', connectInfo);
});
```

## 📚 API文档

### WalletService
钱包核心服务类，提供所有钱包相关功能：

```
class WalletService {
  // 生成助记词
  generateMnemonic(): string
  
  // 验证助记词
  validateMnemonic(mnemonic: string): boolean
  
  // 创建钱包
  createWalletFromMnemonic(mnemonic: string, password: string): Promise<Wallet>
  
  // 创建账户
  createAccount(wallet: Wallet, accountIndex: number): Promise<Account>
  
  // 获取余额
  getBalance(address: string, network: Network): Promise<string>
  
  // 发送交易
  sendTransaction(...params): Promise<string>
  
  // 加密钱包
  encryptWallet(wallet: Wallet, password: string): string
  
  // 解密钱包
  decryptWallet(encryptedWallet: string, password: string): Wallet
}
```

### StorageService
安全存储服务，管理本地数据：

```
class StorageService {
  // 保存加密钱包
  saveEncryptedWallet(encryptedWallet: string): Promise<void>
  
  // 获取加密钱包
  getEncryptedWallet(): Promise<string | null>
  
  // 保存网络配置
  saveNetworks(networks: Network[]): Promise<void>
  
  // 获取网络配置
  getNetworks(): Promise<Network[]>
  
  // 保存设置
  saveSettings(settings: object): Promise<void>
}
```

### WalletStore
React状态管理store：

```
interface WalletStore {
  // 状态
  isUnlocked: boolean
  wallet: Wallet | null
  currentNetwork: Network
  transactions: Transaction[]
  
  // 操作
  setUnlocked(isUnlocked: boolean): void
  createWallet(mnemonic: string, password: string): Promise<void>
  unlockWallet(password: string): Promise<boolean>
  addAccount(): Promise<void>
  switchAccount(index: number): void
  refreshBalances(): Promise<void>
}
```

## 🧪 测试

### 运行测试
```
# 运行所有测试
npm test
# 或使用 yarn
# yarn test

# 运行测试并生成覆盖率报告
npm run test:coverage
# 或使用 yarn
# yarn test:coverage

# 监视模式运行测试
npm run test:watch
# 或使用 yarn
# yarn test:watch
```

### 测试结构
```
tests/
├── components/          # 组件测试
├── services/           # 服务测试
├── utils/              # 工具函数测试
└── e2e/                # 端到端测试
```

### 测试覆盖率目标
- 单元测试覆盖率 > 80%
- 集成测试覆盖率 > 70%
- 端到端测试覆盖主要用户流程

## 🚢 部署

### Chrome Web Store发布
1. **准备材料**:
   - 应用图标 (128x128, 48x48, 16x16)
   - 应用截图 (1280x800)
   - 应用描述和详细信息

2. **构建发布版本**:
   ```bash
   npm run build
   npm run package
   ```

3. **上传到Chrome Web Store**:
   - 访问 [Chrome开发者控制台](https://chrome.google.com/webstore/devconsole)
   - 上传zip文件
   - 填写应用信息
   - 提交审核

### 自签名发布
```
# 生成私钥
openssl genrsa -out key.pem 2048

# 打包扩展
chrome --pack-extension=./build/chrome-mv3-prod --pack-extension-key=key.pem
```

## 📖 详细文档

为了更好地了解和使用Ave Wallet，我们提供了以下详细的文档：

- [📘 API参考文档](./doc/API.md) - 详细的API说明和使用示例
- [🎬 演示脚本](./doc/DEMO_SCRIPT.md) - 完整的功能演示流程和脚本
- [🚀 部署指南](./doc/DEPLOYMENT.md) - 详细的部署和发布步骤
- [⚡ 快速开始指南](./doc/QUICKSTART.md) - 5分钟快速上手教程
- [🧪 测试指南](./doc/TESTING.md) - 完整的测试流程和检查清单

## 🙏 致谢

以下开源项目：
- [Plasmo](https://plasmo.com/) - 现代化扩展开发框架
- [Ant Design](https://ant.design/) - 优雅的React组件库
- [TailwindCSS](https://tailwindcss.com/) - 实用的CSS框架
- [OKX JS Wallet SDK](https://github.com/okx/js-wallet-sdk) - 专业的钱包SDK
- [crypto-js](https://github.com/brix/crypto-js) - JavaScript加密库