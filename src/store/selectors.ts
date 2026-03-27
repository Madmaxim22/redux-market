import { createSelector } from 'reselect'
import type { RootState } from './types'

export const selectAllProducts = (state: RootState) => state.products.items

export const selectCatalogFiltersState = createSelector(
  [
    (state: RootState) => state.ui.sortBy,
    (state: RootState) => state.ui.sortOrder,
    (state: RootState) => state.ui.selectedCategory,
    (state: RootState) => state.ui.selectedBrand,
    (state: RootState) => state.ui.searchQuery,
    (state: RootState) => state.ui.showOnlyFavorites,
  ],
  (sortBy, sortOrder, selectedCategory, selectedBrand, searchQuery, showOnlyFavorites) => ({
    sortBy,
    sortOrder,
    selectedCategory,
    selectedBrand,
    searchQuery,
    showOnlyFavorites,
  }),
)

export const selectCatalogViewState = createSelector(
  [
    (state: RootState) => state.ui.notification,
    (state: RootState) => state.ui.favoriteProductIds,
  ],
  (notification, favoriteProductIds) => ({
    notification,
    favoriteProductIds,
  }),
)

export const selectCategories = createSelector([selectAllProducts], (products) =>
  Array.from(new Set(products.map((product) => product.category))).sort((a, b) => a.localeCompare(b)),
)

export const selectBrands = createSelector([selectAllProducts], (products) =>
  Array.from(new Set(products.map((product) => product.brand))).sort((a, b) => a.localeCompare(b)),
)

// Сортированный список товаров
export const selectSortedProducts = createSelector(
  [selectAllProducts,
   (state: RootState) => state.ui.sortBy,
   (state: RootState) => state.ui.sortOrder,
   (state: RootState) => state.ui.selectedCategory,
   (state: RootState) => state.ui.selectedBrand,
   (state: RootState) => state.ui.searchQuery,
   (state: RootState) => state.ui.favoriteProductIds,
   (state: RootState) => state.ui.showOnlyFavorites],
  (products, sortBy, sortOrder, selectedCategory, selectedBrand, searchQuery, favoriteProductIds, showOnlyFavorites) => {
    const normalizedQuery = searchQuery.trim().toLowerCase()
    const filtered = products.filter((product) => {
      const categoryMatches = selectedCategory === 'all' || product.category === selectedCategory
      const brandMatches = selectedBrand === 'all' || product.brand === selectedBrand
      const favoriteMatches = !showOnlyFavorites || favoriteProductIds.includes(product.id)
      const searchMatches =
        normalizedQuery.length === 0 ||
        product.name.toLowerCase().includes(normalizedQuery) ||
        product.brand.toLowerCase().includes(normalizedQuery)

      return categoryMatches && brandMatches && favoriteMatches && searchMatches
    })

    const sorted = [...filtered].sort((a, b) => {
      let comparison = 0;
      switch (sortBy) {
        case 'name': comparison = a.name.localeCompare(b.name); break;
        case 'price': comparison = a.price - b.price; break;
        case 'rating': comparison = a.rating - b.rating; break;
      }
      return sortOrder === 'desc' ? -comparison : comparison;
    });
    return sorted;
  }
);

// СТАТИСТИКА ПО ТОВАРАМ
export const selectProductStats = createSelector(
  [(state: RootState) => state.products.items],
  (products) => ({
    total: products.length,
    available: products.filter(p => p.available).length,
    withDiscount: products.filter(p => p.hasDiscount).length,
    avgRating: products.reduce((sum, p) => sum + p.rating, 0) / products.length || 0
  })
);