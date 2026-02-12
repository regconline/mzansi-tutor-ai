export function calculateMastery(score: number) {
  if (score >= 80) return "Advanced";
  if (score >= 65) return "Proficient";
  if (score >= 45) return "Developing";
  return "Beginner";
}
