import { createSelector } from 'reselect'
import type { RootState } from './types'

// Сортированный список товаров
export const selectSortedProducts = createSelector(
  [(state: RootState) => state.products.items,
   (state: RootState) => state.ui.sortBy,
   (state: RootState) => state.ui.sortOrder,
   (state: RootState) => state.ui.selectedCategory,
   (state: RootState) => state.ui.selectedBrand],
  (products, sortBy, sortOrder, selectedCategory, selectedBrand) => {
    const filtered = products.filter((product) => {
      const categoryMatches = selectedCategory === 'all' || product.category === selectedCategory
      const brandMatches = selectedBrand === 'all' || product.brand === selectedBrand
      return categoryMatches && brandMatches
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