import { getStarFillPercent } from '../../utils/rating'

type RatingStarsProps = {
  rating: number
}

export function RatingStars({ rating }: RatingStarsProps) {
  return (
    <span className="rating-stars" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((starIndex) => (
        <span key={starIndex} className="rating-stars__item">
          <span className="rating-stars__base">☆</span>
          <span className="rating-stars__fill" style={{ width: `${getStarFillPercent(rating, starIndex)}%` }}>
            ★
          </span>
        </span>
      ))}
    </span>
  )
}
