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
  const [featureInput, setFeatureInput] = useState('')
  const [features, setFeatures] = useState<string[]>([])
  const [imagePreview, setImagePreview] = useState('')
  const [imageName, setImageName] = useState('')

  const readFileAsDataUrl = (file: File): Promise<string> => (
    new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.onload = () => resolve(String(reader.result ?? ''))
      reader.onerror = () => reject(new Error('Не удалось прочитать изображение'))
      reader.readAsDataURL(file)
    })
  )

  const addFeature = () => {
    const trimmed = featureInput.trim()
    if (!trimmed) {
      return
    }

    setFeatures((prev) => {
      if (prev.includes(trimmed)) {
        return prev
      }
      return [...prev, trimmed]
    })
    setFeatureInput('')
  }

  const removeFeature = (indexToRemove: number) => {
    setFeatures((prev) => prev.filter((_, index) => index !== indexToRemove))
  }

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
    const imageFile = formData.get('image') as File | null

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
      const imageUrl = imageFile && imageFile.size > 0 ? await readFileAsDataUrl(imageFile) : undefined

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
        imageUrl,
        features,
        isNew: true,
        hasDiscount: originalPrice > price,
      }))
      dispatch(showNotification('Товар успешно добавлен'))
      setTimeout(() => dispatch(clearNotification()), 2500)
      setErrors({})
      form.reset()
      setRatingValue(4)
      setFeatureInput('')
      setFeatures([])
      setImagePreview('')
      setImageName('')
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
        <input className="input" type="number" name="price" placeholder="Цена" min={1} step="0.01" />
        {errors.price && <p className="form-error">{errors.price}</p>}
        <input className="input" type="number" name="originalPrice" placeholder="Первоначальная цена (опционально)" min={1} step="0.01" />
        {errors.originalPrice && <p className="form-error">{errors.originalPrice}</p>}
        <select className="input" name="category">
          {CATEGORIES.map((category) => (
            <option key={category} value={category}>{category}</option>
          ))}
        </select>
        <input className="input" type="text" name="brand" placeholder="Бренд"  />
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
        <input className="input" type="number" name="reviewsCount" placeholder="Количество отзывов" min={0} step={1} defaultValue={0} />
        <label className="checkbox-row">
          <input type="checkbox" name="available" />
          <span>В наличии</span>
        </label>
        <textarea className="input textarea" name="description" placeholder="Описание" />
        {errors.description && <p className="form-error">{errors.description}</p>}
        <div className="image-upload">
          <label className="image-upload__label">Изображение товара</label>
          <input
            id="image-input"
            className="image-upload__input"
            type="file"
            name="image"
            accept="image/*"
            onChange={(event) => {
              const file = event.target.files?.[0]
              if (!file) {
                setImagePreview('')
                setImageName('')
                return
              }
              setImageName(file.name)
              void readFileAsDataUrl(file).then(setImagePreview).catch(() => setImagePreview(''))
            }}
          />
          <label className="image-upload__field" htmlFor="image-input">
            {imageName || 'Нажмите, чтобы выбрать изображение'}
          </label>
          {imagePreview && (
            <img className="image-upload__preview" src={imagePreview} alt="Предпросмотр товара" />
          )}
        </div>
        <div className="feature-control">
          <label className="feature-control__label" htmlFor="feature-input">Особенности</label>
          <div className="feature-control__row">
            <input
              id="feature-input"
              className="input"
              type="text"
              value={featureInput}
              onChange={(event) => setFeatureInput(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === 'Enter') {
                  event.preventDefault()
                  addFeature()
                }
              }}
              placeholder="Введите особенность и нажмите Enter"
            />
            <button type="button" className="feature-control__add-btn" onClick={addFeature}>
              Добавить
            </button>
          </div>
          {features.length > 0 && (
            <div className="feature-tags" aria-label="Список особенностей">
              {features.map((feature, index) => (
                <button
                  key={`${feature}-${index}`}
                  type="button"
                  className="feature-tag"
                  onClick={() => removeFeature(index)}
                >
                  {feature} <span aria-hidden="true">x</span>
                </button>
              ))}
            </div>
          )}
        </div>
        <button className="submit-btn" type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Добавление...' : 'Добавить товар'}
        </button>
      </form>
    </section>
  )
}