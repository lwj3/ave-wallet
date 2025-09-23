# 🚀 Ave Wallet 快速开始指南

## 🚀 5分钟上手Ave Wallet

### 1. 环境准备

确保您的系统已安装：
- Node.js 18+ 
- Chrome浏览器
- npm 或 yarn 包管理器

### 2. 安装与运行

```bash
# 克隆项目
cd ave-wallet

# 安装依赖
npm install
# 或使用 yarn
# yarn install

# 开发模式运行
npm run dev
# 或使用 yarn
# yarn dev
```

### 3. 加载到浏览器

1. 构建项目：
   ```bash
   npm run build
   # 或使用 yarn
   # yarn build
   ```

2. 打开Chrome浏览器，访问 `chrome://extensions/`

3. 开启右上角的"开发者模式"

4. 点击"加载已解压的扩展程序"

5. 选择项目目录下的 `build/chrome-mv3-prod` 文件夹

6. 扩展程序安装成功！点击浏览器工具栏中的钱包图标即可使用

### 4. 基本使用

#### 创建新钱包
1. 点击"创建新钱包"
2. 设置安全密码（至少8位）
3. 安全保存助记词
4. 确认已备份助记词
5. 钱包创建成功！

#### 导入现有钱包
1. 点击"导入现有钱包"
2. 输入12或24位助记词
3. 设置新密码
4. 钱包导入成功！

#### 解锁钱包
1. 输入之前设置的密码
2. 点击"解锁"按钮
3. 钱包解锁成功！

### 5. 主要功能

- **账户管理**: 查看地址、余额，切换账户
- **发送交易**: 向其他地址发送加密货币
- **接收资金**: 显示二维码接收付款
- **网络切换**: 支持以太坊、Polygon、BSC等
- **DApp连接**: 与去中心化应用交互
- **交易历史**: 查看历史交易记录
- **代币管理**: 查看和管理ERC-20代币
- **主题切换**: 支持深色/浅色主题

### 6. 开发调试

#### 查看日志
```bash
# 在Chrome扩展页面点击"检查视图"
# 或按F12打开开发者工具
```

#### 热重载
开发模式下，代码更改会自动重新构建并在浏览器中更新。

#### 常见问题
- **构建失败**: 检查Node.js版本，清除node_modules后重新安装
- **扩展无法加载**: 确保选择了正确的build目录
- **密码忘记**: 需要重新导入钱包（请妥善保管助记词）
- **助记词丢失**: 无法恢复钱包，请务必备份助记词
- **网络连接失败**: 检查RPC节点配置

### 7. 下一步

- 查看 [README.md](../README.md) 了解详细功能
- 阅读 [API.md](./API.md) 了解开发接口
- 查看 [DEPLOYMENT.md](./DEPLOYMENT.md) 了解部署方法
- 阅读 [TESTING.md](./TESTING.md) 了解测试方法

## 🎯 快速测试

