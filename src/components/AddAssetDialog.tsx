import React, { useState } from 'react';
import { useAssetStore } from '../store/useAssetStore';

interface AddAssetDialogProps {
    isOpen: boolean;
    onClose: () => void;
}

const AddAssetDialog: React.FC<AddAssetDialogProps> = ({ isOpen, onClose }) => {
    const [symbol, setSymbol] = useState('');
    const [amount, setAmount] = useState('');
    const [locationTag, setLocationTag] = useState('');
    const [error, setError] = useState('');

    const addAsset = useAssetStore((state) => state.addAsset);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        // 验证
        if (!symbol.trim()) {
            setError('请输入币种符号');
            return;
        }

        const amountNum = parseFloat(amount);
        if (isNaN(amountNum) || amountNum <= 0) {
            setError('请输入有效的数量');
            return;
        }

        // 添加资产
        addAsset({
            symbol: symbol.toUpperCase(),
            amount: amountNum,
            locationTag: locationTag.trim() || '未分类',
        });

        // 重置表单并关闭
        setSymbol('');
        setAmount('');
        setLocationTag('');
        onClose();
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="glass-card cyber-glow max-w-md w-full p-5 md:p-6 space-y-5 md:space-y-6 max-h-[90vh] overflow-y-auto">
                <div className="flex items-center justify-between">
                    <h2 className="text-lg md:text-xl font-bold text-cyber-cyan">添加资产</h2>
                    <button
                        onClick={onClose}
                        className="text-gray-400 hover:text-white transition-colors p-1 touch-manipulation"
                        aria-label="关闭"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm text-gray-400 mb-2">
                            币种符号 <span className="text-cyber-red">*</span>
                        </label>
                        <input
                            type="text"
                            value={symbol}
                            onChange={(e) => setSymbol(e.target.value)}
                            placeholder="如: BTC, ETH"
                            className="w-full px-4 py-2.5 md:py-2 bg-white/5 border border-cyber-cyan/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-cyber-cyan transition-colors text-base"
                            autoComplete="off"
                        />
                    </div>

                    <div>
                        <label className="block text-sm text-gray-400 mb-2">
                            持有数量 <span className="text-cyber-red">*</span>
                        </label>
                        <input
                            type="number"
                            step="any"
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            placeholder="0.00"
                            className="w-full px-4 py-2.5 md:py-2 bg-white/5 border border-cyber-cyan/30 rounded-lg text-white font-mono placeholder-gray-500 focus:outline-none focus:border-cyber-cyan transition-colors text-base"
                            autoComplete="off"
                            inputMode="decimal"
                        />
                    </div>

                    <div>
                        <label className="block text-sm text-gray-400 mb-2">
                            存放位置 (可选)
                        </label>
                        <input
                            type="text"
                            value={locationTag}
                            onChange={(e) => setLocationTag(e.target.value)}
                            placeholder="如: Binance, 冷钱包"
                            className="w-full px-4 py-2.5 md:py-2 bg-white/5 border border-cyber-cyan/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-cyber-cyan transition-colors text-base"
                            autoComplete="off"
                        />
                    </div>

                    {error && (
                        <div className="text-cyber-red text-sm bg-cyber-red/10 border border-cyber-red/30 rounded-lg px-3 py-2">
                            {error}
                        </div>
                    )}

                    <div className="flex gap-3 pt-2">
                        <button
                            type="button"
                            onClick={onClose}
                            className="flex-1 px-4 py-2.5 md:py-2 bg-white/5 hover:bg-white/10 border border-gray-600 hover:border-gray-500 rounded-lg text-gray-300 font-medium transition-all touch-manipulation"
                        >
                            取消
                        </button>
                        <button
                            type="submit"
                            className="flex-1 px-4 py-2.5 md:py-2 bg-cyber-cyan/10 hover:bg-cyber-cyan/20 border border-cyber-cyan/30 hover:border-cyber-cyan/50 rounded-lg text-cyber-cyan font-medium transition-all cyber-glow touch-manipulation"
                        >
                            添加
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddAssetDialog;
