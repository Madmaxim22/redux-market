import { useCallback } from 'react'
import { exportJsonFile } from '../utils/exportJsonFile'
import type { Product } from '../store/types'

type UseCatalogExportResult = {
  onExportCatalog: () => void
}

export function useCatalogExport(products: Product[]): UseCatalogExportResult {
  const onExportCatalog = useCallback(() => {
    const fileNameDate = new Date().toISOString().slice(0, 10)
    const fileName = `catalog-${fileNameDate}.json`
    exportJsonFile(products, fileName)
  }, [products])

  return { onExportCatalog }
}