1. 创建钱包后，可以在Ethereum测试网络上进行测试
2. 访问 [faucet.paradigm.xyz](https://faucet.paradigm.xyz) 获取测试ETH
3. 尝试发送小额测试交易
4. 连接 [Uniswap](https://app.uniswap.org) 等DApp测试兼容性
5. 测试账户切换功能
6. 验证网络切换功能
7. 测试主题切换功能

---

**提示**: 始终在测试网络上进行开发和测试，切勿在主网上使用未经充分测试的钱包！建议使用Goerli或Sepolia测试网络进行测试。

## 📦 项目特色

### 🎨 现代化UI
- 基于Ant Design组件库
- TailwindCSS样式系统
- 响应式设计
- 玻璃态效果设计
- 流畅动画效果
- 深色/浅色主题支持

### 🔒 企业级安全
- AES-256加密
- HD钱包标准
- 本地数据存储
- 安全的交易签名
- 私钥隔离保护
- OKX SDK集成

### 🌐 完整Web3支持
- EIP-1193标准兼容
- 支持所有以太坊网络
- DApp无缝连接
- 交易确认流程
- 消息签名支持
- 类型化数据签名(EIP-712)

### ⚡ 开发者友好
- TypeScript类型安全
- 模块化架构
- 完善的文档
- 易于扩展
- 丰富的API接口

## 🛠️ 核心技术栈

| 技术 | 版本 | 用途 |
|------|------|------|
| Plasmo | v0.90.5 | 浏览器扩展框架 |
| React | v18.3.1 | UI框架 |
| TypeScript | v5.9.2 | 类型系统 |
| TailwindCSS | v3.4.17 | 样式框架 |
| Ant Design | v5.27.4 | 组件库 |
| OKX SDK | v1.1.6 | 钱包SDK |
| ethers.js | v6.15.0 | 以太坊库 |
| crypto-js | v4.2.0 | 加密库 |
| Lucide React | v0.544.0 | 图标库 |
| Zustand | v4.5.2 | 状态管理 |

## 📱 功能清单

### ✅ 已实现功能
- [x] 钱包创建和导入
- [x] 助记词管理
- [x] 多账户支持
- [x] 发送和接收交易
- [x] Gas费估算
- [x] 网络切换
- [x] DApp连接
- [x] 交易签名
- [x] 安全存储
- [x] 账户切换
- [x] 地址复制
- [x] 主题切换
- [x] 设置管理

### 🔄 进行中功能
- [ ] 代币管理 (ERC-20)
- [ ] NFT展示
- [ ] 交易历史详情
- [ ] 地址簿功能
- [ ] 二维码扫描
- [ ] 多语言支持

### 🎯 计划功能
- [ ] 硬件钱包集成
- [ ] 多链支持
- [ ] DeFi协议集成
- [ ] 移动端适配
- [ ] 浏览器同步
- [ ] 社交功能

## 📂 项目架构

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

## 🔧 开发命令

```bash
# 🚀 开发模式
npm run dev
# 或使用 yarn
# yarn dev

# 🏗️ 构建项目
npm run build
# 或使用 yarn
# yarn build

# 📦 打包扩展
npm run package
# 或使用 yarn
# yarn package

# 🧪 运行测试
npm test
# 或使用 yarn
# yarn test

# 🔍 代码检查
npm run lint
# 或使用 yarn
# yarn lint

# 💅 代码格式化
npm run format
# 或使用 yarn
# yarn format

# 📊 类型检查
npm run type-check
# 或使用 yarn
# yarn type-check

# 🧹 清理缓存
npm run clean
# 或使用 yarn
# yarn clean
```

## 🌟 使用示例

### 创建钱包
```javascript
// 在DApp中连接钱包
const accounts = await window.ethereum.request({
  method: 'eth_requestAccounts'
});
console.log('已连接账户:', accounts[0]);
```

### 发送交易
```javascript
// 发送ETH交易
const txHash = await window.ethereum.request({
  method: 'eth_sendTransaction',
  params: [{
    from: '0x...',
    to: '0x...',
    value: '0x5af3107a4000' // 0.0001 ETH
  }]
});
```

### 签名消息
```javascript
// 签名消息
const signature = await window.ethereum.request({
  method: 'personal_sign',
  params: ['Hello Web3!', '0x...']
});
```

### 签名类型化数据
```javascript
// 签名EIP-712类型化数据
const signature = await window.ethereum.request({
  method: 'eth_signTypedData_v4',
  params: [account, JSON.stringify(typedData)]
});
```

### 切换网络
```javascript
// 切换到Polygon网络
await window.ethereum.request({
  method: 'wallet_switchEthereumChain',
  params: [{ chainId: '0x89' }]
});
```

## 🐛 故障排除

### 常见问题

#### 1. 构建失败
```bash
# 清理缓存
rm -rf node_modules .plasmo
npm install
npm run dev
```

#### 2. 扩展无法加载
- 检查Chrome版本 >= 88
- 确保开启开发者模式
- 检查build目录是否存在
- 确保选择了正确的build目录 (chrome-mv3-prod)

#### 3. Web3连接失败
- 检查网络连接
- 验证RPC URL配置
- 查看浏览器控制台错误

#### 4. 钱包数据损坏
```bash
# 清理钱包数据
# 在Chrome扩展页面点击"删除扩展程序"
# 重新安装扩展
```

#### 5. 助记词验证失败
- 检查助记词拼写
- 确保单词间用空格分隔
- 验证助记词数量（12或24个单词）

#### 6. 主题不生效
- 检查系统主题设置
- 确认CSS变量正确配置
- 查看TailwindCSS配置

### 调试技巧
```bash
# 详细构建日志
npm run dev -- --verbose
# 或使用 yarn
# yarn dev --verbose

# 检查扩展日志
chrome://extensions -> 钱包扩展 -> 详细信息 -> 检查视图

# 启用调试模式
# 在popup页面URL后添加 ?debug=true
```

## 📚 学习资源

### 官方文档
- [Plasmo文档](https://docs.plasmo.com/)
- [Ant Design文档](https://ant.design/docs/react/introduce)
- [TailwindCSS文档](https://tailwindcss.com/docs)
- [OKX Wallet SDK文档](https://github.com/okx/js-wallet-sdk)
- [ethers.js文档](https://docs.ethers.io/)
- [crypto-js文档](https://github.com/brix/crypto-js)

### 扩展学习
- [Chrome扩展开发指南](https://developer.chrome.com/docs/extensions/)
- [Web3开发教程](https://ethereum.org/developers/)
- [TypeScript最佳实践](https://typescript-eslint.io/)
- [EIP-1193标准](https://eips.ethereum.org/EIPS/eip-1193)
- [EIP-712标准](https://eips.ethereum.org/EIPS/eip-712)

## 🤝 社区支持

### 获取帮助
- 📖 查看[完整文档](./README.md)
- 🐛 提交[Issue](../../issues)
- 💬 加入[讨论](../../discussions)
- 📧 联系开发团队

### 贡献代码
1. Fork项目
2. 创建功能分支
3. 提交代码
4. 发起Pull Request

### 反馈建议
- 📝 提交功能建议
- 🐛 报告Bug
- 💡 分享使用体验

---

🎉 **现在你已经准备好开始使用这个强大的Web3钱包了！**