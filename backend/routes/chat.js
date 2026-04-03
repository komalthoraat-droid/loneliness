const express = require('express');
const auth = require('../middleware/auth');
const aiService = require('../services/aiService');
const router = express.Router();

// POST /api/chat/message
router.post('/message', auth, async (req, res) => {
  try {
    const { message, language, history, mode } = req.body;
    if (!message) return res.status(400).json({ message: 'Message is required' });

    const reply = await aiService.chat(message, language || 'en', history || [], mode || 'companion');
    res.json({ reply });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
