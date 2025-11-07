
import React, { useState, useRef } from 'react';
import { analyzeImage, analyzeVideo } from '../services/geminiService';

const LoadingSpinner = () => (
    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
);
const UploadIcon = () => (
     <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="17 8 12 3 7 8" /><line x1="12" y1="3" x2="12" y2="15" /></svg>
);


export const MediaAnalysis: React.FC = () => {
    const [file, setFile] = useState<File | null>(null);
    const [prompt, setPrompt] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [result, setResult] = useState('');
    const [error, setError] = useState('');
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFile = e.target.files?.[0];
        if (selectedFile) {
            setFile(selectedFile);
            setError('');
            setResult('');
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!file || !prompt.trim() || isLoading) {
            setError('Please upload a file and provide a prompt.');
            return;
        }

        setIsLoading(true);
        setResult('');
        setError('');

        let response = '';
        try {
            if (file.type.startsWith('image/')) {
                response = await analyzeImage(prompt, file);
            } else if (file.type.startsWith('video/')) {
                response = await analyzeVideo(prompt, file);
            } else {
                setError('Unsupported file type. Please use an image or video.');
                setIsLoading(false);
                return;
            }
            setResult(response);
        } catch (err) {
            setError('An error occurred during analysis.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="glass-card p-4 rounded-lg">
            <h3 className="font-bold text-lg text-white mb-2">تحليل الوسائط (Flash/Pro)</h3>
            <form onSubmit={handleSubmit} className="space-y-3">
                <div 
                    className="border-2 border-dashed border-gray-600 rounded-lg p-6 text-center cursor-pointer hover:border-baghdad-gold"
                    onClick={() => fileInputRef.current?.click()}
                >
                    <input type="file" accept="image/*,video/*" ref={fileInputRef} onChange={handleFileChange} className="hidden" />
                    <div className="flex flex-col items-center text-gray-400">
                        <UploadIcon />
                        <p className="mt-2 text-sm">{file ? `الملف المحدد: ${file.name}` : 'انقر لتحميل صورة أو فيديو'}</p>
                    </div>
                </div>
                <input
                    type="text"
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="اكتب طلبك... (مثال: 'هل هناك أي شيء غير عادي في هذه الصورة؟')"
                    className="w-full bg-gray-700/50 border border-gray-600 rounded-md p-2 text-sm text-gray-200 focus:outline-none focus:ring-2 focus:ring-baghdad-gold"
                    disabled={isLoading}
                />
                <button
                    type="submit"
                    disabled={isLoading || !file || !prompt.trim()}
                    className="w-full bg-euphrates-green text-white font-bold py-2 px-4 rounded-md hover:bg-green-800 transition-colors disabled:bg-gray-600 disabled:cursor-not-allowed flex items-center justify-center"
                >
                    {isLoading ? <LoadingSpinner /> : 'تحليل الوسائط'}
                </button>
            </form>
            {error && <p className="text-sm text-red-400 mt-2">{error}</p>}
            {result && (
                <div className="mt-4 p-3 bg-gray-900/50 rounded-md">
                    <h4 className="font-semibold text-euphrates-green mb-2">نتيجة التحليل:</h4>
                    <p className="text-sm text-gray-300 whitespace-pre-wrap">{result}</p>
                </div>
            )}
        </div>
    );
};
