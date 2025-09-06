import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Settings, 
  Sparkles
} from 'lucide-react';

import './i18n';
import ChatInterface from './components/ChatInterface';
import SettingsPanel from './components/SettingsPanel';
import WelcomeScreen from './components/WelcomeScreen';
import { useWebSocket } from './hooks/useWebSocket';
import { usePersona } from './hooks/usePersona';

function App() {
  const { t, i18n } = useTranslation();
  const [currentView, setCurrentView] = useState<'welcome' | 'chat' | 'settings'>('welcome');
  const [showSettings, setShowSettings] = useState(false);
  
  const { persona, updatePersona } = usePersona();
  const { isConnected, sendMessage } = useWebSocket();

  const handleLanguageChange = (language: string) => {
    i18n.changeLanguage(language);
  };

  const handlePersonaSelect = (selectedPersona: any) => {
    updatePersona(selectedPersona);
    setCurrentView('chat');
  };

  const handleStartChat = () => {
    if (persona) {
      setCurrentView('chat');
    } else {
      setCurrentView('welcome');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-neon-blue/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-neon-purple/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-neon-pink/5 rounded-full blur-3xl animate-pulse-slow"></div>
      </div>

      {/* Header */}
      <header className="relative z-10 p-6">
        <div className="flex items-center justify-between">
          <motion.div 
            className="flex items-center space-x-3"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="w-10 h-10 bg-gradient-to-r from-neon-blue to-neon-purple rounded-full flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-2xl font-bold glow-text">
              SomChat
            </h1>
          </motion.div>

          <div className="flex items-center space-x-4">
            {/* Language Selector */}
            <div className="flex items-center space-x-2 bg-slate-800/50 backdrop-blur-sm rounded-full p-1">
              {[
                { code: 'en', flag: '🇺🇸', name: t('language.english') },
                { code: 'so', flag: '🇸🇴', name: t('language.somali') },
                { code: 'am', flag: '🇪🇹', name: t('language.amharic') }
              ].map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => handleLanguageChange(lang.code)}
                  className={`p-2 rounded-full transition-all duration-300 ${
                    i18n.language === lang.code
                      ? 'bg-neon-blue/20 text-neon-blue'
                      : 'text-slate-400 hover:text-white hover:bg-slate-700/50'
                  }`}
                  title={lang.name}
                >
                  <span className="text-lg">{lang.flag}</span>
                </button>
              ))}
            </div>

            {/* Settings Button */}
            <motion.button
              onClick={() => setShowSettings(!showSettings)}
              className="p-3 bg-slate-800/50 backdrop-blur-sm rounded-full text-slate-300 hover:text-white hover:bg-slate-700/50 transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Settings className="w-5 h-5" />
            </motion.button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex-1 px-6 pb-6">
        <AnimatePresence mode="wait">
          {currentView === 'welcome' && (
            <motion.div
              key="welcome"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              <WelcomeScreen 
                onPersonaSelect={handlePersonaSelect}
                onStartChat={handleStartChat}
              />
            </motion.div>
          )}

          {currentView === 'chat' && (
            <motion.div
              key="chat"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              <ChatInterface 
                persona={persona}
                isConnected={isConnected}
                onSendMessage={sendMessage}
                onBackToWelcome={() => setCurrentView('welcome')}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Settings Panel */}
      <AnimatePresence>
        {showSettings && (
          <motion.div
            initial={{ opacity: 0, x: 300 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 300 }}
            transition={{ duration: 0.3 }}
            className="fixed top-0 right-0 h-full w-80 bg-slate-800/90 backdrop-blur-sm border-l border-slate-700/50 z-50"
          >
            <SettingsPanel 
              onClose={() => setShowSettings(false)}
              persona={persona}
              onPersonaUpdate={updatePersona}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Connection Status */}
      <motion.div
        className="fixed bottom-4 left-4 flex items-center space-x-2 bg-slate-800/80 backdrop-blur-sm rounded-full px-4 py-2 text-sm"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
      >
        <div className={`w-2 h-2 rounded-full ${isConnected ? 'bg-green-400' : 'bg-red-400'}`}></div>
        <span className="text-slate-300">
          {isConnected ? t('chat.online') : t('chat.offline')}
        </span>
      </motion.div>
    </div>
  );
}

export default App;
