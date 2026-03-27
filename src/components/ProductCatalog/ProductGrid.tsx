import type { Product } from '../../store/types'
import { ProductCard } from './ProductCard'

type ProductGridProps = {
  products: Product[]
  favoriteProductIds: string[]
  onToggleFavorite: (id: string) => void
}

export function ProductGrid({ products, favoriteProductIds, onToggleFavorite }: ProductGridProps) {
  if (!products.length) {
    return <p className="empty-state">Пока нет товаров. Добавьте первый товар через форму выше.</p>
  }

  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          isFavorite={favoriteProductIds.includes(product.id)}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </div>
  )
}
