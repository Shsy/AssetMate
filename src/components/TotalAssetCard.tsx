import React from 'react';

interface TotalAssetCardProps {
    totalValue: number;
    changePercent: number;
}

const TotalAssetCard: React.FC<TotalAssetCardProps> = ({ totalValue, changePercent }) => {
    const isPositive = changePercent >= 0;

    return (
        <div className="glass-card cyber-glow-strong p-6 md:p-8 gradient-cyber">
            <div className="space-y-3 md:space-y-4">
                <h2 className="text-cyber-cyan text-xs md:text-sm font-medium tracking-wider uppercase">
                    总资产价值
                </h2>

                <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-4">
                    <span className="text-3xl sm:text-4xl md:text-5xl font-mono font-bold text-white break-all">
                        ${totalValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </span>

                    <div className={`flex items-center gap-1 text-base md:text-lg font-mono ${isPositive ? 'text-cyber-green' : 'text-cyber-red'
                        }`}>
                        <span>{isPositive ? '↑' : '↓'}</span>
                        <span>{Math.abs(changePercent).toFixed(2)}%</span>
                    </div>
                </div>

                <div className="h-px bg-gradient-to-r from-cyber-cyan/50 via-cyber-purple/50 to-transparent"></div>

                <p className="text-gray-400 text-xs md:text-sm">
                    数据每 5 分钟自动更新
                </p>
            </div>
        </div>
    );
};

export default TotalAssetCard;
