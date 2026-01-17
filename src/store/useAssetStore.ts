import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Asset } from '../types/asset';

interface AssetStore {
    // 状态
    assets: Asset[];
    isLoading: boolean;
    lastUpdateTime: number;

    // 操作
    addAsset: (asset: Omit<Asset, 'id' | 'lastPrice'>) => void;
    removeAsset: (id: string) => void;
    updateAsset: (id: string, updates: Partial<Asset>) => void;
    updatePrices: (prices: Record<string, number>) => void;
    setLoading: (loading: boolean) => void;
    setLastUpdateTime: (time: number) => void;
}

export const useAssetStore = create<AssetStore>()(
    persist(
        (set) => ({
            // 初始状态
            assets: [],
            isLoading: false,
            lastUpdateTime: 0,

            // 添加资产
            addAsset: (asset) => set((state) => ({
                assets: [
                    ...state.assets,
                    {
                        ...asset,
                        id: crypto.randomUUID(),
                        lastPrice: 0, // 初始价格为 0,等待 API 更新
                    },
                ],
            })),

            // 删除资产
            removeAsset: (id) => set((state) => ({
                assets: state.assets.filter((asset) => asset.id !== id),
            })),

            // 更新资产
            updateAsset: (id, updates) => set((state) => ({
                assets: state.assets.map((asset) =>
                    asset.id === id ? { ...asset, ...updates } : asset
                ),
            })),

            // 批量更新价格
            updatePrices: (prices) => set((state) => ({
                assets: state.assets.map((asset) => ({
                    ...asset,
                    lastPrice: prices[asset.symbol.toLowerCase()] ?? asset.lastPrice,
                })),
            })),

            // 设置加载状态
            setLoading: (loading) => set({ isLoading: loading }),

            // 设置最后更新时间
            setLastUpdateTime: (time) => set({ lastUpdateTime: time }),
        }),
        {
            name: 'assetmate-storage', // LocalStorage key
            partialize: (state) => ({
                assets: state.assets,
                lastUpdateTime: state.lastUpdateTime,
            }), // 只持久化这些字段
        }
    )
);
