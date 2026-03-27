import { useRef, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  addFeature as addFeatureAction,
  addProduct,
  clearForm,
  clearNotification,
  removeFeature as removeFeatureAction,
  setFormField,
  setSubmitting,
  showNotification,
  validateForm,
} from '../../store/action'
import { CATEGORIES } from '../../store/types'
import type { RootState } from '../../store/types'
import { validateProductForm } from '../../store/validateProductForm'
import { RatingInput } from './RatingInput'
import { FeatureInput } from './FeatureInput'

export function ProductForm() {
  const dispatch = useDispatch()
  const formState = useSelector((state: RootState) => state.form)
  
  const [featureInput, setFeatureInput] = useState('')
  const [imagePreview, setImagePreview] = useState('')
  const [imageName, setImageName] = useState('')
  const [imageFile, setImageFile] = useState<File | null>(null)
  const imageInputRef = useRef<HTMLInputElement | null>(null)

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

    if (formState.features.includes(trimmed)) {
      return
    }

    dispatch(addFeatureAction(trimmed))
    setFeatureInput('')
  }

  const removeFeature = (indexToRemove: number) => {
    dispatch(removeFeatureAction(indexToRemove))
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (formState.isSubmitting) {
      return
    }

    dispatch(validateForm())
    const hasValidationErrors = Object.keys(
      validateProductForm({
        name: formState.name,
        price: formState.price,
        originalPrice: formState.originalPrice,
        brand: formState.brand,
        rating: formState.rating,
        description: formState.description,
      }),
    ).length > 0
    if (hasValidationErrors) {
      return
    }

    dispatch(setSubmitting(true))
    try {
      await new Promise((resolve) => setTimeout(resolve, 800))
      const imageUrl = imageFile && imageFile.size > 0 ? await readFileAsDataUrl(imageFile) : undefined

      dispatch(addProduct({
        name: formState.name,
        price: formState.price,
        originalPrice: formState.originalPrice,
        category: formState.category,
        brand: formState.brand,
        rating: formState.rating,
        reviewsCount: formState.reviewsCount,
        available: formState.available,
        description: formState.description,
        imageUrl,
        features: formState.features,
        isNew: formState.isNew,
        hasDiscount: formState.originalPrice > formState.price,
      }))
      dispatch(showNotification('Товар успешно добавлен'))
      setTimeout(() => dispatch(clearNotification()), 2500)
      dispatch(clearForm())
      setFeatureInput('')
      setImagePreview('')
      setImageName('')
      setImageFile(null)
      if (imageInputRef.current) {
        imageInputRef.current.value = ''
      }
    } finally {
      dispatch(setSubmitting(false))
    }
  }

  return (
    <section className="form-section">
      <h1 className="page-title">Redux Market</h1>
      <form className="product-form" onSubmit={handleSubmit}>
        <input
          className="input"
          type="text"
          name="name"
          placeholder="Название товара"
          value={formState.name}
          onChange={(event) => dispatch(setFormField('name', event.target.value))}
        />
        {formState.errors.name && <p className="form-error">{formState.errors.name}</p>}
        <input
          className="input"
          type="number"
          name="price"
          placeholder="Цена"
          min={1}
          step="0.01"
          value={formState.price}
          onChange={(event) => dispatch(setFormField('price', Number(event.target.value) || 0))}
        />
        {formState.errors.price && <p className="form-error">{formState.errors.price}</p>}
        <input
          className="input"
          type="number"
          name="originalPrice"
          placeholder="Первоначальная цена (опционально)"
          min={1}
          step="0.01"
          value={formState.originalPrice}
          onChange={(event) => dispatch(setFormField('originalPrice', Number(event.target.value) || 0))}
        />
        {formState.errors.originalPrice && <p className="form-error">{formState.errors.originalPrice}</p>}
        <select
          className="input"
          name="category"
          value={formState.category}
          onChange={(event) => dispatch(setFormField('category', event.target.value))}
        >
          {CATEGORIES.map((category) => (
            <option key={category} value={category}>{category}</option>
          ))}
        </select>
        <input
          className="input"
          type="text"
          name="brand"
          placeholder="Бренд"
          value={formState.brand}
          onChange={(event) => dispatch(setFormField('brand', event.target.value))}
        />
        {formState.errors.brand && <p className="form-error">{formState.errors.brand}</p>}
        <RatingInput
          value={formState.rating}
          onChange={(value) => dispatch(setFormField('rating', value))}
        />
        {formState.errors.rating && <p className="form-error">{formState.errors.rating}</p>}
        <input
          className="input"
          type="number"
          name="reviewsCount"
          placeholder="Количество отзывов"
          min={0}
          step={1}
          value={formState.reviewsCount}
          onChange={(event) => dispatch(setFormField('reviewsCount', Number(event.target.value) || 0))}
        />
        <label className="checkbox-row">
          <input
            type="checkbox"
            name="available"
            checked={formState.available}
            onChange={(event) => dispatch(setFormField('available', event.target.checked))}
          />
          <span>В наличии</span>
        </label>
        <textarea
          className="input textarea"
          name="description"
          placeholder="Описание"
          value={formState.description}
          onChange={(event) => dispatch(setFormField('description', event.target.value))}
        />
        {formState.errors.description && <p className="form-error">{formState.errors.description}</p>}
        <div className="image-upload">
          <label className="image-upload__label">Изображение товара</label>
          <input
            ref={imageInputRef}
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
                setImageFile(null)
                return
              }
              setImageFile(file)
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
        <FeatureInput
          value={featureInput}
          features={formState.features}
          onValueChange={setFeatureInput}
          onAdd={addFeature}
          onRemove={removeFeature}
        />
        <button className="submit-btn" type="submit" disabled={formState.isSubmitting}>
          {formState.isSubmitting ? 'Добавление...' : 'Добавить товар'}
        </button>
      </form>
    </section>
  )
}