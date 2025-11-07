import React, { useState, useMemo } from 'react';
import { AgentStatus } from './types';
import { useOperationsData } from './hooks/useOperationsData';
import { Header } from './components/Header';
import { Filters } from './components/Filters';
import { AgentStatusGrid } from './components/AgentStatusGrid';
import { IraqMap } from './components/IraqMap';
import { AlertsPanel } from './components/AlertsPanel';
import { LiveFeed } from './components/LiveFeed';
import { VoiceAssistant } from './components/VoiceAssistant';
import { StrategicAnalysis } from './components/StrategicAnalysis';
import { MediaAnalysis } from './components/MediaAnalysis';
import { GroundingSearch } from './components/GroundingSearch';
import { DataInsights } from './components/DataInsights';
import { DataQuality } from './components/DataQuality';

const App: React.FC = () => {
    const { agents, alerts, feedItems, governorateData, governorates, loading } = useOperationsData();
    const [filters, setFilters] = useState({ governorate: 'all', agentType: 'all', status: 'all' });

    const filteredAgents = useMemo(() => {
        return agents.filter(agent => {
            const governorateMatch = filters.governorate === 'all' || agent.governorate === filters.governorate;
            const typeMatch = filters.agentType === 'all' || agent.type === filters.agentType;
            const statusMatch = filters.status === 'all' || agent.status === filters.status;
            return governorateMatch && typeMatch && statusMatch;
        });
    }, [agents, filters]);

    const activeAgentCount = useMemo(() => agents.filter(a => a.status === AgentStatus.Active).length, [agents]);
    const criticalAlertCount = useMemo(() => alerts.filter(a => a.level === 'Critical').length, [alerts]);

    return (
        <div className="bg-gray-900 text-gray-200 min-h-screen font-sans" dir="rtl">
            <div className="container mx-auto p-4">
                <Header agentCount={activeAgentCount} alertCount={criticalAlertCount} />
                
                <main className="mt-6">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {/* Main Column */}
                        <div className="lg:col-span-2 space-y-6">
                            <Filters onFilterChange={setFilters} governorates={governorates} />
                            <AgentStatusGrid agents={filteredAgents} loading={loading} />
                        </div>

                        {/* Right Sidebar */}
                        <div className="space-y-6">
                            <IraqMap data={governorateData} governorates={governorates} />
                            <AlertsPanel alerts={alerts} />
                            <LiveFeed items={feedItems} />
                        </div>
                    </div>

                    <DataInsights />

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">
                        <VoiceAssistant />
                        <StrategicAnalysis />
                        <MediaAnalysis />
                        <GroundingSearch />
                    </div>

                    <DataQuality agents={agents} />

                </main>
            </div>
        </div>
    );
};

export default App;
