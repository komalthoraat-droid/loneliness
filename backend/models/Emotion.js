const mongoose = require('mongoose');

const emotionSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  score: { type: Number, min: 1, max: 10, required: true }, // 1=very bad, 10=great
  intensity: { type: Number, min: 1, max: 10, default: 5 }, // how strong is the emotion
  sentiment: { type: String, enum: ['positive', 'neutral', 'negative'], default: 'neutral' },
  method: { type: String, enum: ['text', 'emoji', 'voice'], default: 'text' },
  voiceNoteUrl: { type: String, default: '' },
  note: { type: String, default: '' },
  language: { type: String, default: 'en' },
  emoji: { type: String, default: '' },
  timestamp: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Emotion', emotionSchema);
