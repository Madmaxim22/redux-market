export type ProductFormValues = {
  name: string
  price: number
  originalPrice: number
  brand: string
  rating: number
  description: string
}

export type ProductFormErrors = Record<string, string>

export function validateProductForm(values: ProductFormValues): ProductFormErrors {
  const errors: ProductFormErrors = {}

  const name = values.name.trim()
  const brand = values.brand.trim()

  // Название: обязательное, минимум 3 символа
  if (!name) {
    errors.name = 'Название обязательно'
  } else if (name.length < 3) {
    errors.name = 'Название должно содержать минимум 3 символа'
  }

  // Цена: обязательное, число больше 0
  if (values.price <= 0) {
    errors.price = 'Цена обязательна'
  }

  if (values.originalPrice && values.originalPrice <= values.price) {
    errors.originalPrice = 'Первоначальная цена должна быть больше текущей цены'
  }

  // Бренд: обязательное, минимум 2 символа
  if (!brand) {
    errors.brand = 'Бренд обязателен'
  } else if (brand.length < 2) {
    errors.brand = 'Бренд должен содержать минимум 2 символа'
  }

  // Рейтинг: от 1 до 5
  if (values.rating <= 0 || values.rating > 5) {
    errors.rating = 'Рейтинг обязателен'
  }

  const description = values.description.trim()
  if (!description) {
    errors.description = 'Описание обязательно'
  }

  return errors
}
