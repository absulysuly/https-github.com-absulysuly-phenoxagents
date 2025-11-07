
import React, { useState } from 'react';
import { performStrategicAnalysis } from '../services/geminiService';

const LoadingSpinner = () => (
    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
);

export const StrategicAnalysis: React.FC = () => {
    const [query, setQuery] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [result, setResult] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!query.trim() || isLoading) return;

        setIsLoading(true);
        setResult('');
        const response = await performStrategicAnalysis(query);
        setResult(response);
        setIsLoading(false);
    };

    return (
        <div className="glass-card p-4 rounded-lg">
            <h3 className="font-bold text-lg text-white mb-2">التحليل الاستراتيجي (Pro)</h3>
            <form onSubmit={handleSubmit}>
                <textarea
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="اطرح سؤالاً معقداً... مثل: 'لخص جميع التنبيهات الحرجة من بغداد المتعلقة بـ 'مشاكل الاقتراع' في الساعة الماضية واقترح مسار عمل.'"
                    className="w-full bg-gray-700/50 border border-gray-600 rounded-md p-2 text-sm text-gray-200 focus:outline-none focus:ring-2 focus:ring-baghdad-gold"
                    rows={4}
                    disabled={isLoading}
                />
                <button
                    type="submit"
                    disabled={isLoading || !query.trim()}
                    className="w-full mt-2 bg-baghdad-gold text-gray-900 font-bold py-2 px-4 rounded-md hover:bg-yellow-400 transition-colors disabled:bg-gray-600 disabled:cursor-not-allowed flex items-center justify-center"
                >
                    {isLoading ? <LoadingSpinner /> : 'تحليل'}
                </button>
            </form>
            {result && (
                <div className="mt-4 p-3 bg-gray-900/50 rounded-md">
                    <h4 className="font-semibold text-baghdad-gold mb-2">النتيجة:</h4>
                    <p className="text-sm text-gray-300 whitespace-pre-wrap">{result}</p>
                </div>
            )}
        </div>
    );
};
