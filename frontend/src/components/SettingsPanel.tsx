import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { 
  X, 
  User, 
  Heart, 
  Volume2, 
  Shield, 
  Trash2,
  Save,
  Sliders
} from 'lucide-react';

interface SettingsPanelProps {
  onClose: () => void;
  persona: any;
  onPersonaUpdate: (persona: any) => void;
}

const SettingsPanel: React.FC<SettingsPanelProps> = ({
  onClose,
  persona,
  onPersonaUpdate
}) => {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState<'persona' | 'audio' | 'privacy'>('persona');
  const [settings, setSettings] = useState({
    explicitness: persona?.explicitness || 25,
    voiceEnabled: true,
    soundEnabled: true,
    memoryEnabled: true,
    safeMode: true
  });

  const handleExplicitnessChange = (value: number) => {
    setSettings(prev => ({ ...prev, explicitness: value }));
  };

  const handleSaveSettings = () => {
    if (persona) {
      const updatedPersona = {
        ...persona,
        explicitness: settings.explicitness
      };
      onPersonaUpdate(updatedPersona);
    }
    // Save other settings to localStorage or backend
    localStorage.setItem('somchat-settings', JSON.stringify(settings));
  };

  const getExplicitnessLabel = (level: number) => {
    if (level <= 25) return 'Safe & Friendly';
    if (level <= 50) return 'Romantic & Sweet';
    if (level <= 75) return 'Intimate & Passionate';
    return 'Very Intimate';
  };

  const getExplicitnessColor = (level: number) => {
    if (level <= 25) return 'text-green-400';
    if (level <= 50) return 'text-yellow-400';
    if (level <= 75) return 'text-orange-400';
    return 'text-red-400';
  };

  const tabs = [
    { id: 'persona', label: 'Persona', icon: <User className="w-4 h-4" /> },
    { id: 'audio', label: 'Audio', icon: <Volume2 className="w-4 h-4" /> },
    { id: 'privacy', label: 'Privacy', icon: <Shield className="w-4 h-4" /> }
  ];

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-6 border-b border-slate-700/50">
        <h2 className="text-xl font-semibold text-white flex items-center space-x-2">
          <Sliders className="w-5 h-5" />
          <span>{t('settings.title')}</span>
        </h2>
        <button
          onClick={onClose}
          className="p-2 text-slate-300 hover:text-white transition-colors duration-300"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-700/50">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex-1 flex items-center justify-center space-x-2 py-3 text-sm font-medium transition-colors duration-300 ${
              activeTab === tab.id
                ? 'text-neon-blue border-b-2 border-neon-blue'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            {tab.icon}
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-6">
        {activeTab === 'persona' && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
            className="space-y-6"
          >
            {/* Current Persona */}
            {persona && (
              <div className="card">
                <h3 className="text-lg font-semibold text-white mb-4 flex items-center space-x-2">
                  <Heart className="w-5 h-5" />
                  <span>Current Companion</span>
                </h3>
                
                <div className="flex items-center space-x-4 mb-4">
                  <div className="w-16 h-16 bg-gradient-to-r from-neon-blue/20 to-neon-purple/20 rounded-full flex items-center justify-center text-2xl">
                    {persona.role === 'girlfriend' ? '👩' : '👨'}
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-white">{persona.name}</h4>
                    <p className="text-slate-400 capitalize">{persona.role}</p>
                    <p className="text-sm text-slate-300">{persona.tone}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Explicitness Slider */}
            <div className="card">
              <h3 className="text-lg font-semibold text-white mb-4">
                {t('settings.explicitness')}
              </h3>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-slate-300">Current Level:</span>
                  <span className={`font-medium ${getExplicitnessColor(settings.explicitness)}`}>
                    {getExplicitnessLabel(settings.explicitness)}
                  </span>
                </div>
                
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={settings.explicitness}
                  onChange={(e) => handleExplicitnessChange(parseInt(e.target.value))}
                  className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer slider"
                />
                
                <div className="flex justify-between text-xs text-slate-400">
                  <span>Safe</span>
                  <span>Romantic</span>
                  <span>Intimate</span>
                  <span>Passionate</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'audio' && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
            className="space-y-6"
          >
            <div className="card">
              <h3 className="text-lg font-semibold text-white mb-4">
                Audio Settings
              </h3>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-slate-300">Voice Input</span>
                  <button
                    onClick={() => setSettings(prev => ({ ...prev, voiceEnabled: !prev.voiceEnabled }))}
                    className={`w-12 h-6 rounded-full transition-colors duration-300 ${
                      settings.voiceEnabled ? 'bg-neon-blue' : 'bg-slate-600'
                    }`}
                  >
                    <div className={`w-5 h-5 bg-white rounded-full transition-transform duration-300 ${
                      settings.voiceEnabled ? 'translate-x-6' : 'translate-x-1'
                    }`}></div>
                  </button>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-slate-300">Sound Effects</span>
                  <button
                    onClick={() => setSettings(prev => ({ ...prev, soundEnabled: !prev.soundEnabled }))}
                    className={`w-12 h-6 rounded-full transition-colors duration-300 ${
                      settings.soundEnabled ? 'bg-neon-blue' : 'bg-slate-600'
                    }`}
                  >
                    <div className={`w-5 h-5 bg-white rounded-full transition-transform duration-300 ${
                      settings.soundEnabled ? 'translate-x-6' : 'translate-x-1'
                    }`}></div>
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'privacy' && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
            className="space-y-6"
          >
            <div className="card">
              <h3 className="text-lg font-semibold text-white mb-4">
                Privacy & Safety
              </h3>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-slate-300">Safe Mode</span>
                  <button
                    onClick={() => setSettings(prev => ({ ...prev, safeMode: !prev.safeMode }))}
                    className={`w-12 h-6 rounded-full transition-colors duration-300 ${
                      settings.safeMode ? 'bg-green-500' : 'bg-slate-600'
                    }`}
                  >
                    <div className={`w-5 h-5 bg-white rounded-full transition-transform duration-300 ${
                      settings.safeMode ? 'translate-x-6' : 'translate-x-1'
                    }`}></div>
                  </button>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-slate-300">Memory Storage</span>
                  <button
                    onClick={() => setSettings(prev => ({ ...prev, memoryEnabled: !prev.memoryEnabled }))}
                    className={`w-12 h-6 rounded-full transition-colors duration-300 ${
                      settings.memoryEnabled ? 'bg-neon-blue' : 'bg-slate-600'
                    }`}
                  >
                    <div className={`w-5 h-5 bg-white rounded-full transition-transform duration-300 ${
                      settings.memoryEnabled ? 'translate-x-6' : 'translate-x-1'
                    }`}></div>
                  </button>
                </div>
              </div>
            </div>

            <div className="card">
              <h3 className="text-lg font-semibold text-white mb-4 text-red-400">
                Danger Zone
              </h3>
              
              <button className="w-full flex items-center justify-center space-x-2 py-3 bg-red-500/20 hover:bg-red-500/30 text-red-400 rounded-xl transition-colors duration-300">
                <Trash2 className="w-4 h-4" />
                <span>Clear All Data</span>
              </button>
            </div>
          </motion.div>
        )}
      </div>

      {/* Footer */}
      <div className="p-6 border-t border-slate-700/50">
        <motion.button
          onClick={handleSaveSettings}
          className="w-full btn-primary flex items-center justify-center space-x-2"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <Save className="w-4 h-4" />
          <span>{t('settings.save')}</span>
        </motion.button>
      </div>
    </div>
  );
};

export default SettingsPanel;
