import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Heart, Sparkles, ArrowRight, Users } from 'lucide-react';
import PersonaSelector from './PersonaSelector';

interface WelcomeScreenProps {
  onPersonaSelect: (persona: any) => void;
  onStartChat: () => void;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onPersonaSelect, onStartChat }) => {
  const { t } = useTranslation();
  const [showPersonaSelector, setShowPersonaSelector] = useState(false);

  const handleGetStarted = () => {
    setShowPersonaSelector(true);
  };

  const handlePersonaSelect = (persona: any) => {
    onPersonaSelect(persona);
    setShowPersonaSelector(false);
  };

  if (showPersonaSelector) {
    return (
      <PersonaSelector 
        onSelect={handlePersonaSelect}
        onBack={() => setShowPersonaSelector(false)}
      />
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Hero Section */}
      <motion.div
        className="text-center mb-12"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <motion.div
          className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-neon-blue to-neon-purple rounded-full mb-6"
          animate={{ 
            rotate: [0, 360],
            scale: [1, 1.1, 1]
          }}
          transition={{ 
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <Heart className="w-10 h-10 text-white" />
        </motion.div>

        <h1 className="text-5xl md:text-6xl font-bold mb-6 glow-text">
          {t('welcome.title')}
        </h1>
        
        <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto leading-relaxed">
          {t('welcome.subtitle')}
        </p>

        <motion.button
          onClick={handleGetStarted}
          className="btn-primary text-lg px-8 py-4 inline-flex items-center space-x-3"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <span>{t('welcome.getStarted')}</span>
          <ArrowRight className="w-5 h-5" />
        </motion.button>
      </motion.div>

      {/* Features Grid */}
      <motion.div
        className="grid md:grid-cols-3 gap-8 mb-12"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.8 }}
      >
        {[
          {
            icon: <Users className="w-8 h-8" />,
            title: "Multiple Languages",
            description: "Chat in Somali, Amharic, or English"
          },
          {
            icon: <Heart className="w-8 h-8" />,
            title: "Customizable Companions",
            description: "Choose from various personality types"
          },
          {
            icon: <Sparkles className="w-8 h-8" />,
            title: "AI-Powered Conversations",
            description: "Intelligent and engaging responses"
          }
        ].map((feature, index) => (
          <motion.div
            key={index}
            className="card text-center group hover:scale-105 transition-all duration-300"
            whileHover={{ y: -5 }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 + index * 0.1 }}
          >
            <div className="w-16 h-16 bg-gradient-to-r from-neon-blue/20 to-neon-purple/20 rounded-full flex items-center justify-center mx-auto mb-4 text-neon-blue group-hover:scale-110 transition-transform duration-300">
              {feature.icon}
            </div>
            <h3 className="text-xl font-semibold mb-3 text-white">
              {feature.title}
            </h3>
            <p className="text-slate-400">
              {feature.description}
            </p>
          </motion.div>
        ))}
      </motion.div>

      {/* Language Selection */}
      <motion.div
        className="text-center"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
      >
        <h3 className="text-2xl font-semibold mb-6 text-white">
          {t('welcome.chooseLanguage')}
        </h3>
        
        <div className="flex justify-center space-x-4">
          {[
            { code: 'en', flag: '🇺🇸', name: t('language.english') },
            { code: 'so', flag: '🇸🇴', name: t('language.somali') },
            { code: 'am', flag: '🇪🇹', name: t('language.amharic') }
          ].map((lang) => (
            <motion.button
              key={lang.code}
              className="flex flex-col items-center space-y-2 p-4 bg-slate-800/30 backdrop-blur-sm rounded-xl border border-slate-700/50 hover:border-neon-blue/50 transition-all duration-300 group"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="text-3xl">{lang.flag}</span>
              <span className="text-sm text-slate-300 group-hover:text-white">
                {lang.name}
              </span>
            </motion.button>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default WelcomeScreen;
