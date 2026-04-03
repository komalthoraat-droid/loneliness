/**
 * Loneliness Prediction Service
 * Computes risk score (low / medium / high) from recent emotion history.
 *
 * Factors:
 * 1. Average emotional score (1-10)
 * 2. Negative sentiment streak
 * 3. Missed check-ins (days with no entry)
 * 4. Time since last check-in
 */

function computeRisk(recentEmotions, user) {
  if (!recentEmotions || recentEmotions.length === 0) {
    // No data — assume medium if user has been registered > 3 days
    return 'medium';
  }

  let score = 0; // 0-100, higher = more at risk

  // Factor 1: Average emotion score (1-10, lower=worse)
  const avgScore = recentEmotions.reduce((s, e) => s + e.score, 0) / recentEmotions.length;
  if (avgScore < 4) score += 40;
  else if (avgScore < 6) score += 20;
  else if (avgScore < 7) score += 10;

  // Factor 2: Negative sentiment streak
  let negStreak = 0;
  for (const e of recentEmotions) {
    if (e.sentiment === 'negative') negStreak++;
    else break;
  }
  score += Math.min(negStreak * 8, 30);

  // Factor 3: Missed check-ins (14 days window, expect at least 7)
  const daysCovered = new Set(
    recentEmotions.map(e => new Date(e.timestamp).toDateString())
  ).size;
  const missedDays = 14 - daysCovered;
  if (missedDays > 10) score += 25;
  else if (missedDays > 6) score += 15;
  else if (missedDays > 3) score += 8;

  // Factor 4: Days since last check-in
  if (user && user.lastCheckIn) {
    const daysSince = (Date.now() - new Date(user.lastCheckIn)) / (1000 * 60 * 60 * 24);
    if (daysSince > 5) score += 20;
    else if (daysSince > 2) score += 10;
  }

  if (score >= 55) return 'high';
  if (score >= 25) return 'medium';
  return 'low';
}

function getDetails(recentEmotions, user) {
  if (!recentEmotions || recentEmotions.length === 0) {
    return { avgScore: null, negStreak: 0, daysCovered: 0, missedDays: 14 };
  }
  const avgScore = +(recentEmotions.reduce((s, e) => s + e.score, 0) / recentEmotions.length).toFixed(1);
  let negStreak = 0;
  for (const e of recentEmotions) {
    if (e.sentiment === 'negative') negStreak++;
    else break;
  }
  const daysCovered = new Set(recentEmotions.map(e => new Date(e.timestamp).toDateString())).size;
  const missedDays = Math.max(0, 14 - daysCovered);
  return { avgScore, negStreak, daysCovered, missedDays };
}

module.exports = { computeRisk, getDetails };
