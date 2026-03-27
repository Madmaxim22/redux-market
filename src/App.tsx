import './App.css'
import { ProductForm } from './components/ProductForm/ProductForm'
import { ProductGrid } from './components/ProductCatalog/ProductGrid'
import { ProductStats } from './components/ProductCatalog/ProductStats'
import { SortControls } from './components/ProductCatalog/SortControls'
import { useDispatch, useSelector } from 'react-redux'
import type { RootState } from './store/types'
import { setFilters, setSearchQuery, setSort, setShowOnlyFavorites, toggleFavorite } from './store/action'
import { selectSortedProducts } from './store/selectors'

function App() {
  const dispatch = useDispatch()
  const products = useSelector(selectSortedProducts)
  const { sortBy, sortOrder, selectedCategory, selectedBrand, searchQuery, notification, favoriteProductIds, showOnlyFavorites } = useSelector((state: RootState) => state.ui)
  const allProducts = useSelector((state: RootState) => state.products.items)
  const categories = Array.from(new Set(allProducts.map((product) => product.category))).sort((a, b) => a.localeCompare(b))
  const brands = Array.from(new Set(allProducts.map((product) => product.brand))).sort((a, b) => a.localeCompare(b))

  return (
    <main className="app">
      <ProductForm />

      <section className="catalog-section">
        <div className="catalog-toolbar">
          <SortControls
            sortBy={sortBy}
            sortOrder={sortOrder}
            selectedCategory={selectedCategory}
            selectedBrand={selectedBrand}
            searchQuery={searchQuery}
            showOnlyFavorites={showOnlyFavorites}
            categories={categories}
            brands={brands}
            onSortByChange={(value) => dispatch(setSort(value, sortOrder))}
            onSortOrderToggle={() => dispatch(setSort(sortBy, sortOrder === 'asc' ? 'desc' : 'asc'))}
            onCategoryChange={(value) => dispatch(setFilters(value, selectedBrand))}
            onBrandChange={(value) => dispatch(setFilters(selectedCategory, value))}
            onSearchQueryChange={(value) => dispatch(setSearchQuery(value))}
            onShowOnlyFavoritesChange={(value) => dispatch(setShowOnlyFavorites(value))}
          />
          <ProductStats shownCount={products.length} />
        </div>

        {notification && <div className="notification">{notification}</div>}
        <ProductGrid
          products={products}
          favoriteProductIds={favoriteProductIds}
          onToggleFavorite={(id) => dispatch(toggleFavorite(id))}
        />
      </section>
    </main>
  )
}

export default App
