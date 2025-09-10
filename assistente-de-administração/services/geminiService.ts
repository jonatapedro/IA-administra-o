
import { GoogleGenAI, GenerateContentResponse, Content } from "@google/genai";
import { PERSONALITY_PROMPTS } from '../constants';
import { Message, Personality } from '../types';

if (!process.env.API_KEY) {
    console.warn("API_KEY environment variable not set. Using a placeholder. Please set your API key.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

const formatHistoryForAPI = (history: Message[]): Content[] => {
    return history.map(msg => ({
        role: msg.sender === 'user' ? 'user' : 'model',
        parts: [{ text: msg.text }],
    }));
};

export const getChatResponse = async (
    history: Message[],
    newMessage: string,
    personality: Personality,
    assistantName: string,
    customPersonalityPrompt?: string
): Promise<{ text: string; sources: { title: string; uri: string }[] }> => {
    try {
        let personalityInstruction: string;
        if (personality === Personality.Custom && customPersonalityPrompt) {
            personalityInstruction = `Seu papel é atuar como um personagem ou persona. Você deve incorporar a seguinte personalidade: "${customPersonalityPrompt}". Seja consistente com essa persona em todas as suas respostas.`;
        } else {
            personalityInstruction = PERSONALITY_PROMPTS[personality];
        }

        const systemInstruction = `Seu nome é ${assistantName}. ${personalityInstruction} Além de sua personalidade, você é um assistente para um curso de administração. Adapte seu estilo de conversa ao do usuário. Responda em Português do Brasil.`;
        
        const fullHistory = [
            ...formatHistoryForAPI(history),
            { role: 'user', parts: [{ text: newMessage }] }
        ];

        const response: GenerateContentResponse = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: fullHistory,
            config: {
                systemInstruction,
                tools: [{ googleSearch: {} }],
            }
        });

        const text = response.text;
        
        const groundingMetadata = response.candidates?.[0]?.groundingMetadata;
        const sources = groundingMetadata?.groundingChunks
            ?.map((chunk: any) => chunk.web)
            .filter((web: any) => web && web.uri && web.title) || [];

        return { text, sources };

    } catch (error) {
        console.error("Error calling Gemini API:", error);
        return { text: "Desculpe, ocorreu um erro ao me comunicar com a minha inteligência. Por favor, verifique a sua chave de API e tente novamente.", sources: [] };
    }
};