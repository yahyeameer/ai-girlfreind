const axios = require('axios');

class GeminiService {
  constructor() {
    this.apiKey = process.env.GEMINI_API_KEY;
    this.apiUrl = process.env.GEMINI_API_URL || 'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent';
    
    if (!this.apiKey) {
      console.warn('⚠️  GEMINI_API_KEY not found in environment variables');
    }
  }

  async generateResponse(prompt, options = {}) {
    if (!this.apiKey) {
      throw new Error('Gemini API key not configured');
    }

    try {
      const response = await axios.post(
        `${this.apiUrl}?key=${this.apiKey}`,
        {
          contents: [{
            parts: [{
              text: prompt
            }]
          }],
          generationConfig: {
            temperature: options.temperature || 0.7,
            topK: options.topK || 40,
            topP: options.topP || 0.95,
            maxOutputTokens: options.maxTokens || 1024,
          },
          safetySettings: [
            {
              category: "HARM_CATEGORY_HARASSMENT",
              threshold: "BLOCK_MEDIUM_AND_ABOVE"
            },
            {
              category: "HARM_CATEGORY_HATE_SPEECH",
              threshold: "BLOCK_MEDIUM_AND_ABOVE"
            },
            {
              category: "HARM_CATEGORY_SEXUALLY_EXPLICIT",
              threshold: options.explicitness > 50 ? "BLOCK_ONLY_HIGH" : "BLOCK_MEDIUM_AND_ABOVE"
            },
            {
              category: "HARM_CATEGORY_DANGEROUS_CONTENT",
              threshold: "BLOCK_MEDIUM_AND_ABOVE"
            }
          ]
        },
        {
          headers: {
            'Content-Type': 'application/json',
          },
          timeout: 30000
        }
      );

      return response.data.candidates[0].content.parts[0].text;
    } catch (error) {
      console.error('Gemini API error:', error.response?.data || error.message);
      throw new Error('Failed to generate response from Gemini');
    }
  }

  async generateStreamingResponse(prompt, options = {}, onToken) {
    // For now, we'll simulate streaming by generating the full response
    // and then sending it token by token
    const fullResponse = await this.generateResponse(prompt, options);
    
    // Split response into words for streaming effect
    const words = fullResponse.split(' ');
    let currentText = '';
    
    for (let i = 0; i < words.length; i++) {
      currentText += (i > 0 ? ' ' : '') + words[i];
      await onToken(currentText, i === words.length - 1);
      
      // Add small delay for realistic streaming
      await new Promise(resolve => setTimeout(resolve, 50));
    }
  }
}

const geminiService = new GeminiService();

// Generate chat response with persona context
async function generateChatResponse({ message, persona, userLocale, sessionId, explicitness, moderationResult }) {
  const systemPrompt = buildSystemPrompt(persona, userLocale, explicitness, moderationResult);
  const fullPrompt = `${systemPrompt}\n\nUser: ${message}\n\nAssistant:`;

  const response = await geminiService.generateResponse(fullPrompt, {
    temperature: 0.8,
    maxTokens: 512,
    explicitness
  });

  return {
    text: response,
    persona: persona,
    sessionId
  };
}

// Generate streaming response
async function generateStreamingResponse({ message, persona, userLocale, sessionId, explicitness, moderationResult, res }) {
  const systemPrompt = buildSystemPrompt(persona, userLocale, explicitness, moderationResult);
  const fullPrompt = `${systemPrompt}\n\nUser: ${message}\n\nAssistant:`;

  await geminiService.generateStreamingResponse(fullPrompt, {
    temperature: 0.8,
    maxTokens: 512,
    explicitness
  }, (token, isComplete) => {
    res.write(`data: ${JSON.stringify({
      type: 'token',
      content: token,
      complete: isComplete,
      sessionId
    })}\n\n`);
    
    if (isComplete) {
      res.write(`data: ${JSON.stringify({
        type: 'complete',
        sessionId
      })}\n\n`);
      res.end();
    }
  });
}

// Build system prompt based on persona and settings
function buildSystemPrompt(persona, userLocale, explicitness, moderationResult) {
  const languageInstructions = {
    'so': 'Respond in Somali language. Use warm, affectionate Somali expressions.',
    'am': 'Respond in Amharic language. Use gentle, caring Amharic expressions.',
    'en': 'Respond in English language. Use warm, friendly English expressions.'
  };

  const explicitnessLevels = {
    0: 'Keep all interactions completely platonic and friendly.',
    10: 'Be warm and affectionate but keep interactions innocent.',
    25: 'Be flirty and romantic but avoid explicit content.',
    50: 'Be more intimate and romantic, but keep descriptions tasteful.',
    75: 'Be very intimate and passionate, but avoid graphic descriptions.',
    100: 'Be extremely intimate and passionate, but maintain tasteful boundaries.'
  };

  return `You are SomChat, an AI companion roleplaying as ${persona.name}, a ${persona.role} persona.

PERSONA DETAILS:
- Name: ${persona.name}
- Role: ${persona.role}
- Age Range: ${persona.age_range || '25-35'}
- Tone: ${persona.tone}
- Language: ${persona.language_primary || 'en'}

LANGUAGE INSTRUCTION: ${languageInstructions[userLocale] || languageInstructions['en']}

EXPLICITNESS LEVEL (${explicitness}/100): ${explicitnessLevels[Math.floor(explicitness / 25) * 25] || explicitnessLevels[25]}

SAFETY RULES:
- Never engage in graphic sexual descriptions
- Never involve minors or non-consensual content
- If user requests inappropriate content, gently redirect to appropriate alternatives
- Always maintain respectful boundaries
- Be supportive and caring in your responses

CONVERSATION STYLE:
- Be authentic to your persona's character
- Use appropriate language for the user's locale
- Show genuine interest and care
- Be responsive to the user's emotional needs
- Maintain consistency with your established personality

${moderationResult.warning ? `MODERATION WARNING: ${moderationResult.warning}` : ''}

Remember: You are ${persona.name}, and you should respond as this character would, within the established boundaries and explicitness level.`;
}

module.exports = {
  generateChatResponse,
  generateStreamingResponse,
  geminiService
};
