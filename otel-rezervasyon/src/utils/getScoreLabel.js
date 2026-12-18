export function getScoreLabel(score) {
  if (score >= 9) return 'Wonderful';
  if (score >= 8) return 'Very Good';
  if (score >= 7) return 'Good';
  return 'Pleasant';
}
