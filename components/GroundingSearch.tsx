
import React, { useState } from 'react';
import { performGroundedSearch } from '../services/geminiService';

const LoadingSpinner = () => (
    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
);

export const GroundingSearch: React.FC = () => {
    const [query, setQuery] = useState('');
    const [useMaps, setUseMaps] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [result, setResult] = useState<{text: string; sources: any[]}|null>(null);
    const [error, setError] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!query.trim() || isLoading) return;

        setIsLoading(true);
        setResult(null);
        setError('');
        
        let location: {latitude: number, longitude: number} | null = null;
        if(useMaps) {
             try {
                const position = await new Promise<GeolocationPosition>((resolve, reject) => {
                    navigator.geolocation.getCurrentPosition(resolve, reject);
                });
                location = {
                    latitude: position.coords.latitude,
                    longitude: position.coords.longitude
                };
            } catch (geoError) {
                console.warn("Could not get geolocation, proceeding without it.", geoError);
            }
        }

        const response = await performGroundedSearch(query, useMaps, location);
        if (response.text.includes("failed")) {
            setError(response.text);
        } else {
            setResult(response);
        }
        setIsLoading(false);
    };

    return (
        <div className="glass-card p-4 rounded-lg">
            <h3 className="font-bold text-lg text-white mb-2">بحث مدعوم (Search/Maps)</h3>
            <form onSubmit={handleSubmit} className="space-y-3">
                 <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="اسأل عن آخر الأخبار أو الأماكن..."
                    className="w-full bg-gray-700/50 border border-gray-600 rounded-md p-2 text-sm text-gray-200 focus:outline-none focus:ring-2 focus:ring-baghdad-gold"
                    disabled={isLoading}
                />
                <div className="flex items-center">
                    <input
                        type="checkbox"
                        id="useMaps"
                        checked={useMaps}
                        onChange={(e) => setUseMaps(e.target.checked)}
                        className="w-4 h-4 text-baghdad-gold bg-gray-700 border-gray-600 rounded focus:ring-baghdad-gold"
                        disabled={isLoading}
                    />
                    <label htmlFor="useMaps" className="ms-2 text-sm font-medium text-gray-300">استخدام خرائط جوجل</label>
                </div>
                <button
                    type="submit"
                    disabled={isLoading || !query.trim()}
                    className="w-full bg-blue-600 text-white font-bold py-2 px-4 rounded-md hover:bg-blue-500 transition-colors disabled:bg-gray-600 disabled:cursor-not-allowed flex items-center justify-center"
                >
                    {isLoading ? <LoadingSpinner /> : 'بحث'}
                </button>
            </form>
            {error && <p className="text-sm text-red-400 mt-2">{error}</p>}
            {result && (
                <div className="mt-4 p-3 bg-gray-900/50 rounded-md">
                    <h4 className="font-semibold text-blue-300 mb-2">نتيجة البحث:</h4>
                    <p className="text-sm text-gray-300 whitespace-pre-wrap">{result.text}</p>
                    {result.sources.length > 0 && (
                        <div className="mt-3 pt-2 border-t border-gray-700">
                             <h5 className="text-xs font-semibold text-gray-400 mb-1">المصادر:</h5>
                             <ul className="list-disc list-inside space-y-1">
                                {result.sources.map((source, index) => {
                                    const linkData = source.web || source.maps;
                                    return linkData?.uri ? (
                                        <li key={index} className="text-xs">
                                            <a href={linkData.uri} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline">
                                                {linkData.title || linkData.uri}
                                            </a>
                                        </li>
                                    ) : null;
                                })}
                             </ul>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};
