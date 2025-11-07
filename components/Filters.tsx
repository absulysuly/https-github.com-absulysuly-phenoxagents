
import React, { useState, useEffect } from 'react';
import { AgentStatus, AgentType } from '../types';

interface FiltersProps {
    onFilterChange: (filters: { governorate: string; agentType: string; status: string }) => void;
    governorates: string[];
}

export const Filters: React.FC<FiltersProps> = ({ onFilterChange, governorates }) => {
    const [governorate, setGovernorate] = useState('all');
    const [agentType, setAgentType] = useState('all');
    const [status, setStatus] = useState('all');

    useEffect(() => {
        onFilterChange({ governorate, agentType, status });
    }, [governorate, agentType, status, onFilterChange]);
    
    const selectClasses = "w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-baghdad-gold";

    return (
        <div className="glass-card rounded-lg p-3">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                    <label htmlFor="governorate-filter" className="block text-sm font-medium text-gray-400 mb-1">المحافظة</label>
                    <select id="governorate-filter" value={governorate} onChange={(e) => setGovernorate(e.target.value)} className={selectClasses}>
                        <option value="all">الكل</option>
                        {governorates.map(g => <option key={g} value={g}>{g}</option>)}
                    </select>
                </div>
                <div>
                    <label htmlFor="agent-type-filter" className="block text-sm font-medium text-gray-400 mb-1">نوع الوكيل</label>
                    <select id="agent-type-filter" value={agentType} onChange={(e) => setAgentType(e.target.value)} className={selectClasses}>
                        <option value="all">الكل</option>
                        {Object.values(AgentType).map(t => <option key={t} value={t}>{t}</option>)}
                    </select>
                </div>
                <div>
                    <label htmlFor="status-filter" className="block text-sm font-medium text-gray-400 mb-1">الحالة</label>
                    <select id="status-filter" value={status} onChange={(e) => setStatus(e.target.value)} className={selectClasses}>
                        <option value="all">الكل</option>
                        {Object.values(AgentStatus).map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                </div>
            </div>
        </div>
    );
};
