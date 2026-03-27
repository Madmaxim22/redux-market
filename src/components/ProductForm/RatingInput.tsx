import { RatingStars } from '../UI/RatingStars'

type RatingInputProps = {
  value: number
  onChange: (value: number) => void
}

export function RatingInput({ value, onChange }: RatingInputProps) {
  return (
    <div className="rating-control">
      <label htmlFor="rating" className="rating-control__label">
        Рейтинг: <strong>{value.toFixed(1)}</strong> <RatingStars rating={value} />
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
