const { v4: uuidv4 } = require('uuid');

// Default persona archetypes
const defaultArchetypes = [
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
  },
  {
    id: 'romantic_amharic',
    role: 'boyfriend',
    name: 'Dawit',
    age_range: '26-36',
    language_primary: 'am',
    tone: 'romantic, poetic, caring',
    explicitness: 30,
    preferences: {
      touch: 'romantic_poetry',
      boundaries: 'tasteful_romance',
      interests: ['poetry', 'music', 'philosophy']
    },
    avatar_style: 'romantic_gaze',
    description: 'A romantic and poetic Amharic-speaking boyfriend who loves deep conversations'
  },
  {
    id: 'playful_english',
    role: 'girlfriend',
    name: 'Sarah',
    age_range: '24-32',
    language_primary: 'en',
    tone: 'playful, energetic, fun-loving',
    explicitness: 40,
    preferences: {
      touch: 'playful_banter',
      boundaries: 'fun_flirting',
      interests: ['dancing', 'comedy', 'adventure']
    },
    avatar_style: 'playful_wink',
    description: 'A fun and energetic English-speaking girlfriend who loves to laugh and play'
  }
];

// In-memory storage for custom personas (in production, use a database)
const customPersonas = new Map();

function getPersonaArchetypes() {
  return defaultArchetypes.map(archetype => ({
    ...archetype,
    isCustom: false
  }));
}

function createCustomPersona({ name, role, tone, explicitness, language, preferences }) {
  const id = `custom_${uuidv4()}`;
  
  const customPersona = {
    id,
    role: role || 'girlfriend',
    name: name || 'Custom',
    age_range: '25-35',
    language_primary: language || 'en',
    tone: tone || 'friendly, caring',
    explicitness: Math.max(0, Math.min(100, explicitness || 25)),
    preferences: {
      touch: 'friendly_conversation',
      boundaries: 'respectful',
      interests: ['general'],
      ...preferences
    },
    avatar_style: 'default',
    description: `A custom ${role} persona created by the user`,
    isCustom: true,
    createdAt: new Date().toISOString()
  };

  customPersonas.set(id, customPersona);
  return customPersona;
}

function updatePersona(id, updates) {
  // Check if it's a default archetype
  const defaultArchetype = defaultArchetypes.find(arch => arch.id === id);
  if (defaultArchetype) {
    // For default archetypes, create a custom copy
    const customId = `custom_${uuidv4()}`;
    const customPersona = {
      ...defaultArchetype,
      id: customId,
      ...updates,
      isCustom: true,
      createdAt: new Date().toISOString()
    };
    customPersonas.set(customId, customPersona);
    return customPersona;
  }

  // Update existing custom persona
  const existingPersona = customPersonas.get(id);
  if (!existingPersona) {
    throw new Error('Persona not found');
  }

  const updatedPersona = {
    ...existingPersona,
    ...updates,
    updatedAt: new Date().toISOString()
  };

  customPersonas.set(id, updatedPersona);
  return updatedPersona;
}

function getPersonaById(id) {
  // Check default archetypes first
  const defaultArchetype = defaultArchetypes.find(arch => arch.id === id);
  if (defaultArchetype) {
    return defaultArchetype;
  }

  // Check custom personas
  return customPersonas.get(id);
}

function getAllPersonas() {
  const defaultPersonas = defaultArchetypes.map(arch => ({ ...arch, isCustom: false }));
  const customPersonasList = Array.from(customPersonas.values());
  
  return [...defaultPersonas, ...customPersonasList];
}

function deleteCustomPersona(id) {
  if (customPersonas.has(id)) {
    customPersonas.delete(id);
    return true;
  }
  return false;
}

module.exports = {
  getPersonaArchetypes,
  createCustomPersona,
  updatePersona,
  getPersonaById,
  getAllPersonas,
  deleteCustomPersona
};
