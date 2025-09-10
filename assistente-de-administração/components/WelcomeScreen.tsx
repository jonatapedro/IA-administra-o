
import React, { useState } from 'react';

interface WelcomeScreenProps {
  onStart: (name: string) => void;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onStart }) => {
  const [name, setName] = useState('');
  const [error, setError] = useState('');

  const handleStart = () => {
    if (name.trim()) {
      onStart(name.trim());
    } else {
      setError('Por favor, insira seu nome.');
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-500 to-indigo-600 text-white p-4">
      <div className="w-full max-w-md text-center bg-white/10 backdrop-blur-lg p-8 rounded-2xl shadow-2xl border border-white/20">
        <h1 className="text-4xl font-bold mb-2">Bem-vindo(a) ao</h1>
        <h2 className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-orange-400 mb-6">Assistente de ADM</h2>
        <p className="mb-8 text-lg text-gray-200">Seu companheiro de IA para dominar o mundo da administração.</p>
        
        <div className="space-y-4">
          <input
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (error) setError('');
            }}
            onKeyPress={(e) => e.key === 'Enter' && handleStart()}
            placeholder="Qual é o seu nome?"
            className="w-full px-4 py-3 bg-white/20 rounded-lg border-2 border-transparent focus:border-yellow-400 focus:ring-0 text-white placeholder-gray-300 transition-all duration-300"
          />
          {error && <p className="text-red-300 text-sm">{error}</p>}
          <button
            onClick={handleStart}
            className="w-full py-3 bg-yellow-400 text-indigo-800 font-bold rounded-lg hover:bg-yellow-300 transform hover:scale-105 transition-all duration-300 shadow-lg"
          >
            Conversar com o Assistente
          </button>
        </div>
      </div>
      <footer className="absolute bottom-0 left-0 right-0 p-4 text-center text-sm text-gray-300">
        <p>Criado por <a href="#" className="font-semibold underline hover:text-white">Grupinho do Barulho</a> & <a href="#" className="font-semibold underline hover:text-white">Entusiastas de IA</a>.</p>
        <p>Contato: <a href="mailto:contato@exemplo.com" className="font-semibold underline hover:text-white">contato@exemplo.com</a></p>
      </footer>
    </div>
  );
};

export default WelcomeScreen;
