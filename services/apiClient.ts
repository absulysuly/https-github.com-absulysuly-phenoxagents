import { Agent, Alert, FeedItem, GovernorateData } from '../types';

const API_BASE_URL = 'https://hamlet-unified-complete-2027-production.up.railway.app';

export interface DashboardData {
    agents: Agent[];
    alerts: Alert[];
    feedItems: FeedItem[];
    governorateData: GovernorateData[];
    governorates: string[];
}

export const fetchDashboardData = async (): Promise<DashboardData> => {
    try {
        const response = await fetch(`${API_BASE_URL}/api/dashboard`);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Failed to fetch dashboard data:", error);
        // Fallback to empty data to prevent app crash
        return {
            agents: [],
            alerts: [],
            feedItems: [],
            governorateData: [],
            governorates: [],
        };
    }
};
