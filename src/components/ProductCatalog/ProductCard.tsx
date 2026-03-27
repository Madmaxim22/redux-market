import type { Product } from '../../store/types'

type ProductCardProps = {
  product: Product
  isFavorite: boolean
  onToggleFavorite: (id: string) => void
}

function getDiscountPercent(price: number, originalPrice?: number) {
  if (!originalPrice || originalPrice <= price) {
    return null
  }

  return Math.round(((originalPrice - price) / originalPrice) * 100)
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

export function ProductCard({ product, isFavorite, onToggleFavorite }: ProductCardProps) {
  const discountPercent = getDiscountPercent(product.price, product.originalPrice)
  const hasDiscount = Boolean(discountPercent)
  const isOutOfStock = !product.available

  return (
    <article className="product-card">
      <div className="product-card__media">
        <button
          type="button"
          className={`favorite-btn${isFavorite ? ' favorite-btn--active' : ''}`}
          onClick={() => onToggleFavorite(product.id)}
          aria-label={isFavorite ? 'Убрать из избранного' : 'Добавить в избранное'}
          title={isFavorite ? 'Убрать из избранного' : 'Добавить в избранное'}
        >
          {isFavorite ? '♥' : '♡'}
        </button>
        <div className="product-card__badges">
          {product.isNew && <span className="badge badge--new">Новинка</span>}
          {hasDiscount && <span className="badge badge--discount">Скидка</span>}
          {isOutOfStock && <span className="badge badge--out">Нет в наличии</span>}
        </div>
        {product.imageUrl ? (
          <img className="product-card__image" src={product.imageUrl} alt={product.name} loading="lazy" />
        ) : (
          <div className="product-card__placeholder" aria-hidden="true">
            <span>Фото</span>
          </div>
        )}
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
          <span className="product-card__rating" aria-label={`Рейтинг ${product.rating.toFixed(1)} из 5`}>
            {renderRatingStars(product.rating)} {product.rating.toFixed(1)}
          </span>
          <span className={isOutOfStock ? 'status status--out' : 'status status--in'}>
            {isOutOfStock ? 'Нет в наличии' : 'В наличии'}
          </span>
        </div>
      </div>
    </article>
  )
}
