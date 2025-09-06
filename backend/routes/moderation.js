const express = require('express');
const router = express.Router();
const { moderateContent } = require('../services/moderationService');

// POST /api/moderation - Check content moderation
router.post('/', async (req, res) => {
  try {
    const { content, explicitness = 0 } = req.body;

    if (!content) {
      return res.status(400).json({ error: 'Content is required' });
    }

    const result = await moderateContent(content, explicitness);

    res.json({
      success: true,
      blocked: result.blocked,
      reason: result.reason,
      alternatives: result.alternatives,
      confidence: result.confidence,
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    console.error('Moderation error:', error);
    res.status(500).json({ 
      error: 'Failed to moderate content',
      message: process.env.NODE_ENV === 'development' ? error.message : 'Something went wrong'
    });
  }
});

module.exports = router;
