const express = require('express');
const auth = require('../middleware/auth');
const Emotion = require('../models/Emotion');
const User = require('../models/User');
const predictionService = require('../services/predictionService');
const router = express.Router();

// GET /api/prediction/score
router.get('/score', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    const recent = await Emotion.find({ userId: req.user.id })
      .sort({ timestamp: -1 })
      .limit(14);
    const risk = predictionService.computeRisk(recent, user);
    await User.findByIdAndUpdate(req.user.id, { riskScore: risk });
    const details = predictionService.getDetails(recent, user);
    res.json({ risk, details });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
