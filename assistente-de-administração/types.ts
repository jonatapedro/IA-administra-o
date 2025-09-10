
export enum Personality {
  Fun = 'Fun',
  Serious = 'Serious',
  Grandma = 'Grandma',
  Custom = 'Custom',
}

export enum View {
  Welcome,
  Config,
  Chat,
}

export interface Message {
  sender: 'user' | 'assistant';
  text: string;
  sources?: { title: string; uri:string }[];
  timestamp: number;
}

export type ChatBackground = {
  type: 'class' | 'color' | 'image';
  value: string; // Tailwind class, hex color, or base64 data URL
};

export interface Settings {
  assistantName: string;
  assistantPersonality: Personality;
  assistantPersonalityPrompt?: string; // Armazena a descrição da personalidade customizada
  assistantAvatar: string | null; // base64 string
  userAvatar: string | null; // base64 string
  chatBackground: ChatBackground;
}

export interface UserData {
  userName: string;
  settings: Settings;
  chatHistory: Message[];
  lastActive: number; // timestamp
}