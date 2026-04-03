require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

const app = express();

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors({ origin: '*' }));
app.use(express.json({ limit: '10mb' }));

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/emotion', require('./routes/emotion'));
app.use('/api/chat', require('./routes/chat'));
app.use('/api/prediction', require('./routes/prediction'));
app.use('/api/contacts', require('./routes/contacts'));
app.use('/api/suggestions', require('./routes/suggestions'));
app.use('/api/community', require('./routes/community'));
app.use('/api/caregiver', require('./routes/caregiver'));

// Health check
app.get('/api/health', (req, res) => res.json({ status: 'ok', app: 'Saathi', version: '1.0.0' }));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Saathi backend running on port ${PORT}`));
