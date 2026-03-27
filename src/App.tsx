import './App.css'
import { ProductForm } from './components/ProductForm/ProductForm'
import { ProductGrid } from './components/ProductCatalog/ProductGrid'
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
          <p className="counter">Показано товаров: {products.length}</p>
          <div className="sort-controls">
            <label>
              <span>Сортировка:</span>
              <select
                value={sortBy}
                onChange={(event) => dispatch(setSort(event.target.value as 'name' | 'price' | 'rating', sortOrder))}
              >
                <option value="name">По названию</option>
                <option value="price">По цене</option>
                <option value="rating">По рейтингу</option>
              </select>
            </label>
          </div>
        </div>

        {notification && <div className="notification">{notification}</div>}
        <ProductGrid products={products} />
      </section>
    </main>
  )
}

export default App
