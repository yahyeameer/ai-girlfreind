const express = require('express');
const router = express.Router();
const { generateChatResponse } = require('../services/geminiService');
const { moderateContent } = require('../services/moderationService');
const { validateChatRequest } = require('../utils/validation');

// POST /api/chat - Send a message and get AI response
router.post('/', async (req, res) => {
  try {
    // Validate request
    const { error, value } = validateChatRequest(req.body);
    if (error) {
      return res.status(400).json({ error: error.details[0].message });
    }

    const { message, persona, userLocale, sessionId, explicitness } = value;

    // Moderate content first
    const moderationResult = await moderateContent(message, explicitness);
    if (moderationResult.blocked) {
      return res.status(400).json({
        error: 'Content blocked',
        reason: moderationResult.reason,
        alternatives: moderationResult.alternatives
      });
    }

    // Generate AI response
    const response = await generateChatResponse({
      message,
      persona,
      userLocale,
      sessionId,
      explicitness,
      moderationResult
    });

    res.json({
      success: true,
      response: response.text,
      persona: response.persona,
      timestamp: new Date().toISOString(),
      sessionId
    });

  } catch (error) {
    console.error('Chat error:', error);
    res.status(500).json({ 
      error: 'Failed to generate response',
      message: process.env.NODE_ENV === 'development' ? error.message : 'Something went wrong'
    });
  }
});

// POST /api/chat/stream - Stream chat response
router.post('/stream', async (req, res) => {
  try {
    const { error, value } = validateChatRequest(req.body);
    if (error) {
      return res.status(400).json({ error: error.details[0].message });
    }

    const { message, persona, userLocale, sessionId, explicitness } = value;

    // Moderate content
    const moderationResult = await moderateContent(message, explicitness);
    if (moderationResult.blocked) {
      return res.status(400).json({
        error: 'Content blocked',
        reason: moderationResult.reason,
        alternatives: moderationResult.alternatives
      });
    }

    // Set up Server-Sent Events
    res.writeHead(200, {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      'Connection': 'keep-alive',
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Headers': 'Cache-Control'
    });

    // Generate streaming response
    await generateStreamingResponse({
      message,
      persona,
      userLocale,
      sessionId,
      explicitness,
      moderationResult,
      res
    });

  } catch (error) {
    console.error('Streaming chat error:', error);
    res.status(500).json({ error: 'Failed to stream response' });
  }
});

module.exports = router;
