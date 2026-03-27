type RatingInputProps = {
  value: number
  onChange: (value: number) => void
}

function getStarFillPercent(rating: number, starIndex: number) {
  const fill = (rating - starIndex) * 100
  return Math.max(0, Math.min(100, fill))
}

function renderRatingStars(rating: number) {
  return (
    <span className="rating-stars" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((starIndex) => (
        <span key={starIndex} className="rating-stars__item">
          <span className="rating-stars__base">☆</span>
          <span
            className="rating-stars__fill"
            style={{ width: `${getStarFillPercent(rating, starIndex)}%` }}
          >
            ★
          </span>
        </span>
      ))}
    </span>
  )
}

export function RatingInput({ value, onChange }: RatingInputProps) {
  return (
    <div className="rating-control">
      <label htmlFor="rating" className="rating-control__label">
        Рейтинг: <strong>{value.toFixed(1)}</strong> {renderRatingStars(value)}
      </label>
      <input
        id="rating"
        className="input rating-slider"
        type="range"
        name="rating"
        min={1}
        max={5}
        step={0.1}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
      />
    </div>
  )
}
