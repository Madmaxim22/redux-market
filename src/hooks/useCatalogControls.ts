import { useCallback, useMemo } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { toggleFavorite } from '../store/action'
import { useCatalogExport } from './useCatalogExport'
import { useCatalogFilters } from './useCatalogFilters'
import { selectCatalogViewState, selectSortedProducts } from '../store/selectors'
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
  const { notification, favoriteProductIds } = useSelector(selectCatalogViewState)
  const { sortControlsProps: filterControlsProps } = useCatalogFilters()
  const { onExportCatalog } = useCatalogExport(products)
  const onToggleFavorite = useCallback(
    (id: string) => {
      dispatch(toggleFavorite(id))
    },
    [dispatch],
  )

  const sortControlsProps = useMemo<SortControlsProps>(
    () => ({
      ...filterControlsProps,
      onExportCatalog,
    }),
    [
      filterControlsProps,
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
