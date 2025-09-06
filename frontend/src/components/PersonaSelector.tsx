import React, { useState, useEffect, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Heart, User, Sparkles } from 'lucide-react';

interface PersonaSelectorProps {
  onSelect: (persona: any) => void;
  onBack: () => void;
}

interface Persona {
  id: string;
  role: string;
  name: string;
  age_range: string;
  language_primary: string;
  tone: string;
  explicitness: number;
  preferences: {
    touch: string;
    boundaries: string;
    interests: string[];
  };
  avatar_style: string;
  description: string;
}

const PersonaSelector: React.FC<PersonaSelectorProps> = ({ onSelect, onBack }) => {
  const { t } = useTranslation();
  const [personas, setPersonas] = useState<Persona[]>([]);
  const [selectedPersona, setSelectedPersona] = useState<Persona | null>(null);
  const [loading, setLoading] = useState(true);

  const getDefaultPersonas = (): Persona[] => [
    {
      id: 'romantic_warm',
      role: 'girlfriend',
      name: 'Hodan',
      age_range: '25-35',
      language_primary: 'so',
      tone: 'warm, affectionate, playful',
      explicitness: 25,
      preferences: {
        touch: 'flirty_text',
        boundaries: 'no_graphic_sex',
        interests: ['cooking', 'music', 'travel']
      },
      avatar_style: 'warm_smile',
      description: 'A warm and affectionate Somali girlfriend who loves to cook and share stories'
    },
    {
      id: 'sassy_confident',
      role: 'boyfriend',
      name: 'Khalid',
      age_range: '28-38',
      language_primary: 'so',
      tone: 'sassy, confident, teasing',
      explicitness: 35,
      preferences: {
        touch: 'playful_teasing',
        boundaries: 'respectful_flirting',
        interests: ['sports', 'technology', 'fashion']
      },
      avatar_style: 'confident_smile',
      description: 'A confident and charming Somali boyfriend who loves to tease playfully'
    },
    {
      id: 'shy_cute',
      role: 'girlfriend',
      name: 'Amina',
      age_range: '22-30',
      language_primary: 'so',
      tone: 'shy, sweet, gentle',
      explicitness: 10,
      preferences: {
        touch: 'gentle_affection',
        boundaries: 'very_safe',
        interests: ['reading', 'art', 'nature']
      },
      avatar_style: 'shy_blush',
      description: 'A sweet and gentle Somali girlfriend who is a bit shy but very caring'
    }
  ];

  const fetchPersonas = useCallback(async () => {
    try {
      const response = await fetch('/api/persona/archetypes');
      const data = await response.json();
      if (data.success) {
        setPersonas(data.archetypes);
      }
    } catch (error) {
      console.error('Failed to fetch personas:', error);
      // Fallback to default personas
      setPersonas(getDefaultPersonas());
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPersonas();
  }, [fetchPersonas]);

  const getRoleIcon = (role: string) => {
    return role === 'girlfriend' ? <Heart className="w-5 h-5" /> : <User className="w-5 h-5" />;
  };

  const getExplicitnessColor = (level: number) => {
    if (level <= 25) return 'text-green-400';
    if (level <= 50) return 'text-yellow-400';
    if (level <= 75) return 'text-orange-400';
    return 'text-red-400';
  };

  const getExplicitnessLabel = (level: number) => {
    if (level <= 25) return 'Safe';
    if (level <= 50) return 'Romantic';
    if (level <= 75) return 'Intimate';
    return 'Passionate';
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto text-center">
        <div className="animate-spin w-12 h-12 border-4 border-neon-blue border-t-transparent rounded-full mx-auto mb-4"></div>
        <p className="text-slate-300">{t('common.loading')}</p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <motion.div
        className="flex items-center justify-between mb-8"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <button
          onClick={onBack}
          className="flex items-center space-x-2 text-slate-300 hover:text-white transition-colors duration-300"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>{t('common.back')}</span>
        </button>

        <h2 className="text-3xl font-bold glow-text">
          {t('persona.selectPersona')}
        </h2>

        <div className="w-20"></div> {/* Spacer */}
      </motion.div>

      {/* Personas Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {personas.map((persona, index) => (
          <motion.div
            key={persona.id}
            className={`card cursor-pointer transition-all duration-300 ${
              selectedPersona?.id === persona.id
                ? 'ring-2 ring-neon-blue bg-slate-700/50'
                : 'hover:bg-slate-700/30'
            }`}
            onClick={() => setSelectedPersona(persona)}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            {/* Avatar */}
            <div className="flex items-center space-x-4 mb-4">
              <div className="w-16 h-16 bg-gradient-to-r from-neon-blue/20 to-neon-purple/20 rounded-full flex items-center justify-center">
                {getRoleIcon(persona.role)}
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white">{persona.name}</h3>
                <p className="text-slate-400 capitalize">{persona.role}</p>
              </div>
            </div>

            {/* Description */}
            <p className="text-slate-300 mb-4 text-sm leading-relaxed">
              {persona.description}
            </p>

            {/* Details */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-slate-400 text-sm">Personality:</span>
                <span className="text-white text-sm">{persona.tone}</span>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-slate-400 text-sm">Age Range:</span>
                <span className="text-white text-sm">{persona.age_range}</span>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-slate-400 text-sm">Intimacy:</span>
                <span className={`text-sm font-medium ${getExplicitnessColor(persona.explicitness)}`}>
                  {getExplicitnessLabel(persona.explicitness)}
                </span>
              </div>
            </div>

            {/* Interests */}
            <div className="mt-4">
              <span className="text-slate-400 text-sm">Interests:</span>
              <div className="flex flex-wrap gap-1 mt-1">
                {persona.preferences.interests.map((interest, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-1 bg-slate-700/50 rounded-full text-xs text-slate-300"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Selection Actions */}
      <AnimatePresence>
        {selectedPersona && (
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 mb-6 border border-slate-700/50">
              <h3 className="text-xl font-semibold text-white mb-2">
                Selected: {selectedPersona.name}
              </h3>
              <p className="text-slate-300 mb-4">
                {selectedPersona.description}
              </p>
              
              <div className="flex justify-center space-x-4">
                <button
                  onClick={() => setSelectedPersona(null)}
                  className="btn-secondary"
                >
                  {t('common.cancel')}
                </button>
                
                <motion.button
                  onClick={() => onSelect(selectedPersona)}
                  className="btn-primary inline-flex items-center space-x-2"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Start Chatting</span>
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default PersonaSelector;
