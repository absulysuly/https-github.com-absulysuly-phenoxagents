import React from 'react';

export const Header: React.FC<{ agentCount: number; alertCount: number }> = ({ agentCount, alertCount }) => {
    return (
        <header className="flex justify-between items-center p-4">
            <div>
                <h1 className="text-3xl font-bold text-white">لوحة عمليات الانتخابات</h1>
                <p className="text-gray-400">مراقبة حية للعمليات الميدانية</p>
            </div>
            <div className="flex space-x-6 space-x-reverse">
                <div className="text-center">
                    <p className="text-2xl font-bold text-euphrates-green">{agentCount}</p>
                    <p className="text-sm text-gray-400">وكيل نشط</p>
                </div>
                <div className="text-center">
                    <p className="text-2xl font-bold text-iraq-crimson">{alertCount}</p>
                    <p className="text-sm text-gray-400">تنبيه حرج</p>
                </div>
            </div>
        </header>
    );
};
