const mongoose = require('mongoose');

const caregiverSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }, // The senior
  caregiverUserId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }, // The caregiver
  relationship: { type: String, required: true },
  permissions: {
    viewMoodTrends: { type: Boolean, default: true },
    receiveAlerts: { type: Boolean, default: true },
    viewChatFrequency: { type: Boolean, default: true },
    viewChatLogs: { type: Boolean, default: false }, // Privacy: default false
  },
  status: { type: String, enum: ['pending', 'active', 'revoked'], default: 'pending' },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Caregiver', caregiverSchema);
