import React, { useState, useRef } from 'react';
import { Settings, ChatBackground } from '../types';
import { BACKGROUND_OPTIONS } from '../constants';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (newSettings: Settings) => void;
  onDeleteData: () => void;
  currentSettings: Settings;
}

const SettingsModal: React.FC<SettingsModalProps> = ({ isOpen, onClose, onSave, onDeleteData, currentSettings }) => {
  const [settings, setSettings] = useState<Settings>(currentSettings);
  const userAvatarInputRef = useRef<HTMLInputElement>(null);
  const assistantAvatarInputRef = useRef<HTMLInputElement>(null);
  const bgImageInputRef = useRef<HTMLInputElement>(null);
  const [activeTab, setActiveTab] = useState<'presets' | 'image'>('presets');


  if (!isOpen) return null;

  const handleSave = () => {
    onSave(settings);
    onClose();
  };
  
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, field: 'userAvatar' | 'assistantAvatar') => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setSettings(prev => ({ ...prev, [field]: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleBgImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setSettings(prev => ({ ...prev, chatBackground: { type: 'image', value: reader.result as string } }));
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-gray-200 dark:border-gray-700 sticky top-0 bg-white dark:bg-gray-800 z-10">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Configurações</h2>
          <p className="text-gray-500 dark:text-gray-400">Personalize sua experiência de chat.</p>
        </div>
        
        <div className="p-6 space-y-6">
          {/* Assistant Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Nome do Assistente</label>
            <input
              type="text"
              value={settings.assistantName}
              onChange={(e) => setSettings(prev => ({ ...prev, assistantName: e.target.value }))}
              className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-blue-500 focus:border-blue-500 text-gray-900 dark:text-white"
            />
          </div>

          {/* Avatars */}
          <div className="grid grid-cols-2 gap-4 items-center">
             <div className="flex flex-col items-center">
              <img src={settings.userAvatar || `https://i.pravatar.cc/150?u=user`} alt="User Avatar" className="w-24 h-24 rounded-full object-cover mb-2 bg-gray-200 dark:bg-gray-600"/>
              <button onClick={() => userAvatarInputRef.current?.click()} className="text-sm text-blue-600 dark:text-blue-400 hover:underline">Mudar sua foto</button>
              <input type="file" ref={userAvatarInputRef} onChange={(e) => handleFileChange(e, 'userAvatar')} className="hidden" accept="image/*" />
            </div>
            <div className="flex flex-col items-center">
              <img src={settings.assistantAvatar || `https://i.pravatar.cc/150?u=assistant`} alt="Assistant Avatar" className="w-24 h-24 rounded-full object-cover mb-2 bg-gray-200 dark:bg-gray-600"/>
              <button onClick={() => assistantAvatarInputRef.current?.click()} className="text-sm text-blue-600 dark:text-blue-400 hover:underline">Mudar foto do assistente</button>
              <input type="file" ref={assistantAvatarInputRef} onChange={(e) => handleFileChange(e, 'assistantAvatar')} className="hidden" accept="image/*" />
            </div>
          </div>
          
          {/* Background */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Fundo da Conversa</label>
            <div className="flex border-b border-gray-200 dark:border-gray-600 mb-4">
              <button onClick={() => setActiveTab('presets')} className={`px-4 py-2 text-sm font-medium ${activeTab === 'presets' ? 'border-b-2 border-blue-500 text-blue-600 dark:text-blue-400' : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200'}`}>Predefinidos</button>
              <button onClick={() => setActiveTab('image')} className={`px-4 py-2 text-sm font-medium ${activeTab === 'image' ? 'border-b-2 border-blue-500 text-blue-600 dark:text-blue-400' : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200'}`}>Imagem</button>
            </div>
            
            {activeTab === 'presets' && (
              <div className="grid grid-cols-3 gap-2">
                {BACKGROUND_OPTIONS.map(opt => (
                  <button key={opt.name} onClick={() => setSettings(prev => ({ ...prev, chatBackground: opt.background }))}
                    className={`p-2 rounded-lg text-sm border-2 ${settings.chatBackground.type === 'class' && settings.chatBackground.value === opt.background.value ? 'border-blue-500' : 'border-transparent'}`}>
                    <div className={`w-full h-10 rounded-md ${opt.background.value}`}></div>
                    <span className="dark:text-white">{opt.name}</span>
                  </button>
                ))}
              </div>
            )}

            {activeTab === 'image' && (
              <div>
                <button onClick={() => bgImageInputRef.current?.click()} className="w-full py-2 px-4 bg-gray-200 dark:bg-gray-600 text-gray-800 dark:text-gray-200 font-semibold rounded-lg hover:bg-gray-300 dark:hover:bg-gray-500 transition-colors">
                  Carregar Imagem de Fundo
                </button>
                <input type="file" ref={bgImageInputRef} onChange={handleBgImageChange} className="hidden" accept="image/*" />
                {settings.chatBackground.type === 'image' && (
                  <div className="mt-4">
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">Pré-visualização:</p>
                    <div className="w-full h-24 rounded-lg bg-cover bg-center" style={{ backgroundImage: `url(${settings.chatBackground.value})` }}></div>
                  </div>
                )}
              </div>
            )}
          </div>
          
          {/* Delete Data */}
          <div>
            <label className="block text-sm font-medium text-red-700 dark:text-red-400 mb-1">Zona de Perigo</label>
             <button onClick={onDeleteData} className="w-full py-2 bg-red-600 text-white font-semibold rounded-lg hover:bg-red-700 transition-colors">
              Excluir todas as minhas informações
            </button>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Esta ação é irreversível e excluirá todo o seu histórico de conversas e configurações.</p>
          </div>
        </div>

        <div className="p-6 border-t border-gray-200 dark:border-gray-700 flex justify-end space-x-3 sticky bottom-0 bg-white dark:bg-gray-800">
          <button onClick={onClose} className="px-4 py-2 bg-gray-200 text-gray-800 dark:bg-gray-600 dark:text-gray-200 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-500">Cancelar</button>
          <button onClick={handleSave} className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">Salvar Alterações</button>
        </div>
      </div>
    </div>
  );
};

export default SettingsModal;