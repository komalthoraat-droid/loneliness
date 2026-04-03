const express = require('express');
const auth = require('../middleware/auth');
const Emotion = require('../models/Emotion');
const User = require('../models/User');
const sentimentService = require('../services/sentimentService');
const predictionService = require('../services/predictionService');
const alertService = require('../services/alertService');
const router = express.Router();

// POST /api/emotion/checkin
router.post('/checkin', auth, async (req, res) => {
  try {
    const { score, note, method, emoji, language } = req.body;
    if (!score) return res.status(400).json({ message: 'Score is required' });

    const sentiment = sentimentService.analyze(note || '', language || 'en');

    const emotion = new Emotion({
      userId: req.user.id,
      score: parseInt(score),
      sentiment,
      method: method || 'text',
      note: note || '',
      emoji: emoji || '',
      language: language || 'en',
    });
    await emotion.save();

    // Update lastCheckIn on user
    await User.findByIdAndUpdate(req.user.id, { lastCheckIn: new Date() });

    // Recalculate risk
    const recent = await Emotion.find({ userId: req.user.id })
      .sort({ timestamp: -1 })
      .limit(14);
    const risk = predictionService.computeRisk(recent);
    await User.findByIdAndUpdate(req.user.id, { riskScore: risk });

    // Send alert if HIGH
    if (risk === 'high') {
      await alertService.sendAlertIfNeeded(req.user.id, risk);
    }

    res.status(201).json({ emotion, riskScore: risk });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// GET /api/emotion/history
router.get('/history', auth, async (req, res) => {
  try {
    const days = parseInt(req.query.days) || 30;
    const since = new Date();
    since.setDate(since.getDate() - days);
    const records = await Emotion.find({ userId: req.user.id, timestamp: { $gte: since } })
      .sort({ timestamp: 1 });
    res.json(records);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// GET /api/emotion/today
router.get('/today', auth, async (req, res) => {
  try {
    const start = new Date();
    start.setHours(0, 0, 0, 0);
    const record = await Emotion.findOne({ userId: req.user.id, timestamp: { $gte: start } })
      .sort({ timestamp: -1 });
    res.json(record || null);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
