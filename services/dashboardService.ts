import { io, Socket } from 'socket.io-client';
import { fetchDashboardData, DashboardData } from './apiClient';
import { Agent, Alert, FeedItem, GovernorateData } from '../types';

const SOCKET_URL = 'https://hamlet-unified-complete-2027-production.up.railway.app';
let socket: Socket | null = null;

export const getDashboardData = async (): Promise<DashboardData> => {
    return fetchDashboardData();
};

export type UpdateCallback = (update: {
    agents?: Agent[];
    alerts?: Alert[];
    feedItems?: FeedItem[];
    governorateData?: GovernorateData[];
}) => void;

export const subscribeToUpdates = (callback: UpdateCallback) => {
    if (socket) {
        socket.disconnect();
    }

    socket = io(SOCKET_URL);

    socket.on('connect', () => {
        console.log('Connected to backend for live updates.');
    });

    socket.on('dashboardUpdate', (data) => {
        // The backend should emit a 'dashboardUpdate' event with the new data
        callback(data);
    });
    
    socket.on('disconnect', () => {
        console.log('Disconnected from backend.');
    });

    socket.on('connect_error', (err) => {
        console.error('Connection Error:', err);
    });

    // Return a function to unsubscribe/disconnect
    return () => {
        if (socket) {
            socket.disconnect();
            socket = null;
        }
    };
};
