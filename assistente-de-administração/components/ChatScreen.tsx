
import React, { useState, useRef, useEffect, useCallback } from 'react';
import { UserData, Message, Settings } from '../types';
import { getChatResponse } from '../services/geminiService';
import SettingsModal from './SettingsModal';

interface ChatScreenProps {
  userData: UserData;
  onUpdateUserData: (newUserData: UserData) => void;
  onDeleteData: () => void;
}

const ChatScreen: React.FC<ChatScreenProps> = ({ userData, onUpdateUserData, onDeleteData }) => {
  const [messages, setMessages] = useState<Message[]>(userData.chatHistory);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSendMessage = useCallback(async () => {
    if (input.trim() === '' || isLoading) return;

    const userMessage: Message = {
      sender: 'user',
      text: input.trim(),
      timestamp: Date.now(),
    };
    
    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setInput('');
    setIsLoading(true);

    const response = await getChatResponse(
        messages, 
        userMessage.text, 
        userData.settings.assistantPersonality,
        userData.settings.assistantName,
        userData.settings.assistantPersonalityPrompt
    );

    const assistantMessage: Message = {
      sender: 'assistant',
      text: response.text,
      sources: response.sources,
      timestamp: Date.now(),
    };
    
    setMessages(prev => [...prev, assistantMessage]);
    setIsLoading(false);

    onUpdateUserData({
        ...userData,
        chatHistory: [...updatedMessages, assistantMessage],
        lastActive: Date.now(),
    });
  }, [input, isLoading, messages, onUpdateUserData, userData]);

  const handleSaveSettings = (newSettings: Settings) => {
    onUpdateUserData({
      ...userData,
      settings: newSettings,
      lastActive: Date.now(),
    });
  };

  const getBackgroundProps = () => {
    const { type, value } = userData.settings.chatBackground;
    switch (type) {
      case 'color':
        return { style: { backgroundColor: value }, className: 'flex flex-col h-screen transition-all duration-500' };
      case 'image':
        return { style: { backgroundImage: `url(${value})`, backgroundSize: 'cover', backgroundPosition: 'center', backgroundAttachment: 'fixed' }, className: 'flex flex-col h-screen' };
      case 'class':
      default:
        return { className: `flex flex-col h-screen ${value} transition-all duration-500` };
    }
  };

  return (
    <div {...getBackgroundProps()}>
        {/* Header */}
        <header className="flex items-center justify-between p-4 bg-white/50 dark:bg-black/30 backdrop-blur-md shadow-md flex-shrink-0 z-20">
          <div className="flex items-center space-x-3">
            <img src={userData.settings.assistantAvatar || `https://i.pravatar.cc/150?u=${userData.settings.assistantName}`} alt="Assistant" className="w-12 h-12 rounded-full object-cover border-2 border-blue-300"/>
            <div>
                <h1 className="text-xl font-bold text-gray-800 dark:text-white">{userData.settings.assistantName}</h1>
                <p className="text-sm text-gray-500 dark:text-gray-400">Online</p>
            </div>
          </div>
          <button onClick={() => setIsSettingsOpen(true)} className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-600 dark:text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </button>
        </header>

        {/* Chat Area */}
        <main className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((msg) => (
            <div key={msg.timestamp} className={`flex items-end gap-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
              {msg.sender === 'assistant' && <img src={userData.settings.assistantAvatar || `https://i.pravatar.cc/150?u=${userData.settings.assistantName}`} alt="Assistant" className="w-8 h-8 rounded-full object-cover flex-shrink-0"/>}
              <div className={`max-w-xs md:max-w-md lg:max-w-2xl p-3 rounded-2xl ${msg.sender === 'user' ? 'bg-blue-500 text-white rounded-br-none' : 'bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-bl-none'}`}>
                 <p className="whitespace-pre-wrap">{msg.text}</p>
                 {msg.sources && msg.sources.length > 0 && (
                   <div className="mt-2 border-t border-gray-300 dark:border-gray-600 pt-2">
                     <h4 className="text-xs font-bold mb-1">Fontes:</h4>
                     <ul className="text-xs space-y-1">
                      {msg.sources.map((source, index) => (
                        <li key={index}><a href={source.uri} target="_blank" rel="noopener noreferrer" className="underline hover:text-blue-300">{source.title || source.uri}</a></li>
                      ))}
                     </ul>
                   </div>
                 )}
              </div>
              {msg.sender === 'user' && <img src={userData.settings.userAvatar || `https://i.pravatar.cc/150?u=${userData.userName}`} alt="User" className="w-8 h-8 rounded-full object-cover flex-shrink-0"/>}
            </div>
          ))}
          {isLoading && (
            <div className="flex items-end gap-3 justify-start">
               <img src={userData.settings.assistantAvatar || `https://i.pravatar.cc/150?u=${userData.settings.assistantName}`} alt="Assistant" className="w-8 h-8 rounded-full object-cover"/>
               <div className="max-w-xs p-3 rounded-2xl bg-white dark:bg-gray-700 rounded-bl-none">
                <div className="flex items-center space-x-1">
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-pulse delay-75"></span>
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-pulse delay-150"></span>
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-pulse delay-300"></span>
                </div>
               </div>
            </div>
          )}
          <div ref={chatEndRef} />
        </main>

        {/* Input Form */}
        <footer className="p-4 bg-white/50 dark:bg-black/30 backdrop-blur-md flex-shrink-0 z-20">
          <div className="flex items-center space-x-3 max-w-4xl mx-auto">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => {if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSendMessage(); }}}
              placeholder="Digite sua mensagem..."
              rows={1}
              className="flex-1 p-3 bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-2xl resize-none border-2 border-transparent focus:border-blue-500 focus:ring-0 transition-all"
            />
            <button onClick={handleSendMessage} disabled={isLoading || input.trim() === ''} className="p-3 bg-blue-600 text-white rounded-full disabled:bg-gray-400 disabled:cursor-not-allowed hover:bg-blue-700 transition transform hover:scale-110">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
              </svg>
            </button>
          </div>
        </footer>

        <SettingsModal
            isOpen={isSettingsOpen}
            onClose={() => setIsSettingsOpen(false)}
            onSave={handleSaveSettings}
            onDeleteData={onDeleteData}
            currentSettings={userData.settings}
        />
    </div>
  );
};

export default ChatScreen;