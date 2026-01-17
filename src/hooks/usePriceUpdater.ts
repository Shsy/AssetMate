import { useEffect, useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useAssetStore } from '../store/useAssetStore';
import { fetchPrices } from '../services/coinGeckoApi';

const UPDATE_INTERVAL = 5 * 60 * 1000; // 5 分钟

/**
 * 价格自动更新 Hook
 * 每 5 分钟自动更新一次价格,支持手动刷新
 * 页面刷新时会检查上次更新时间,如果未到 5 分钟则不请求
 */
export function usePriceUpdater() {
    const { assets, updatePrices, setLoading, setLastUpdateTime, lastUpdateTime } = useAssetStore();

    // 提取所有币种符号
    const symbols = assets.map((asset) => asset.symbol);

    // 检查是否需要更新(距离上次更新是否超过 5 分钟)
    const shouldUpdate = useMemo(() => {
        if (!lastUpdateTime) return true; // 从未更新过,需要更新
        const timeSinceLastUpdate = Date.now() - lastUpdateTime;
        return timeSinceLastUpdate >= UPDATE_INTERVAL;
    }, [lastUpdateTime]);

    // 使用 React Query 管理价格请求
    const { data, isLoading, error, refetch } = useQuery({
        queryKey: ['prices', symbols],
        queryFn: () => fetchPrices(symbols),
        enabled: symbols.length > 0 && shouldUpdate, // 只有当有资产且需要更新时才启用
        staleTime: UPDATE_INTERVAL, // 5 分钟内数据被视为新鲜,不会重新请求
        refetchInterval: UPDATE_INTERVAL, // 自动重新获取
        refetchOnWindowFocus: false, // 禁用窗口聚焦时刷新,避免频繁请求
        retry: 3, // 失败重试 3 次
        retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000), // 指数退避
    });

    // 更新价格到 store
    useEffect(() => {
        if (data) {
            updatePrices(data);
            setLastUpdateTime(Date.now());
        }
    }, [data, updatePrices, setLastUpdateTime]);

    // 同步加载状态
    useEffect(() => {
        setLoading(isLoading);
    }, [isLoading, setLoading]);

    // 手动刷新(忽略时间限制)
    const refresh = async () => {
        await refetch();
    };

    return {
        isLoading,
        error,
        refresh,
    };
}
