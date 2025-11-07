
import React from 'react';
import { Agent, AgentStatus } from '../types';

const statusColors: { [key in AgentStatus]: string } = {
    [AgentStatus.Active]: 'bg-euphrates-green text-green-100',
    [AgentStatus.Inactive]: 'bg-gray-600 text-gray-200',
    [AgentStatus.Alert]: 'bg-iraq-crimson text-red-100',
    [AgentStatus.Standby]: 'bg-baghdad-gold text-yellow-900',
};

const AgentCard: React.FC<{ agent: Agent }> = ({ agent }) => (
    <div className="glass-card rounded-lg p-3 flex items-center space-x-3 space-x-reverse hover:bg-gray-700/50 transition-colors duration-200">
        <img src={agent.avatar} alt={agent.name} className="w-12 h-12 rounded-full border-2 border-gray-600" />
        <div className="flex-1">
            <p className="font-bold text-white">{agent.name}</p>
            <p className="text-sm text-gray-400">{agent.governorate} - {agent.type}</p>
        </div>
        <div className="text-end">
            <span className={`px-2 py-1 text-xs font-semibold rounded-full ${statusColors[agent.status]}`}>{agent.status}</span>
            <p className="text-xs text-gray-500 mt-1">{agent.lastReport}</p>
        </div>
    </div>
);

const LoadingSkeleton = () => (
    <div className="glass-card rounded-lg p-3 flex items-center space-x-3 space-x-reverse animate-pulse">
        <div className="w-12 h-12 rounded-full bg-gray-700"></div>
        <div className="flex-1 space-y-2">
            <div className="h-4 bg-gray-700 rounded w-3/4"></div>
            <div className="h-3 bg-gray-700 rounded w-1/2"></div>
        </div>
    </div>
);


export const AgentStatusGrid: React.FC<{ agents: Agent[], loading: boolean }> = ({ agents, loading }) => {
    return (
        <div className="glass-card rounded-lg p-4">
            <h2 className="text-xl font-bold mb-4 text-white">حالة الوكلاء الميدانيين</h2>
            {loading ? (
                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                    {Array.from({ length: 9 }).map((_, i) => <LoadingSkeleton key={i} />)}
                 </div>
            ) : agents.length === 0 ? (
                <div className="text-center py-10 text-gray-500">
                    <p>لا يوجد وكلاء يطابقون معايير البحث.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3 max-h-[600px] overflow-y-auto">
                    {agents.map(agent => (
                        <AgentCard key={agent.id} agent={agent} />
                    ))}
                </div>
            )}
        </div>
    );
};
