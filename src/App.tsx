import './App.css'
import { ProductForm } from './components/ProductForm/ProductForm'
import { ProductGrid } from './components/ProductCatalog/ProductGrid'
import { ProductStats } from './components/ProductCatalog/ProductStats'
import { SortControls } from './components/ProductCatalog/SortControls'
import { useDispatch, useSelector } from 'react-redux'
import type { RootState } from './store/types'
import { setSort } from './store/action'
import { selectSortedProducts } from './store/selectors'

function App() {
  const dispatch = useDispatch()
  const products = useSelector(selectSortedProducts)
  const { sortBy, sortOrder, notification } = useSelector((state: RootState) => state.ui)

  return (
    <main className="app">
      <ProductForm />

      <section className="catalog-section">
        <div className="catalog-toolbar">
          <ProductStats shownCount={products.length} />
          <SortControls
            sortBy={sortBy}
            sortOrder={sortOrder}
            onSortByChange={(value) => dispatch(setSort(value, sortOrder))}
            onSortOrderToggle={() => dispatch(setSort(sortBy, sortOrder === 'asc' ? 'desc' : 'asc'))}
          />
        </div>

        {notification && <div className="notification">{notification}</div>}
        <ProductGrid products={products} />
      </section>
    </main>
  )
}

export default App
