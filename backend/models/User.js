const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  passwordHash: { type: String, required: true },
  language: { type: String, default: 'en', enum: ['en', 'hi', 'mr', 'gu', 'hinglish'] },
  riskScore: { type: String, default: 'low', enum: ['low', 'medium', 'high'] },
  lastCheckIn: { type: Date },
  consentGiven: { type: Boolean, default: false },
  alertEnabled: { type: Boolean, default: true },
  reminderTime: { type: String, default: '20:00' },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('User', userSchema);
