import React, { useState } from 'react';
import { useAssetStore } from '../store/useAssetStore';
import AssetItem from './AssetItem';
import AddAssetDialog from './AddAssetDialog';

const AssetList: React.FC = () => {
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const assets = useAssetStore((state) => state.assets);

    return (
        <>
            <div className="glass-card p-8">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-cyber-cyan text-lg font-medium tracking-wider uppercase">
                        资产列表
                    </h2>
                    <button
                        onClick={() => setIsDialogOpen(true)}
                        className="px-4 py-2 bg-cyber-cyan/10 hover:bg-cyber-cyan/20 border border-cyber-cyan/30 hover:border-cyber-cyan/50 rounded-lg text-cyber-cyan font-medium transition-all cyber-glow text-sm"
                    >
                        + 添加资产
                    </button>
                </div>

                {assets.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-16 space-y-4">
                        <div className="w-16 h-16 rounded-full border-2 border-cyber-cyan/30 flex items-center justify-center">
                            <svg
                                className="w-8 h-8 text-cyber-cyan/50"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                                />
                            </svg>
                        </div>

                        <p className="text-gray-400 text-sm">
                            暂无资产数据
                        </p>

                        <button
                            onClick={() => setIsDialogOpen(true)}
                            className="px-6 py-2 bg-cyber-cyan/10 hover:bg-cyber-cyan/20 border border-cyber-cyan/30 hover:border-cyber-cyan/50 rounded-lg text-cyber-cyan font-medium transition-all duration-200 cyber-glow"
                        >
                            添加资产
                        </button>
                    </div>
                ) : (
                    <div className="grid gap-4">
                        {assets.map((asset) => (
                            <AssetItem key={asset.id} asset={asset} />
                        ))}
                    </div>
                )}
            </div>

            <AddAssetDialog isOpen={isDialogOpen} onClose={() => setIsDialogOpen(false)} />
        </>
    );
};

export default AssetList;
