const express = require('express');
const router = express.Router();
const { getPersonaArchetypes, createCustomPersona, updatePersona } = require('../services/personaService');

// GET /api/persona/archetypes - Get available persona archetypes
router.get('/archetypes', (req, res) => {
  try {
    const archetypes = getPersonaArchetypes();
    res.json({
      success: true,
      archetypes,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Get archetypes error:', error);
    res.status(500).json({ error: 'Failed to get persona archetypes' });
  }
});

// POST /api/persona/custom - Create custom persona
router.post('/custom', (req, res) => {
  try {
    const { name, role, tone, explicitness, language, preferences } = req.body;

    const customPersona = createCustomPersona({
      name,
      role,
      tone,
      explicitness,
      language,
      preferences
    });

    res.json({
      success: true,
      persona: customPersona,
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    console.error('Create persona error:', error);
    res.status(500).json({ error: 'Failed to create custom persona' });
  }
});

// PUT /api/persona/:id - Update persona
router.put('/:id', (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const updatedPersona = updatePersona(id, updates);

    res.json({
      success: true,
      persona: updatedPersona,
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    console.error('Update persona error:', error);
    res.status(500).json({ error: 'Failed to update persona' });
  }
});

module.exports = router;
