import { CATEGORIES } from '../../store/types'
import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addProduct, showNotification, clearNotification } from '../../store/action'
import { validateProductForm } from '../../store/validateProductForm'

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

export function ProductForm() {
  const dispatch = useDispatch()
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [ratingValue, setRatingValue] = useState(4)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (isSubmitting) {
      return
    }

    const form = e.currentTarget
    const formData = new FormData(form)
    const availableInput = form.elements.namedItem('available') as HTMLInputElement | null
    const name = String(formData.get('name') ?? '')
    const price = Number(formData.get('price') ?? 0)
    const originalPrice = Number(formData.get('originalPrice') ?? 0)
    const category = String(formData.get('category') ?? '')
    const brand = String(formData.get('brand') ?? '')
    const rating = Number(formData.get('rating') ?? 0)
    const reviewsCount = Number(formData.get('reviewsCount') ?? 0)
    const available = availableInput?.checked ?? false
    const description = String(formData.get('description') ?? '')
    const features = String(formData.get('features') ?? '')
      .split(',')
      .map((feature) => feature.trim())
      .filter(Boolean)  

    const errors = validateProductForm({
      name,
      price,
      originalPrice,
      brand,
      rating,
      description,
    })
    setErrors(errors)

    if (Object.keys(errors).length > 0) {
      return
    }

    setIsSubmitting(true)
    try {
      await new Promise((resolve) => setTimeout(resolve, 800))

      dispatch(addProduct({
        name,
        price,
        originalPrice,
        category,
        brand,
        rating,
        reviewsCount,
        available,
        description,
        features,
        isNew: true,
        hasDiscount: originalPrice > price,
      }))
      dispatch(showNotification('Товар успешно добавлен'))
      setTimeout(() => dispatch(clearNotification()), 2500)
      setErrors({})
      form.reset()
      setRatingValue(4)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className="form-section">
      <h1 className="page-title">Redux Market</h1>
      <form className="product-form" onSubmit={handleSubmit}>
        <input className="input" type="text" name="name" placeholder="Название товара" />
        {errors.name && <p className="form-error">{errors.name}</p>}
        <input className="input" type="number" name="price" placeholder="Текущая цена" min={1} />
        {errors.price && <p className="form-error">{errors.price}</p>}
        <input className="input" type="number" name="originalPrice" placeholder="Старая цена (если есть скидка)" min={1} />
        {errors.originalPrice && <p className="form-error">{errors.originalPrice}</p>}
        <select className="input" name="category">
          {CATEGORIES.map((category) => (
            <option key={category} value={category}>{category}</option>
          ))}
        </select>
        <input className="input" type="text" name="brand" placeholder="Бренд" />
        {errors.brand && <p className="form-error">{errors.brand}</p>}
        <div className="rating-control">
          <label htmlFor="rating" className="rating-control__label">
            Рейтинг: <strong>{ratingValue.toFixed(1)}</strong> {renderRatingStars(ratingValue)}
          </label>
          <input
            id="rating"
            className="input rating-slider"
            type="range"
            name="rating"
            min={1}
            max={5}
            step={0.1}
            value={ratingValue}
            onChange={(event) => setRatingValue(Number(event.target.value))}
          />
        </div>
        {errors.rating && <p className="form-error">{errors.rating}</p>}
        <input className="input" type="number" name="reviewsCount" placeholder="Количество отзывов" />
        <label className="checkbox-row">
          <input type="checkbox" name="available" />
          <span>В наличии</span>
        </label>
        <textarea className="input textarea" name="description" placeholder="Описание" />
        {errors.description && <p className="form-error">{errors.description}</p>}
        <input className="input" type="text" name="features" placeholder="Характеристики через запятую" />
        <button className="submit-btn" type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Добавление...' : 'Добавить товар'}
        </button>
      </form>
    </section>
  )
}