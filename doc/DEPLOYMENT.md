# 🚀 Ave Wallet 部署指南

## 🌐 浏览器扩展发布

### Chrome Web Store发布

#### 1. 准备工作

1. **注册开发者账户**
   - 访问 [Chrome Web Store Developer Dashboard](https://chrome.google.com/webstore/devconsole/)
   - 支付$5注册费

2. **准备应用图标**
   ```
   icons/
   ├── icon-16.png   (16x16)
   ├── icon-32.png   (32x32)
   ├── icon-48.png   (48x48)
   ├── icon-64.png   (64x64)
   └── icon-128.png  (128x128)
   ```

3. **准备宣传素材**
   - 应用截图 (1280x800 或 640x400)
   - 宣传图片 (440x280)
   - 详细描述文案
   - 功能亮点说明

#### 2. 构建发布版本

```bash
# 构建生产版本
npm run build
# 或使用 yarn
# yarn build

# 检查构建文件
ls build/chrome-mv3-prod/
```

#### 3. 创建发布包

```bash
# 进入构建目录
cd build/chrome-mv3-prod

# 创建zip包
zip -r ave-wallet-v1.0.0.zip .
```

#### 4. 上传到Chrome Web Store

1. 登录开发者控制台
2. 点击"新增商品"
3. 上传zip文件
4. 填写商品信息：
   - 名称: Ave Wallet
   - 描述: Web3钱包浏览器插件
   - 类别: 效率工具
   - 语言支持: 中文、英文

5. 设置隐私政策
6. 提交审核

### Firefox Add-ons发布

#### 1. 修改manifest.json

Firefox使用manifest v2，需要适配：

```json
{
  "manifest_version": 2,
  "name": "Ave Wallet",
  "version": "1.0.0",
  "description": "Web3钱包浏览器插件",
  
  "background": {
    "scripts": ["background.js"],
    "persistent": false
  },
  
  "browser_action": {
    "default_popup": "popup.html",
    "default_title": "Ave Wallet"
  },
  
  "permissions": [
    "storage",
    "activeTab"
  ]
}
```

#### 2. 提交到AMO

1. 访问 [Firefox Developer Hub](https://addons.mozilla.org/developers/)
2. 创建新扩展
3. 上传xpi文件
4. 填写详细信息
5. 提交审核

---

## ⚙️ 生产环境优化

### 1. 代码优化

#### 启用代码压缩
```javascript
// plasmo.config.js (如果需要自定义配置)
export default {
  build: {
    minify: true,
    sourcemap: false
  }
}
```

#### 移除开发代码
```typescript
// 在生产环境中移除console.log
if (process.env.NODE_ENV !== 'development') {
  console.log = () => {};
}
```

#### 优化图片资源
```bash
# 压缩图片资源
npm install imagemin imagemin-pngquant
```

### 2. 安全加固

#### 更强的加密算法
Ave Wallet已经集成了crypto-js库：

```typescript
import CryptoJS from 'crypto-js';

export class SecureStorage {
  static encrypt(data: string, password: string): string {
    return CryptoJS.AES.encrypt(data, password).toString();
  }
  
  static decrypt(encryptedData: string, password: string): string {
    const bytes = CryptoJS.AES.decrypt(encryptedData, password);
    return bytes.toString(CryptoJS.enc.Utf8);
  }
}
```

#### CSP策略加强
```json
{
  "content_security_policy": {
    "extension_pages": "script-src 'self'; object-src 'self'; worker-src 'self';"
  }
}
```

#### 权限最小化
确保只申请必要的权限：
```json
{
  "permissions": [
    "storage",
    "activeTab"
  ],
  "host_permissions": [
    "<all_urls>"
  ]
}
```

### 3. 性能优化

#### 代码分割
```typescript
// 懒加载组件
const WalletDashboard = React.lazy(() => import('./components/WalletDashboard'));
```

#### 图片优化
```bash
# 压缩图标文件
npm install imagemin imagemin-pngquant
```

#### 缓存策略
合理使用浏览器缓存和本地存储

---

## 📊 监控和分析

### 1. 错误追踪

#### 集成Sentry
```bash
npm install @sentry/browser
# 或使用 yarn
# yarn add @sentry/browser
```

```typescript
import * as Sentry from '@sentry/browser';

Sentry.init({
  dsn: 'YOUR_DSN_HERE',
  environment: process.env.NODE_ENV
});
```

#### 自定义错误处理
```typescript
window.addEventListener('error', (event) => {
  Sentry.captureException(event.error);
});
```

### 2. 使用分析

#### Google Analytics
```typescript
// 添加到manifest.json
{
  "permissions": [
    "https://www.google-analytics.com/"
  ]
}
```

#### Plausible Analytics (隐私友好)
```bash
npm install plausible-tracker
```

### 3. 用户反馈

#### 添加反馈按钮
```typescript
const feedbackUrl = 'https://github.com/your-repo/issues/new';
```

#### 集成反馈工具
```bash
npm install @sentry/feedback
```

---

## 🔄 更新和维护

### 1. 版本管理

#### 语义化版本
- `1.0.0` - 初始发布
- `1.0.1` - Bug修复
- `1.1.0` - 新功能
- `2.0.0` - 重大更改

#### 自动更新检查
```json
{
  "update_url": "https://clients2.google.com/service/update2/crx"
}
```

#### 使用npm脚本管理版本
```bash
npm version patch  # 补丁版本
npm version minor  # 次要版本
npm version major  # 主要版本
```

### 2. 回滚策略

#### 保留历史版本
```bash
# 标记发布版本
git tag v1.0.0
git push origin v1.0.0
```

#### 快速回滚
```bash
# 回滚到上一版本
git checkout v1.0.0
npm run build
# 重新上传到商店
```

#### 备份策略
定期备份重要数据和配置文件

---

## 🌍 多平台部署

### 1. Edge插件商店

使用Edge开发者工具转换：
```bash
npx @microsoft/edge-devtools-cli pack ./build/chrome-mv3-prod
```

### 2. Safari扩展

使用Xcode转换Chrome扩展：
1. 打开Xcode
2. File → New → Project → Safari Extension
3. 导入Chrome扩展代码

### 3. 其他Chromium浏览器
- Brave Browser
- Opera Browser
- Vivaldi Browser

---

## ⚙️ CI/CD自动化

### GitHub Actions配置

```yaml
# .github/workflows/deploy.yml
name: Deploy Extension

on:
  push:
    tags:
      - 'v*'

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      
      - name: Setup Node.js
        uses: actions/setup-node@v2
        with:
          node-version: '18'
          
      - name: Install dependencies
        run: npm ci
        
      - name: Build extension
        run: npm run build
        
      - name: Create release package
        run: |
          cd build/chrome-mv3-prod
          zip -r ../../ave-wallet-${{ github.ref_name }}.zip .
          
      - name: Upload to Chrome Web Store
        uses: Klemensas/chrome-extension-upload-action@v1.3
        with:
          refresh-token: ${{ secrets.CHROME_REFRESH_TOKEN }}
          app-id: ${{ secrets.CHROME_APP_ID }}
          file-path: ave-wallet-${{ github.ref_name }}.zip
```

### 自动化测试
```yaml
# 添加测试步骤
- name: Run tests
  run: npm test
```

---

## ⚖️ 法律和合规

### 1. 隐私政策

创建隐私政策页面，包含：
- 数据收集说明
- 数据使用方式
- 数据存储位置
- 用户权利
- 第三方服务说明

### 2. 开源许可

Ave Wallet使用MIT许可证：
- MIT License (推荐)
- Apache License 2.0
- GPL v3

### 3. 安全审计

定期进行安全审计：
- 代码审查
- 依赖检查
- 渗透测试
- 第三方安全评估

---

## 📞 支持和文档

### 1. 用户支持

- 创建FAQ页面
- 设置支持邮箱
- 社区论坛或Discord
- 在线帮助文档

### 2. 开发者文档

- API文档
- 集成指南
- 示例代码
- 贡献指南

### 3. 更新日志

维护详细的CHANGELOG.md：
```markdown
## [1.0.0] - 2024-01-15
### Added
- 初始版本发布
- 基础钱包功能
- DApp集成支持
- 主题切换功能
```

### 4. 社区建设
- 建立开发者社区
- 定期发布更新
- 收集用户反馈