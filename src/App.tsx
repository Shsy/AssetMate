import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useMemo } from 'react';
import Decimal from 'decimal.js';
import TotalAssetCard from './components/TotalAssetCard';
import AssetList from './components/AssetList';
import { useAssetStore } from './store/useAssetStore';
import { usePriceUpdater } from './hooks/usePriceUpdater';

// 创建 QueryClient
const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            refetchOnWindowFocus: false,
            retry: 1,
        },
    },
});

function AppContent() {
    const assets = useAssetStore((state) => state.assets);
    const isLoading = useAssetStore((state) => state.isLoading);
    const lastUpdateTime = useAssetStore((state) => state.lastUpdateTime);

    // 启动价格自动更新
    const { refresh } = usePriceUpdater();

    // 计算总资产价值
    const totalValue = useMemo(() => {
        return assets.reduce((sum, asset) => {
            const value = new Decimal(asset.amount).times(asset.lastPrice);
            return sum.plus(value);
        }, new Decimal(0)).toNumber();
    }, [assets]);

    // 计算加权平均涨跌幅 (简化版本,暂时返回 0)
    const changePercent = 0;

    // 格式化最后更新时间
    const formatUpdateTime = () => {
        if (!lastUpdateTime) return '';
        const now = Date.now();
        const diff = now - lastUpdateTime;
        const minutes = Math.floor(diff / 60000);
        if (minutes < 1) return '刚刚更新';
        if (minutes < 60) return `${minutes} 分钟前更新`;
        const hours = Math.floor(minutes / 60);
        return `${hours} 小时前更新`;
    };

    return (
        <div className="min-h-screen bg-cyber-bg">
            {/* Header */}
            <header className="border-b border-cyber-cyan/20 backdrop-blur-sm bg-black/20">
                <div className="max-w-6xl mx-auto px-4 py-6">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyber-cyan to-cyber-purple flex items-center justify-center cyber-glow">
                                <span className="text-xl font-bold">A</span>
                            </div>
                            <h1 className="text-2xl font-bold bg-gradient-to-r from-cyber-cyan to-cyber-purple bg-clip-text text-transparent">
                                AssetMate
                            </h1>
                        </div>

                        <div className="flex items-center gap-4">
                            {lastUpdateTime > 0 && (
                                <span className="text-xs text-gray-400">
                                    {formatUpdateTime()}
                                </span>
                            )}
                            <button
                                onClick={refresh}
                                disabled={isLoading}
                                className="px-4 py-2 bg-cyber-purple/10 hover:bg-cyber-purple/20 border border-cyber-purple/30 hover:border-cyber-purple/50 rounded-lg text-cyber-purple font-medium transition-all text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                                title="手动刷新价格"
                            >
                                {isLoading ? (
                                    <span className="flex items-center gap-2">
                                        <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                        </svg>
                                        更新中
                                    </span>
                                ) : (
                                    <span className="flex items-center gap-2">
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                                        </svg>
                                        刷新
                                    </span>
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="max-w-6xl mx-auto px-4 py-8 space-y-6">
                {/* 总资产展示区 */}
                <TotalAssetCard totalValue={totalValue} changePercent={changePercent} />

                {/* 资产列表区 */}
                <AssetList />
            </main>

            {/* Footer */}
            <footer className="max-w-6xl mx-auto px-4 py-6 text-center text-gray-500 text-sm">
                <p>所有数据仅保存在本地浏览器 · 隐私优先</p>
            </footer>
        </div>
    );
}

function App() {
    return (
        <QueryClientProvider client={queryClient}>
            <AppContent />
        </QueryClientProvider>
    );
}

export default App;
