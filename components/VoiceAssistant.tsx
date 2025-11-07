import React, { useState, useRef, useEffect } from 'react';
import { connectLive } from '../services/geminiService';
import type { LiveSession, Blob, LiveServerMessage } from '@google/genai';

// Audio decoding and encoding functions
const decode = (base64: string) => {
    const binaryString = atob(base64);
    const len = binaryString.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) {
        bytes[i] = binaryString.charCodeAt(i);
    }
    return bytes;
};
const encode = (bytes: Uint8Array) => {
    let binary = '';
    const len = bytes.byteLength;
    for (let i = 0; i < len; i++) {
        binary += String.fromCharCode(bytes[i]);
    }
    return btoa(binary);
};
// Fix: Corrected typo from `Uint8A rray` to `Uint8Array`. This single change fixes both errors in this file.
const decodeAudioData = async (data: Uint8Array, ctx: AudioContext, sampleRate: number, numChannels: number): Promise<AudioBuffer> => {
    const dataInt16 = new Int16Array(data.buffer);
    const frameCount = dataInt16.length / numChannels;
    const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);
    for (let channel = 0; channel < numChannels; channel++) {
        const channelData = buffer.getChannelData(channel);
        for (let i = 0; i < frameCount; i++) {
            channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
        }
    }
    return buffer;
};


const MicIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"></path><path d="M19 10v2a7 7 0 0 1-14 0v-2"></path><line x1="12" y1="19" x2="12" y2="23"></line></svg>;
const StopIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"></rect></svg>;

export const VoiceAssistant: React.FC = () => {
    const [isActive, setIsActive] = useState(false);
    const [transcription, setTranscription] = useState<{user: string, model: string} | null>(null);
    
    const sessionPromiseRef = useRef<Promise<LiveSession> | null>(null);
    const streamRef = useRef<MediaStream | null>(null);
    const inputAudioContextRef = useRef<AudioContext | null>(null);
    const scriptProcessorRef = useRef<ScriptProcessorNode | null>(null);
    const outputAudioContextRef = useRef<AudioContext | null>(null);
    let nextStartTime = 0;

    const startSession = async () => {
        if (isActive) return;
        setIsActive(true);
        setTranscription({user: '...', model: ''});

        try {
            outputAudioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
            
            sessionPromiseRef.current = connectLive({
                onopen: async () => {
                    console.log('Live session opened.');
                    streamRef.current = await navigator.mediaDevices.getUserMedia({ audio: true });
                    inputAudioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
                    
                    const source = inputAudioContextRef.current.createMediaStreamSource(streamRef.current);
                    scriptProcessorRef.current = inputAudioContextRef.current.createScriptProcessor(4096, 1, 1);
                    
                    scriptProcessorRef.current.onaudioprocess = (audioProcessingEvent) => {
                        const inputData = audioProcessingEvent.inputBuffer.getChannelData(0);
                        const l = inputData.length;
                        const int16 = new Int16Array(l);
                        for (let i = 0; i < l; i++) {
                            int16[i] = inputData[i] * 32768;
                        }
                        const pcmBlob: Blob = { data: encode(new Uint8Array(int16.buffer)), mimeType: 'audio/pcm;rate=16000' };

                        if(sessionPromiseRef.current) {
                            sessionPromiseRef.current.then((session) => session.sendRealtimeInput({ media: pcmBlob }));
                        }
                    };

                    source.connect(scriptProcessorRef.current);
                    scriptProcessorRef.current.connect(inputAudioContextRef.current.destination);
                },
                onmessage: async (message: LiveServerMessage) => {
                    if (message.serverContent?.inputTranscription) {
                        setTranscription(prev => ({ user: message.serverContent.inputTranscription.text, model: prev?.model || '' }));
                    }
                     if (message.serverContent?.outputTranscription) {
                        setTranscription(prev => ({ user: prev?.user || '', model: message.serverContent.outputTranscription.text }));
                    }
                    if (message.serverContent?.turnComplete) {
                        setTranscription(prev => ({ user: '', model: '' }));
                    }

                    const base64Audio = message.serverContent?.modelTurn?.parts[0]?.inlineData.data;
                    if (base64Audio && outputAudioContextRef.current) {
                        nextStartTime = Math.max(nextStartTime, outputAudioContextRef.current.currentTime);
                        const audioBuffer = await decodeAudioData(decode(base64Audio), outputAudioContextRef.current, 24000, 1);
                        const source = outputAudioContextRef.current.createBufferSource();
                        source.buffer = audioBuffer;
                        source.connect(outputAudioContextRef.current.destination);
                        source.start(nextStartTime);
                        nextStartTime += audioBuffer.duration;
                    }
                },
                onerror: (e) => console.error('Live session error:', e),
                onclose: () => {
                    console.log('Live session closed.');
                    stopSession(false);
                },
            });

        } catch (error) {
            console.error("Failed to start voice assistant:", error);
            setIsActive(false);
        }
    };

    const stopSession = (shouldClose: boolean = true) => {
        if (!isActive) return;
        
        if (shouldClose && sessionPromiseRef.current) {
            sessionPromiseRef.current.then(session => session.close());
        }

        streamRef.current?.getTracks().forEach(track => track.stop());
        scriptProcessorRef.current?.disconnect();
        inputAudioContextRef.current?.close();

        sessionPromiseRef.current = null;
        streamRef.current = null;
        inputAudioContextRef.current = null;
        scriptProcessorRef.current = null;
        
        setIsActive(false);
        setTranscription(null);
    };

    useEffect(() => {
        return () => {
            stopSession();
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return (
        <div className="glass-card p-4 rounded-lg">
            <div className="flex justify-between items-center">
                <h3 className="font-bold text-lg text-white">المساعد الصوتي</h3>
                <button
                    onClick={isActive ? () => stopSession() : startSession}
                    className={`p-3 rounded-full transition-colors ${isActive ? 'bg-iraq-crimson text-white animate-pulse' : 'bg-euphrates-green text-white hover:bg-green-800'}`}
                    aria-label={isActive ? 'Stop Voice Assistant' : 'Start Voice Assistant'}
                >
                    {isActive ? <StopIcon /> : <MicIcon />}
                </button>
            </div>
            {transcription && (
                <div className="mt-4 space-y-2 text-sm">
                    <p><span className="font-semibold text-gray-400">أنت:</span> <span className="text-gray-200">{transcription.user}</span></p>
                    <p><span className="font-semibold text-baghdad-gold">AI:</span> <span className="text-gray-200">{transcription.model}</span></p>
                </div>
            )}
        </div>
    );
};