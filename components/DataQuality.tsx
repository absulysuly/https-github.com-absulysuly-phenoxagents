
import React, { useState } from 'react';
import { Agent } from '../types';
import { checkDataQuality } from '../services/geminiService';

const LoadingSpinner = () => (
    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
);

const QualityMetricCard: React.FC<{title: string, value: string, description: string, icon: React.ReactNode}> = ({title, value, description, icon}) => (
    <div className="glass-card p-4 rounded-lg">
        <div className="flex items-center space-x-4 space-x-reverse">
            <div className="p-3 rounded-full bg-euphrates-green/30 text-green-300">
                {icon}
            </div>
            <div>
                <p className="text-2xl font-bold text-white">{value}</p>
                <p className="text-gray-300 font-semibold">{title}</p>
            </div>
        </div>
        <p className="text-sm text-gray-400 mt-2">{description}</p>
    </div>
);


export const DataQuality: React.FC<{ agents: Agent[] }> = ({ agents }) => {
    const [isLoading, setIsLoading] = useState(false);
    const [result, setResult] = useState('');
    const [error, setError] = useState('');

    const handleRunCheck = async () => {
        setIsLoading(true);
        setResult('');
        setError('');
        try {
            // Take a random sample of 10 agents to not overload the prompt
            const agentSample = [...agents].sort(() => 0.5 - Math.random()).slice(0, 10);
            const reportData = JSON.stringify(agentSample.map(a => ({ id: a.id, status: a.status, lastReport: a.lastReport, governorate: a.governorate })), null, 2);
            
            const response = await checkDataQuality(reportData);
            setResult(response);
        } catch (err) {
            setError('فشل في تشغيل فحص جودة الذكاء الاصطناعي.');
            console.error(err);
        }
        setIsLoading(false);
    };

    return (
        <div className="mt-6 space-y-6 pb-8">
            <h2 className="text-2xl font-bold text-white">لوحة قيادة جودة البيانات</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                 <QualityMetricCard 
                    title="اتساق التقارير" 
                    value="98.5%" 
                    description="بناءً على عمليات تسجيل الوصول المنتظمة للوكلاء."
                    icon={<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/><path d="m9 12 2 2 4-4"/></svg>}
                 />
                 <QualityMetricCard 
                    title="اكتمال البيانات" 
                    value="99.2%" 
                    description="النسبة المئوية للحقول المطلوبة المعبأة في جميع التقارير."
                    icon={<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><path d="m9 15 2 2 4-4"/></svg>}
                 />
                 <QualityMetricCard 
                    title="الحالات الشاذة المكتشفة" 
                    value="3" 
                    description="مشكلات محتملة تم تحديدها للمراجعة في آخر 24 ساعة."
                    icon={<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.46 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" /><line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" /></svg>}
                />
            </div>

            <div className="glass-card p-4 rounded-lg">
                 <h3 className="font-bold text-lg text-white mb-2">مراجعة مدعومة بالذكاء الاصطناعي</h3>
                 <p className="text-sm text-gray-400 mb-4">قم بتشغيل تحليل الذكاء الاصطناعي على عينة من أحدث تقارير الوكلاء لتحديد التناقضات المحتملة. هذا يساعد على ضمان دقة البيانات واتخاذ قرارات مستنيرة.</p>
                 <button 
                    onClick={handleRunCheck} 
                    disabled={isLoading} 
                    className="w-full sm:w-auto bg-euphrates-green text-white font-bold py-2 px-6 rounded-md hover:bg-green-800 transition-colors disabled:bg-gray-600 disabled:cursor-not-allowed flex items-center justify-center"
                >
                    {isLoading ? <LoadingSpinner /> : 'بدء فحص جودة البيانات'}
                 </button>
                 {error && <p className="text-sm text-red-400 mt-4">{error}</p>}
                 {result && (
                    <div className="mt-4 p-3 bg-gray-900/50 rounded-md">
                        <h4 className="font-semibold text-euphrates-green mb-2">نتائج فحص الذكاء الاصطناعي:</h4>
                        <div className="text-sm text-gray-300 whitespace-pre-wrap leading-relaxed" dangerouslySetInnerHTML={{ __html: result.replace(/\*/g, '•') }}></div>
                    </div>
                )}
            </div>
        </div>
    );
};
