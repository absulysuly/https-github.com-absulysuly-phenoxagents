import { useState, useEffect } from 'react';
import { getDashboardData, subscribeToUpdates } from '../services/dashboardService';
import { Agent, Alert, FeedItem, GovernorateData } from '../types';

export const useOperationsData = () => {
    const [agents, setAgents] = useState<Agent[]>([]);
    const [alerts, setAlerts] = useState<Alert[]>([]);
    const [feedItems, setFeedItems] = useState<FeedItem[]>([]);
    const [governorateData, setGovernorateData] = useState<GovernorateData[]>([]);
    const [governorates, setGovernorates] = useState<string[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            const data = await getDashboardData();
            setAgents(data.agents);
            setAlerts(data.alerts);
            setFeedItems(data.feedItems);
            setGovernorateData(data.governorateData);
            setGovernorates(data.governorates);
            setLoading(false);
        };
        fetchData();

        const unsubscribe = subscribeToUpdates((update) => {
            if (update.agents) setAgents(update.agents);
            if (update.alerts) setAlerts(update.alerts);
            if (update.feedItems) setFeedItems(update.feedItems);
            if (update.governorateData) setGovernorateData(update.governorateData);
        });

        return () => unsubscribe();
    }, []);

    return { agents, alerts, feedItems, governorateData, governorates, loading };
};
