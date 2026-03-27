import { useCallback, useMemo } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import type { SortBy } from '../store/action'
import { setFilters, setSearchQuery, setSort, setShowOnlyFavorites, toggleFavorite } from '../store/action'
import { selectSortedProducts } from '../store/selectors'
import type { RootState } from '../store/types'
import type { SortControlsProps } from '../components/ProductCatalog/SortControls'

type UseCatalogControlsResult = {
  products: ReturnType<typeof selectSortedProducts>
  notification: RootState['ui']['notification']
  favoriteProductIds: RootState['ui']['favoriteProductIds']
  onToggleFavorite: (id: string) => void
  sortControlsProps: SortControlsProps
}

export function useCatalogControls(): UseCatalogControlsResult {
  const dispatch = useDispatch()
  const products = useSelector(selectSortedProducts)
  const allProducts = useSelector((state: RootState) => state.products.items)
  const {
    sortBy,
    sortOrder,
    selectedCategory,
    selectedBrand,
    searchQuery,
    notification,
    favoriteProductIds,
    showOnlyFavorites,
  } = useSelector((state: RootState) => state.ui)

  const categories = useMemo(
    () => Array.from(new Set(allProducts.map((product) => product.category))).sort((a, b) => a.localeCompare(b)),
    [allProducts],
  )
  const brands = useMemo(
    () => Array.from(new Set(allProducts.map((product) => product.brand))).sort((a, b) => a.localeCompare(b)),
    [allProducts],
  )

  const onSortByChange = useCallback(
    (value: SortBy) => {
      dispatch(setSort(value, sortOrder))
    },
    [dispatch, sortOrder],
  )
  const onSortOrderToggle = useCallback(() => {
    dispatch(setSort(sortBy, sortOrder === 'asc' ? 'desc' : 'asc'))
  }, [dispatch, sortBy, sortOrder])
  const onCategoryChange = useCallback(
    (value: string) => {
      dispatch(setFilters(value, selectedBrand))
    },
    [dispatch, selectedBrand],
  )
  const onBrandChange = useCallback(
    (value: string) => {
      dispatch(setFilters(selectedCategory, value))
    },
    [dispatch, selectedCategory],
  )
  const onSearchQueryChange = useCallback(
    (value: string) => {
      dispatch(setSearchQuery(value))
    },
    [dispatch],
  )
  const onShowOnlyFavoritesChange = useCallback(
    (value: boolean) => {
      dispatch(setShowOnlyFavorites(value))
    },
    [dispatch],
  )
  const onToggleFavorite = useCallback(
    (id: string) => {
      dispatch(toggleFavorite(id))
    },
    [dispatch],
  )
  const onExportCatalog = useCallback(() => {
    const fileNameDate = new Date().toISOString().slice(0, 10)
    const fileName = `catalog-${fileNameDate}.json`
    const json = JSON.stringify(products, null, 2)
    const blob = new Blob([json], { type: 'application/json;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = fileName
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }, [products])

  const sortControlsProps = useMemo<SortControlsProps>(
    () => ({
      sortBy,
      sortOrder,
      selectedCategory,
      selectedBrand,
      searchQuery,
      showOnlyFavorites,
      categories,
      brands,
      onSortByChange,
      onSortOrderToggle,
      onCategoryChange,
      onBrandChange,
      onSearchQueryChange,
      onShowOnlyFavoritesChange,
      onExportCatalog,
    }),
    [
      sortBy,
      sortOrder,
      selectedCategory,
      selectedBrand,
      searchQuery,
      showOnlyFavorites,
      categories,
      brands,
      onSortByChange,
      onSortOrderToggle,
      onCategoryChange,
      onBrandChange,
      onSearchQueryChange,
      onShowOnlyFavoritesChange,
      onExportCatalog,
    ],
  )

  return {
    products,
    notification,
    favoriteProductIds,
    onToggleFavorite,
    sortControlsProps,
  }
}
