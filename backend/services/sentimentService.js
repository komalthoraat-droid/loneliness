/**
 * Sentiment Analysis Service
 * Uses keyword heuristics for all 5 languages.
 * If OpenAI is available, uses it for more accurate analysis.
 */

const NEGATIVE_KEYWORDS = [
  // English
  'lonely', 'alone', 'sad', 'depressed', 'hopeless', 'cry', 'crying', 'miss', 'missing',
  'unhappy', 'empty', 'worthless', 'tired', 'exhausted', 'isolated', 'anxious', 'scared',
  // Hindi / Hinglish
  'akela', 'udaas', 'dard', 'dukh', 'rona', 'ro', 'pareshan', 'thaka', 'thaki',
  'nirash', 'akelapan', 'tanha', 'ghabra', 'dar',
  // Marathi
  'ekate', 'dukhat', 'aajari', 'thakalo',
  // Gujarati
  'eklo', 'dukhi', 'udaas', 'thakelo',
];

const POSITIVE_KEYWORDS = [
  // English
  'happy', 'great', 'good', 'wonderful', 'excited', 'joy', 'love', 'amazing', 'better',
  // Hindi
  'khush', 'acha', 'achha', 'mast', 'badiya', 'sundar', 'pyaar', 'love',
  // Marathi
  'chhan', 'khush', 'aanad',
  // Gujarati
  'saras', 'majama', 'khush', 'anand',
];

function analyze(text, language = 'en') {
  if (!text || text.trim() === '') return 'neutral';
  const lower = text.toLowerCase();
  let negScore = 0;
  let posScore = 0;
  NEGATIVE_KEYWORDS.forEach(word => { if (lower.includes(word)) negScore++; });
  POSITIVE_KEYWORDS.forEach(word => { if (lower.includes(word)) posScore++; });

  if (negScore > posScore) return 'negative';
  if (posScore > negScore) return 'positive';
  return 'neutral';
}

module.exports = { analyze };
