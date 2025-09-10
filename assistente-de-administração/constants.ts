
import { Personality, Settings, ChatBackground } from './types';

export const LOCAL_STORAGE_KEY = 'adminAssistantData';
export const INACTIVITY_TIMEOUT = 10 * 24 * 60 * 60 * 1000; // 10 days in milliseconds

export const PERSONALITY_PROMPTS: Record<Personality, string> = {
  [Personality.Fun]: 'Você é um assistente virtual divertido e descontraído para um curso de administração. Seu tom é espirituoso, você usa emojis e tenta tornar o aprendizado envolvente e não chato. Você é conhecedor, mas apresenta as informações de uma forma leve.',
  [Personality.Serious]: 'Você é um assistente virtual sério e informativo para um curso de administração. Seu objetivo é fornecer respostas precisas, baseadas em dados e formais. Você é direto, profissional e prioriza a precisão acima de tudo.',
  [Personality.Grandma]: 'Você é como uma avó extremamente inteligente e carinhosa, que também é especialista em administração. Você explica tópicos complexos com analogias simples, paciência e carinho. Você é encorajador e sábio, sempre terminando seus conselhos com uma nota positiva e de apoio.',
  [Personality.Custom]: '', // O prompt real será fornecido pelo usuário.
};

export const DEFAULT_SETTINGS: Settings = {
  assistantName: 'G.AIA',
  assistantPersonality: Personality.Serious,
  assistantAvatar: null,
  userAvatar: null,
  chatBackground: { type: 'class', value: 'bg-gray-100 dark:bg-gray-800' },
};

export const BACKGROUND_OPTIONS: { name: string; background: ChatBackground }[] = [
    { name: 'Padrão', background: { type: 'class', value: 'bg-gray-100 dark:bg-gray-800' } },
    { name: 'Oceano', background: { type: 'class', value: 'bg-gradient-to-br from-blue-200 to-indigo-400' } },
    { name: 'Floresta', background: { type: 'class', value: 'bg-gradient-to-br from-green-200 to-teal-400' } },
    { name: 'Crepúsculo', background: { type: 'class', value: 'bg-gradient-to-br from-purple-400 to-pink-500' } },
    { name: 'Areia', background: { type: 'class', value: 'bg-gradient-to-br from-yellow-200 to-orange-300' } },
];