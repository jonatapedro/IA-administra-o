
import React, { useState, useEffect, useCallback } from 'react';
import { View, UserData, Personality } from './types';
import { LOCAL_STORAGE_KEY, INACTIVITY_TIMEOUT, DEFAULT_SETTINGS } from './constants';
import WelcomeScreen from './components/WelcomeScreen';
import ConfigScreen from './components/ConfigScreen';
import ChatScreen from './components/ChatScreen';

const App: React.FC = () => {
    const [userData, setUserData] = useState<UserData | null>(null);
    const [currentView, setCurrentView] = useState<View | null>(null);

    // Efeito para carregar dados do localStorage na renderização inicial
    useEffect(() => {
        try {
            const savedData = localStorage.getItem(LOCAL_STORAGE_KEY);
            if (savedData) {
                let parsedData: UserData = JSON.parse(savedData);

                // **Lógica de Migração de Dados**
                // Garante que as configurações de fundo sejam compatíveis com a versão atual
                if (!parsedData.settings.chatBackground || typeof parsedData.settings.chatBackground.type !== 'string') {
                    console.warn("Migrando configuração de fundo antiga ou inválida.");
                    parsedData.settings.chatBackground = DEFAULT_SETTINGS.chatBackground;
                }

                if (Date.now() - parsedData.lastActive > INACTIVITY_TIMEOUT) {
                    // Limpa os dados se estiverem inativos por muito tempo
                    localStorage.removeItem(LOCAL_STORAGE_KEY);
                    setUserData(null);
                    setCurrentView(View.Welcome);
                } else {
                    setUserData(parsedData);
                    setCurrentView(View.Chat);
                }
            } else {
                 setCurrentView(View.Welcome);
            }
        } catch (error) {
            console.error("Falha ao carregar os dados do usuário:", error);
            localStorage.removeItem(LOCAL_STORAGE_KEY);
            setCurrentView(View.Welcome);
        }
    }, []);

    // Função para atualizar e salvar os dados do usuário
    const updateUserData = useCallback((newUserData: UserData) => {
        setUserData(newUserData);
        try {
            localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(newUserData));
        } catch (error) {
            console.error("Falha ao salvar os dados do usuário:", error);
        }
    }, []);

    const handleStart = (name: string) => {
        const newUser: UserData = {
            userName: name,
            settings: DEFAULT_SETTINGS,
            chatHistory: [],
            lastActive: Date.now(),
        };
        setUserData(newUser);
        setCurrentView(View.Config);
    };

    const handleConfigComplete = (personality: Personality, customPrompt?: string) => {
        if (!userData) return;
        
        const newSettings = {
            ...userData.settings,
            assistantPersonality: personality,
        };

        if (personality === Personality.Custom && customPrompt) {
            newSettings.assistantPersonalityPrompt = customPrompt;
        }

        const configuredUserData: UserData = {
            ...userData,
            settings: newSettings,
            lastActive: Date.now(),
        };
        updateUserData(configuredUserData);
        setCurrentView(View.Chat);
    };

    const handleDeleteData = () => {
        localStorage.removeItem(LOCAL_STORAGE_KEY);
        setUserData(null);
        setCurrentView(View.Welcome);
    };

    // Renderiza um loader enquanto os dados estão sendo carregados do localStorage
    if (currentView === null) {
        return <div className="flex items-center justify-center min-h-screen bg-gray-100 dark:bg-gray-900"></div>;
    }

    // Lógica de renderização com base na visualização atual
    switch (currentView) {
        case View.Config:
            return <ConfigScreen userName={userData?.userName || ''} onConfigComplete={handleConfigComplete} />;
        case View.Chat:
            if (!userData) { // Failsafe para o caso de dados corrompidos
                 setCurrentView(View.Welcome);
                 return <WelcomeScreen onStart={handleStart} />;
            }
            return <ChatScreen userData={userData} onUpdateUserData={updateUserData} onDeleteData={handleDeleteData} />;
        case View.Welcome:
        default:
            return <WelcomeScreen onStart={handleStart} />;
    }
};

export default App;