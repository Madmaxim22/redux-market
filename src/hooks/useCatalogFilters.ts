import { useCallback, useMemo } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import type { SortBy } from '../store/action'
import { setFilters, setSearchQuery, setSort, setShowOnlyFavorites } from '../store/action'
import { selectBrands, selectCatalogFiltersState, selectCategories } from '../store/selectors'
import type { SortControlsProps } from '../components/ProductCatalog/SortControls'

type UseCatalogFiltersResult = {
  sortControlsProps: Omit<SortControlsProps, 'onExportCatalog'>
}

export function useCatalogFilters(): UseCatalogFiltersResult {
  const dispatch = useDispatch()
  const { sortBy, sortOrder, selectedCategory, selectedBrand, searchQuery, showOnlyFavorites } = useSelector(selectCatalogFiltersState)
  const categories = useSelector(selectCategories)
  const brands = useSelector(selectBrands)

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

  const sortControlsProps = useMemo<UseCatalogFiltersResult['sortControlsProps']>(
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
    ],
  )

  return { sortControlsProps }
}
