const express = require('express');
const auth = require('../middleware/auth');
const Caregiver = require('../models/Caregiver');
const Emotion = require('../models/Emotion');
const User = require('../models/User');
const router = express.Router();

// GET /api/caregiver/seniors - List seniors managed by this caregiver
router.get('/seniors', auth, async (req, res) => {
  try {
    const seniors = await Caregiver.find({ caregiverUserId: req.user.id, status: 'active' })
      .populate('userId', 'name language riskScore lastCheckIn');
    res.json(seniors);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// GET /api/caregiver/trends/:seniorId - Get mood trends for a senior
router.get('/trends/:seniorId', auth, async (req, res) => {
  try {
    const link = await Caregiver.findOne({ 
      caregiverUserId: req.user.id, 
      userId: req.params.seniorId,
      status: 'active'
    });
    if (!link || !link.permissions.viewMoodTrends) {
      return res.status(403).json({ message: 'Access denied' });
    }

    const since = new Date();
    since.setDate(since.getDate() - 30);
    const emotions = await Emotion.find({ 
      userId: req.params.seniorId, 
      timestamp: { $gte: since } 
    }).sort({ timestamp: 1 });

    res.json(emotions);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
