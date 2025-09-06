import { useState, useEffect, useCallback } from 'react';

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

interface UsePersonaReturn {
  persona: Persona | null;
  updatePersona: (persona: Persona) => void;
  clearPersona: () => void;
  isLoading: boolean;
}

export const usePersona = (): UsePersonaReturn => {
  const [persona, setPersona] = useState<Persona | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Load persona from localStorage on mount
  useEffect(() => {
    const loadPersona = () => {
      try {
        const savedPersona = localStorage.getItem('somchat-persona');
        if (savedPersona) {
          setPersona(JSON.parse(savedPersona));
        }
      } catch (error) {
        console.error('Failed to load persona from localStorage:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadPersona();
  }, []);

  const updatePersona = useCallback((newPersona: Persona) => {
    try {
      setPersona(newPersona);
      localStorage.setItem('somchat-persona', JSON.stringify(newPersona));
    } catch (error) {
      console.error('Failed to save persona to localStorage:', error);
    }
  }, []);

  const clearPersona = useCallback(() => {
    setPersona(null);
    localStorage.removeItem('somchat-persona');
  }, []);

  return {
    persona,
    updatePersona,
    clearPersona,
    isLoading
  };
};
