# AssetMate 🚀

> 赛博科技风格的虚拟货币资产追踪 PWA

![AssetMate](public/pwa-192x192.png)

## ✨ 特性

- 🎨 **赛博科技风格** - 深色主题 + 玻璃拟态效果 + 发光边框
- 💾 **本地存储** - 所有数据保存在浏览器,完全隐私
- 🔄 **自动更新** - 每 5 分钟自动获取最新价格
- 📱 **PWA 支持** - 可添加到主屏幕,离线访问
- 📐 **响应式设计** - 完美适配移动端、平板和桌面
- 🎯 **精确计算** - 使用 decimal.js 高精度计算

## 🛠️ 技术栈

- **React 18** + **TypeScript** + **Vite**
- **Tailwind CSS** - 原子化 CSS
- **Zustand** - 状态管理 + LocalStorage 持久化
- **React Query** - 服务端状态管理
- **CoinGecko API** - 实时价格数据
- **decimal.js** - 高精度数值计算
- **vite-plugin-pwa** - PWA 支持

## 🚀 快速开始

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

访问 http://localhost:5173

### 构建生产版本

```bash
npm run build
```

### 预览生产版本

```bash
npm run preview
```

## 📖 使用指南

### 1. 添加资产

1. 点击"添加资产"按钮
2. 输入币种符号 (如 BTC, ETH)
3. 输入持有数量
4. (可选) 输入存放位置
5. 点击"添加"

### 2. 查看总资产

- 顶部卡片显示总价值 (USD)
- 自动计算所有资产总和

### 3. 管理资产

- 悬停卡片显示删除按钮
- 点击删除 → 确认 → 移除

### 4. 刷新价格

- **自动**: 每 5 分钟
- **手动**: 点击右上角"刷新"按钮

## 💰 支持的币种

支持 15+ 主流币种:

- BTC (Bitcoin)
- ETH (Ethereum)
- USDT (Tether)
- BNB (Binance Coin)
- SOL (Solana)
- USDC (USD Coin)
- XRP (Ripple)
- ADA (Cardano)
- DOGE (Dogecoin)
- TRX (Tron)
- LINK (Chainlink)
- MATIC (Polygon)
- DOT (Polkadot)
- AVAX (Avalanche)
- UNI (Uniswap)

## 🎨 设计系统

### 色彩

- **背景**: `#050A14` (深空蓝黑)
- **主色**: `#00F0FF` (赛博青) + `#8A2BE2` (霓虹紫)
- **盈利**: `#00FF41` (荧光绿)
- **亏损**: `#FF0844` (警示红)

### 字体

- **标题**: Inter
- **数字**: JetBrains Mono (等宽)

## 📁 项目结构

```
src/
├── components/          # React 组件
│   ├── TotalAssetCard.tsx
│   ├── AssetList.tsx
│   ├── AssetItem.tsx
│   └── AddAssetDialog.tsx
├── store/              # Zustand 状态管理
│   └── useAssetStore.ts
├── services/           # API 服务
│   └── coinGeckoApi.ts
├── hooks/              # 自定义 Hooks
│   └── usePriceUpdater.ts
├── types/              # TypeScript 类型
│   └── asset.ts
├── App.tsx             # 主应用
├── main.tsx            # 入口文件
└── index.css           # 全局样式
```

## 🔒 隐私

- ✅ 所有数据仅保存在浏览器本地
- ✅ 无后端服务器
- ✅ 无数据上传
- ✅ 完全离线可用

## 📄 License

MIT

## 🙏 致谢

- [CoinGecko](https://www.coingecko.com/) - 提供免费的加密货币价格 API
- [Vite](https://vitejs.dev/) - 快速的前端构建工具
- [Tailwind CSS](https://tailwindcss.com/) - 实用优先的 CSS 框架
