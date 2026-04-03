const express = require('express');
const auth = require('../middleware/auth');
const router = express.Router();

const suggestions = {
  positive: [
    { id: 1, icon: '📞', title: 'Call a Friend', desc: 'Spread the joy! Reach out to someone you care about.', action: 'call' },
    { id: 2, icon: '🚶', title: 'Go for a Walk', desc: 'Fresh air can boost your mood even more.', action: 'outside' },
    { id: 3, icon: '🎵', title: 'Play Music', desc: 'Share a playlist with someone special.', action: 'music' },
    { id: 4, icon: '📖', title: 'Read Something', desc: 'A good book can be wonderful company.', action: 'read' },
  ],
  neutral: [
    { id: 5, icon: '🧘', title: 'Take a Mindful Break', desc: 'A 5-minute meditation can help you center.', action: 'meditate' },
    { id: 6, icon: '🎬', title: 'Watch Something Uplifting', desc: 'A light comedy or documentary might brighten things.', action: 'watch' },
    { id: 7, icon: '✍️', title: 'Write Your Thoughts', desc: 'Journaling helps process emotions.', action: 'journal' },
    { id: 8, icon: '🍵', title: 'Make Yourself Tea', desc: 'Simple self-care goes a long way.', action: 'selfcare' },
  ],
  negative: [
    { id: 9, icon: '💬', title: 'Talk to AI Saathi', desc: 'Koi bhi waqt mein baat karo, hum yahan hain.', action: 'chat' },
    { id: 10, icon: '📞', title: 'Call a Loved One', desc: 'Apne kisi priy se baat karo abhi.', action: 'call' },
    { id: 11, icon: '🌅', title: 'Step Outside', desc: 'Even 5 minutes outside helps reset the mind.', action: 'outside' },
    { id: 12, icon: '🛁', title: 'Take Care of Yourself', desc: 'A warm bath or shower can help soothe.', action: 'selfcare' },
  ],
};

// GET /api/suggestions?mood=negative
router.get('/', auth, async (req, res) => {
  try {
    const mood = req.query.mood || 'neutral';
    const key = ['positive', 'neutral', 'negative'].includes(mood) ? mood : 'neutral';
    res.json(suggestions[key]);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
