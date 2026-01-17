import React from 'react';
import Decimal from 'decimal.js';
import type { Asset } from '../types/asset';
import { useAssetStore } from '../store/useAssetStore';

interface AssetItemProps {
    asset: Asset;
}

const AssetItem: React.FC<AssetItemProps> = ({ asset }) => {
    const removeAsset = useAssetStore((state) => state.removeAsset);

    // 使用 decimal.js 精确计算总价值
    const totalValue = new Decimal(asset.amount).times(asset.lastPrice).toNumber();

    const handleDelete = () => {
        if (confirm(`确定要删除 ${asset.symbol} 吗?`)) {
            removeAsset(asset.id);
        }
    };

    return (
        <div className="glass-card p-4 md:p-5 hover:border-cyber-cyan/40 transition-all group">
            <div className="flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-gradient-to-br from-cyber-cyan to-cyber-purple flex items-center justify-center cyber-glow flex-shrink-0">
                            <span className="text-sm md:text-base font-bold">{asset.symbol.slice(0, 2)}</span>
                        </div>
                        <div className="min-w-0">
                            <h3 className="text-base md:text-lg font-bold text-white truncate">{asset.symbol}</h3>
                            <p className="text-xs text-gray-400 truncate">{asset.locationTag}</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3 md:gap-4">
                        <div>
                            <p className="text-xs text-gray-400 mb-1">持有数量</p>
                            <p className="text-sm font-mono text-white truncate">{asset.amount.toLocaleString()}</p>
                        </div>
                        <div>
                            <p className="text-xs text-gray-400 mb-1">当前价格</p>
                            <p className="text-sm font-mono text-cyber-cyan truncate">
                                {asset.lastPrice > 0 ? `$${asset.lastPrice.toLocaleString()}` : '加载中...'}
                            </p>
                        </div>
                    </div>

                    <div className="mt-3 pt-3 border-t border-white/10">
                        <p className="text-xs text-gray-400 mb-1">总价值</p>
                        <p className="text-lg md:text-xl font-mono font-bold text-white truncate">
                            ${totalValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </p>
                    </div>
                </div>

                <button
                    onClick={handleDelete}
                    className="md:opacity-0 md:group-hover:opacity-100 transition-opacity text-gray-500 hover:text-cyber-red p-2 flex-shrink-0 touch-manipulation"
                    title="删除资产"
                    aria-label="删除资产"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                </button>
            </div>
        </div>
    );
};

export default AssetItem;
