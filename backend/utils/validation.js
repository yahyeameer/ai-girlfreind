const Joi = require('joi');

// Chat request validation schema
const chatRequestSchema = Joi.object({
  message: Joi.string()
    .min(1)
    .max(2000)
    .required()
    .messages({
      'string.empty': 'Message cannot be empty',
      'string.min': 'Message must be at least 1 character',
      'string.max': 'Message cannot exceed 2000 characters'
    }),
  
  persona: Joi.object({
    id: Joi.string().required(),
    name: Joi.string().required(),
    role: Joi.string().valid('girlfriend', 'boyfriend').required(),
    tone: Joi.string().required(),
    explicitness: Joi.number().min(0).max(100).default(25)
  }).required(),
  
  userLocale: Joi.string()
    .valid('en', 'so', 'am')
    .default('en'),
  
  sessionId: Joi.string()
    .uuid()
    .optional(),
  
  explicitness: Joi.number()
    .min(0)
    .max(100)
    .default(25)
});

// Moderation request validation schema
const moderationRequestSchema = Joi.object({
  content: Joi.string()
    .min(1)
    .max(2000)
    .required(),
  
  explicitness: Joi.number()
    .min(0)
    .max(100)
    .default(0)
});

// Persona creation validation schema
const personaCreationSchema = Joi.object({
  name: Joi.string()
    .min(1)
    .max(50)
    .required(),
  
  role: Joi.string()
    .valid('girlfriend', 'boyfriend')
    .required(),
  
  tone: Joi.string()
    .min(1)
    .max(200)
    .required(),
  
  explicitness: Joi.number()
    .min(0)
    .max(100)
    .default(25),
  
  language: Joi.string()
    .valid('en', 'so', 'am')
    .default('en'),
  
  preferences: Joi.object({
    touch: Joi.string().optional(),
    boundaries: Joi.string().optional(),
    interests: Joi.array().items(Joi.string()).optional()
  }).optional()
});

// Persona update validation schema
const personaUpdateSchema = Joi.object({
  name: Joi.string()
    .min(1)
    .max(50)
    .optional(),
  
  role: Joi.string()
    .valid('girlfriend', 'boyfriend')
    .optional(),
  
  tone: Joi.string()
    .min(1)
    .max(200)
    .optional(),
  
  explicitness: Joi.number()
    .min(0)
    .max(100)
    .optional(),
  
  language: Joi.string()
    .valid('en', 'so', 'am')
    .optional(),
  
  preferences: Joi.object({
    touch: Joi.string().optional(),
    boundaries: Joi.string().optional(),
    interests: Joi.array().items(Joi.string()).optional()
  }).optional()
});

function validateChatRequest(data) {
  return chatRequestSchema.validate(data, { abortEarly: false });
}

function validateModerationRequest(data) {
  return moderationRequestSchema.validate(data, { abortEarly: false });
}

function validatePersonaCreation(data) {
  return personaCreationSchema.validate(data, { abortEarly: false });
}

function validatePersonaUpdate(data) {
  return personaUpdateSchema.validate(data, { abortEarly: false });
}

module.exports = {
  validateChatRequest,
  validateModerationRequest,
  validatePersonaCreation,
  validatePersonaUpdate
};
