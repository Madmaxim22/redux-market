import type { Product } from '../../store/types'

type ProductCardProps = {
  product: Product
}

function getDiscountPercent(price: number, originalPrice?: number) {
  if (!originalPrice || originalPrice <= price) {
    return null
  }

  return Math.round(((originalPrice - price) / originalPrice) * 100)
}

export function ProductCard({ product }: ProductCardProps) {
  const discountPercent = getDiscountPercent(product.price, product.originalPrice)
  const hasDiscount = Boolean(discountPercent)
  const isOutOfStock = !product.available

  return (
    <article className="product-card">
      <div className="product-card__media">
        <div className="product-card__badges">
          {product.isNew && <span className="badge badge--new">Новинка</span>}
          {hasDiscount && <span className="badge badge--discount">Скидка</span>}
          {isOutOfStock && <span className="badge badge--out">Нет в наличии</span>}
        </div>
        <div className="product-card__placeholder" aria-hidden="true">
          <span>Фото</span>
        </div>
      </div>

      <div className="product-card__body">
        <h3 className="product-card__title">{product.name}</h3>

        <div className="product-card__price">
          <span className="product-card__current-price">{product.price.toLocaleString('ru-RU')} ₽</span>
          {hasDiscount && product.originalPrice && (
            <>
              <span className="product-card__old-price">{product.originalPrice.toLocaleString('ru-RU')} ₽</span>
              <span className="product-card__discount">-{discountPercent}%</span>
            </>
          )}
        </div>

        <div className="product-card__meta">
          <span>Рейтинг: {product.rating.toFixed(1)}</span>
          <span className={isOutOfStock ? 'status status--out' : 'status status--in'}>
            {isOutOfStock ? 'Нет в наличии' : 'В наличии'}
          </span>
        </div>
      </div>
    </article>
  )
}
