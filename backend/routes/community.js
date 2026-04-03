const express = require('express');
const auth = require('../middleware/auth');
const router = express.Router();

const events = [
  { id: 1, name: 'Senior Yoga Group', time: 'Mon & Thu, 7:00 AM', location: 'Community Center', type: 'Fitness', lang: 'all' },
  { id: 2, name: 'Hindi Kitab Club', time: 'Every Saturday, 5 PM', location: 'Public Library', type: 'Culture', lang: 'hi' },
  { id: 3, name: 'Evening Walk Group', time: 'Daily, 6:00 PM', location: 'Nehru Garden', type: 'Social', lang: 'all' },
  { id: 4, name: 'Marathi Bhajan Mandal', time: 'Sundays, 6 PM', location: 'Shiv Mandir Hall', type: 'Spiritual', lang: 'mr' },
  { id: 5, name: 'Art & Craft Workshop', time: 'Fridays, 4 PM', location: 'Town Hall', type: 'Creative', lang: 'all' },
  { id: 6, name: 'Gujarati Samaj Diwas', time: '1st Sunday each month', location: 'Samaj Bhavan', type: 'Culture', lang: 'gu' },
  { id: 7, name: 'Online Tambola Night', time: 'Every Friday, 8 PM', location: 'Virtual (WhatsApp)', type: 'Social', lang: 'all' },
  { id: 8, name: 'Volunteering at Old Age Home', time: 'Sundays, 10 AM', location: 'Shanti Sadan', type: 'Volunteer', lang: 'all' },
];

// GET /api/community/events
router.get('/events', auth, async (req, res) => {
  try {
    const lang = req.query.lang || 'all';
    const filtered = events.filter(e => e.lang === 'all' || e.lang === lang);
    res.json(filtered);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
