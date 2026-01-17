import axios from 'axios';

const COINGECKO_API_BASE = 'https://api.coingecko.com/api/v3';

// 币种符号到 CoinGecko ID 的映射
const SYMBOL_TO_ID_MAP: Record<string, string> = {
    btc: 'bitcoin',
    eth: 'ethereum',
    usdt: 'tether',
    bnb: 'binancecoin',
    sol: 'solana',
    usdc: 'usd-coin',
    xrp: 'ripple',
    ada: 'cardano',
    doge: 'dogecoin',
    trx: 'tron',
    link: 'chainlink',
    matic: 'matic-network',
    dot: 'polkadot',
    avax: 'avalanche-2',
    uni: 'uniswap',
};

interface PriceResponse {
    [coinId: string]: {
        usd: number;
        usd_24h_change?: number;
    };
}

/**
 * 获取多个币种的价格
 * @param symbols 币种符号数组,如 ['BTC', 'ETH']
 * @returns 价格映射对象,key 为小写符号,value 为 USD 价格
 */
export async function fetchPrices(symbols: string[]): Promise<Record<string, number>> {
    if (symbols.length === 0) {
        return {};
    }

    // 转换符号为 CoinGecko ID
    const coinIds = symbols
        .map((symbol) => SYMBOL_TO_ID_MAP[symbol.toLowerCase()])
        .filter(Boolean);

    if (coinIds.length === 0) {
        console.warn('No valid coin IDs found for symbols:', symbols);
        return {};
    }

    try {
        const response = await axios.get<PriceResponse>(
            `${COINGECKO_API_BASE}/simple/price`,
            {
                params: {
                    ids: coinIds.join(','),
                    vs_currencies: 'usd',
                    include_24h_change: true,
                },
                timeout: 10000, // 10 秒超时
            }
        );

        // 将 CoinGecko ID 映射回符号
        const prices: Record<string, number> = {};
        Object.entries(response.data).forEach(([coinId, data]) => {
            const symbol = Object.entries(SYMBOL_TO_ID_MAP).find(
                ([, id]) => id === coinId
            )?.[0];
            if (symbol) {
                prices[symbol] = data.usd;
            }
        });

        return prices;
    } catch (error) {
        if (axios.isAxiosError(error)) {
            console.error('CoinGecko API error:', error.message);
            if (error.response?.status === 429) {
                throw new Error('API 请求过于频繁,请稍后再试');
            }
        }
        throw new Error('获取价格失败,请检查网络连接');
    }
}

/**
 * 添加自定义币种映射
 * @param symbol 币种符号
 * @param coinGeckoId CoinGecko ID
 */
export function addCoinMapping(symbol: string, coinGeckoId: string) {
    SYMBOL_TO_ID_MAP[symbol.toLowerCase()] = coinGeckoId;
}
