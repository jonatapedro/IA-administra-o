
import React, { useState } from 'react';
import { Personality } from '../types';

interface ConfigScreenProps {
  userName: string;
  onConfigComplete: (personality: Personality, customPrompt?: string) => void;
}

const personalityOptions = [
  { id: Personality.Fun, title: 'Divertido e Descontraído', emoji: '😎', description: 'Respostas com humor e emojis. Perfeito para um aprendizado leve.' },
  { id: Personality.Serious, title: 'Sério e Informativo', emoji: '🧐', description: 'Foco em precisão e formalidade. Ideal para estudos aprofundados.' },
  { id: Personality.Grandma, title: 'Avó Inteligente', emoji: '👵', description: 'Explicações carinhosas e com analogias. Ótimo para conceitos difíceis.' },
  { id: Personality.Custom, title: 'Personalizado', emoji: '🎭', description: 'Defina você mesmo a personalidade do assistente. Pode ser um personagem!' },
];

const ConfigScreen: React.FC<ConfigScreenProps> = ({ userName, onConfigComplete }) => {
  const [selected, setSelected] = useState<Personality>(Personality.Serious);
  const [customPrompt, setCustomPrompt] = useState('');
  const [error, setError] = useState('');

  const handleStart = () => {
    if (selected === Personality.Custom && !customPrompt.trim()) {
      setError('Por favor, descreva a personalidade ou insira um personagem.');
      return;
    }
    setError('');
    onConfigComplete(selected, customPrompt.trim());
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 dark:bg-gray-900 p-4 transition-colors duration-500">
      <div className="w-full max-w-4xl text-center">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white mb-2">Olá, {userName}!</h1>
        <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">Como você gostaria que seu assistente conversasse com você?</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {personalityOptions.map((option) => (
            <div
              key={option.id}
              onClick={() => {
                setSelected(option.id)
                if (error) setError('');
              }}
              className={`p-6 rounded-2xl cursor-pointer border-4 transition-all duration-300 transform hover:-translate-y-2 h-full flex flex-col items-center ${
                selected === option.id 
                ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/50 shadow-2xl' 
                : 'border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 shadow-lg'
              }`}
            >
              <div className="text-5xl mb-4">{option.emoji}</div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">{option.title}</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">{option.description}</p>
            </div>
          ))}
        </div>

        {selected === Personality.Custom && (
          <div className="mb-8 max-w-2xl mx-auto">
            <textarea
              value={customPrompt}
              onChange={(e) => {
                setCustomPrompt(e.target.value)
                if (error) setError('');
              }}
              placeholder="Ex: 'Um pirata sarcástico', 'Goku de Dragon Ball Z', 'Um detetive noir dos anos 40 que só fala por enigmas'..."
              className="w-full p-3 bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 rounded-lg focus:border-blue-500 focus:ring-blue-500 text-gray-900 dark:text-white transition-colors"
              rows={3}
            />
            {error && <p className="text-red-500 dark:text-red-400 text-sm mt-2">{error}</p>}
          </div>
        )}

        <div className="flex justify-center space-x-4">
            <button
                onClick={handleStart}
                className="px-8 py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transform hover:scale-105 transition-all duration-300 shadow-lg"
            >
                Iniciar Conversa
            </button>
             <button
                onClick={() => onConfigComplete(Personality.Serious)}
                className="px-8 py-3 bg-gray-200 text-gray-800 dark:bg-gray-700 dark:text-gray-200 font-bold rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-all duration-300"
            >
                Usar Padrão
            </button>
        </div>
      </div>
    </div>
  );
};

export default ConfigScreen;