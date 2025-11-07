import React from 'react';

const InsightCard: React.FC<{ title: string; value: string; trend: 'up' | 'down' | 'stable' }> = ({ title, value, trend }) => {
    const trendIcon = {
        up: <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-green-400"><line x1="12" y1="19" x2="12" y2="5"></line><polyline points="5 12 12 5 19 12"></polyline></svg>,
        down: <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-red-400"><line x1="12" y1="5" x2="12" y2="19"></line><polyline points="19 12 12 19 5 12"></polyline></svg>,
        stable: <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-400"><line x1="5" y1="12" x2="19" y2="12"></line></svg>,
    };

    return (
        <div className="glass-card p-4 rounded-lg">
            <p className="text-sm text-gray-400">{title}</p>
            <div className="flex items-center justify-between mt-1">
                <p className="text-2xl font-bold text-white">{value}</p>
                {trendIcon[trend]}
            </div>
        </div>
    );
};

export const DataInsights: React.FC = () => {
    return (
        <div className="mt-6">
            <h2 className="text-2xl font-bold text-white mb-4">رؤى البيانات</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <InsightCard title="متوسط وقت التقرير" value="3.5 د" trend="down" />
                <InsightCard title="نسبة التنبيهات" value="8%" trend="up" />
                <InsightCard title="الوكلاء النشطون" value="92%" trend="stable" />
                <InsightCard title="المحافظة الأكثر نشاطًا" value="بغداد" trend="stable" />
            </div>
        </div>
    );
};
