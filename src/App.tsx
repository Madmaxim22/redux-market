import './App.css'
import { ProductForm } from './components/ProductForm/ProductForm'
import { ProductGrid } from './components/ProductCatalog/ProductGrid'
import { ProductStats } from './components/ProductCatalog/ProductStats'
import { SortControls } from './components/ProductCatalog/SortControls'
import { useCatalogControls } from './hooks/useCatalogControls'

function App() {
  const { products, notification, favoriteProductIds, onToggleFavorite, sortControlsProps } = useCatalogControls()

  return (
    <main className="app">
      <ProductForm />

      <section className="catalog-section">
        <div className="catalog-toolbar">
          <SortControls {...sortControlsProps} />
          <ProductStats shownCount={products.length} />
        </div>

        {notification && <div className="notification">{notification}</div>}
        <ProductGrid
          products={products}
          favoriteProductIds={favoriteProductIds}
          onToggleFavorite={onToggleFavorite}
        />
      </section>
    </main>
  )
}

export default App
