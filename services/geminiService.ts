
import { GoogleGenAI, Modality, Type, GenerateContentResponse, Chat, LiveSession } from '@google/genai';

// IMPORTANT: This service assumes `process.env.API_KEY` is set in the environment.
const getGenAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY as string });

// --- Text/Chat Generation ---
export const generateFlashLiteResponse = async (prompt: string): Promise<string> => {
    const ai = getGenAI();
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-flash-lite-latest',
            contents: prompt,
        });
        return response.text;
    } catch (error) {
        console.error("Error with Flash Lite generation:", error);
        return "Sorry, I couldn't process that. Please try again.";
    }
};

export const createChatSession = (): Chat => {
    const ai = getGenAI();
    return ai.chats.create({
        model: 'gemini-2.5-flash',
    });
};

// --- Complex Analysis with Thinking Mode ---
export const performStrategicAnalysis = async (prompt: string): Promise<string> => {
    const ai = getGenAI();
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-pro',
            contents: prompt,
            config: {
                thinkingConfig: { thinkingBudget: 32768 }
            }
        });
        return response.text;
    } catch (error) {
        console.error("Error with Strategic Analysis:", error);
        return "An error occurred during strategic analysis.";
    }
};

// --- Media Analysis ---
const fileToGenerativePart = async (file: File) => {
    const base64EncodedData = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve((reader.result as string).split(',')[1]);
        reader.onerror = error => reject(error);
        reader.readAsDataURL(file);
    });
    return {
        inlineData: { data: base64EncodedData, mimeType: file.type },
    };
};

export const analyzeImage = async (prompt: string, image: File): Promise<string> => {
    const ai = getGenAI();
    try {
        const imagePart = await fileToGenerativePart(image);
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            // Fix: Changed contents to be an object with a parts array.
            contents: { parts: [ {text: prompt}, imagePart ] },
        });
        return response.text;
    } catch (error) {
        console.error("Error analyzing image:", error);
        return "Failed to analyze the image.";
    }
};

export const analyzeVideo = async (prompt: string, video: File): Promise<string> => {
    const ai = getGenAI();
    try {
        const videoPart = await fileToGenerativePart(video);
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-pro',
            // Fix: Changed contents to be an object with a parts array.
            contents: { parts: [ {text: prompt}, videoPart ] },
        });
        return response.text;
    } catch (error) {
        console.error("Error analyzing video:", error);
        return "Failed to analyze the video.";
    }
};


// --- Grounded Search ---
export const performGroundedSearch = async (prompt: string, useMaps: boolean = false, location: {latitude: number, longitude: number} | null = null): Promise<{text: string; sources: any[]}> => {
    const ai = getGenAI();
    const tools: any[] = [{googleSearch: {}}];
    if (useMaps) {
        tools.push({googleMaps: {}});
    }

    const config: any = { tools };
    if (useMaps && location) {
        config.toolConfig = {
            retrievalConfig: { latLng: location }
        }
    }
    
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: config
        });
        const sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
        return { text: response.text, sources };
    } catch (error) {
        console.error("Error with grounded search:", error);
        return { text: "Grounded search failed.", sources: [] };
    }
};


// --- Live API / Native Audio ---
export const connectLive = (callbacks: {
    onopen: () => void;
    onmessage: (message: any) => void;
    onerror: (e: any) => void;
    onclose: (e: any) => void;
}): Promise<LiveSession> => {
     const ai = getGenAI();
     return ai.live.connect({
        model: 'gemini-2.5-flash-native-audio-preview-09-2025',
        callbacks,
        config: {
            responseModalities: [Modality.AUDIO],
            speechConfig: {
                voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Zephyr' } },
            },
            systemInstruction: 'You are a helpful assistant for an election monitoring dashboard. Be concise and clear. Respond in Arabic.',
            inputAudioTranscription: {},
            outputAudioTranscription: {}
        }
    });
}

// --- Data Quality Analysis ---
export const checkDataQuality = async (reports: string): Promise<string> => {
    const ai = getGenAI();
    try {
        const prompt = `You are a data quality analyst for an election monitoring operation. Review the following agent status reports (in JSON format) and identify potential anomalies, inconsistencies, or errors. Focus on things like rapid status changes, unusual timestamps, or conflicting information. Be concise and present your findings as a bulleted list in Arabic. Reports: ${reports}`;
        
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
        });
        return response.text;
    } catch (error) {
        console.error("Error with Data Quality Check:", error);
        return "An error occurred during the data quality check.";
    }
};