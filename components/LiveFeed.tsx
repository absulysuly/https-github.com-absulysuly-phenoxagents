
import React from 'react';
import { FeedItem } from '../types';

const iconMap = {
    sync: <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>,
    user: <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>,
    alert: <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.46 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" /></svg>,
};


export const LiveFeed: React.FC<{ items: FeedItem[] }> = ({ items }) => {
    return (
        <div className="glass-card rounded-lg p-4 h-[300px] flex flex-col">
            <h2 className="text-xl font-bold mb-4 text-white">تغذية حية</h2>
            <div className="space-y-3 overflow-y-auto flex-1">
                {items.map(item => (
                    <div key={item.id} className="flex items-start space-x-3 space-x-reverse">
                        <div className="flex-shrink-0 mt-1 text-gray-400">
                            {iconMap[item.icon]}
                        </div>
                        <div className="flex-1">
                             <p className="text-sm text-gray-300">{item.message}</p>
                             <p className="text-xs text-gray-500">{item.timestamp}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};
