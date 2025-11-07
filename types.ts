export enum AgentStatus {
    Active = 'Active',
    Inactive = 'Inactive',
    Alert = 'Alert',
    Standby = 'Standby',
}

export enum AgentType {
    FieldMonitor = 'Field Monitor',
    PollingCenterManager = 'Polling Center Manager',
    DataEntryClerk = 'Data Entry Clerk',
    RegionalCoordinator = 'Regional Coordinator',
}

export interface Agent {
    id: string;
    name: string;
    avatar: string;
    governorate: string;
    type: AgentType;
    status: AgentStatus;
    lastReport: string; // e.g., "5m ago"
}

export enum AlertLevel {
    Critical = 'Critical',
    Warning = 'Warning',
    Info = 'Info',
}

export interface Alert {
    id: string;
    level: AlertLevel;
    message: string;
    timestamp: string; // e.g., "2m ago"
}

export interface FeedItem {
    id: string;
    icon: 'sync' | 'user' | 'alert';
    message: string;
    timestamp: string; // e.g., "Just now"
}

export interface GovernorateData {
    name: string;
    value: number; // e.g., number of agents or alerts
}
