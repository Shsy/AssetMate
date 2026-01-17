export interface Asset {
    id: string;
    symbol: string;        // 币种符号,如 BTC, ETH
    amount: number;        // 持有数量
    locationTag: string;   // 存放位置标签
    lastPrice: number;     // 最新价格(USD)
}
