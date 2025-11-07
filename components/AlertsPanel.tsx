
import React from 'react';
import { Alert, AlertLevel } from '../types';

const alertStyles: { [key in AlertLevel]: { icon: React.ReactNode; bg: string; text: string; shadow: string } } = {
    [AlertLevel.Critical]: {
        icon: <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" /></svg>,
        bg: 'bg-iraq-crimson/20',
        text: 'text-red-300',
        shadow: 'shadow-crimson-glow'
    },
    [AlertLevel.Warning]: {
        icon: <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.46 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" /><line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" /></svg>,
        bg: 'bg-baghdad-gold/20',
        text: 'text-yellow-300',
        shadow: 'shadow-gold-glow'
    },
    [AlertLevel.Info]: {
        icon: <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><line x1="12" y1="16" x2="12" y2="12" /><line x1="12" y1="8" x2="12.01" y2="8" /></svg>,
        bg: 'bg-blue-500/20',
        text: 'text-blue-300',
        shadow: ''
    },
};

export const AlertsPanel: React.FC<{ alerts: Alert[] }> = ({ alerts }) => {
    return (
        <div className="glass-card rounded-lg p-4 h-[300px] flex flex-col">
            <h2 className="text-xl font-bold mb-4 text-white">تنبيهات حية</h2>
            <div className="space-y-3 overflow-y-auto flex-1">
                {alerts.map(alert => {
                    const styles = alertStyles[alert.level];
                    return (
                        <div key={alert.id} className={`flex items-start space-x-3 space-x-reverse p-2 rounded-lg ${styles.bg} ${styles.shadow}`}>
                            <div className={`flex-shrink-0 mt-1 ${styles.text}`}>
                                {styles.icon}
                            </div>
                            <div>
                                <p className={`font-semibold ${styles.text}`}>{alert.level}</p>
                                <p className="text-sm text-gray-300">{alert.message}</p>
                                <p className="text-xs text-gray-500">{alert.timestamp}</p>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};
