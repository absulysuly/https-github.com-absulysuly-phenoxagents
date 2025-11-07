import React from 'react';
import { GovernorateData } from '../types';

export const IraqMap: React.FC<{ data: GovernorateData[], governorates: string[] }> = ({ data, governorates }) => {
    const getColor = (value: number) => {
        if (value >= 3) return 'bg-iraq-crimson/80';
        if (value > 0) return 'bg-baghdad-gold/80';
        return 'bg-gray-700/50';
    };

    // Fix: Explicitly type the Map to ensure correct type inference for `dataMap.get()`.
    const dataMap = new Map<string, number>(data.map(item => [item.name, item.value]));

    return (
        <div className="glass-card rounded-lg p-4 h-full flex flex-col">
            <h2 className="text-xl font-bold mb-4 text-white">خريطة التنبيهات</h2>
            <div className="flex-1 grid grid-cols-3 grid-rows-6 gap-1">
                 {governorates.map(name => {
                    const value = dataMap.get(name) || 0;
                    return (
                        <div key={name} title={`${name}: ${value} alerts`} className={`rounded-sm flex items-center justify-center ${getColor(value)} transition-colors duration-300`}>
                            <span className="text-xs text-white truncate px-1">{name}</span>
                        </div>
                    );
                 })}
            </div>
        </div>
    );
};