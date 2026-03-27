export function getStarFillPercent(rating: number, starIndex: number) {
  const fill = (rating - starIndex) * 100
  return Math.max(0, Math.min(100, fill))
}
