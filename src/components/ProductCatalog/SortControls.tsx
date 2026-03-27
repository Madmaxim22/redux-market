import type { SortBy, SortOrder } from '../../store/action'

export type SortControlsProps = {
  sortBy: SortBy
  sortOrder: SortOrder
  selectedCategory: string
  selectedBrand: string
  searchQuery: string
  showOnlyFavorites: boolean
  categories: string[]
  brands: string[]
  onSortByChange: (value: SortBy) => void
  onSortOrderToggle: () => void
  onCategoryChange: (value: string) => void
  onBrandChange: (value: string) => void
  onSearchQueryChange: (value: string) => void
  onShowOnlyFavoritesChange: (value: boolean) => void
  onExportCatalog: () => void
}

export function SortControls({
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
}: SortControlsProps) {
  return (
    <div className="sort-controls">
      <label className="sort-controls__search">
        <span>Поиск:</span>
        <input
          type="search"
          value={searchQuery}
          onChange={(event) => onSearchQueryChange(event.target.value)}
          placeholder="Название или бренд"
          aria-label="Поиск товаров"
        />
      </label>
      <label>
        <span>Категория:</span>
        <select
          value={selectedCategory}
          onChange={(event) => onCategoryChange(event.target.value)}
          aria-label="Фильтр по категории"
        >
          <option value="all">Все категории</option>
          {categories.map((category) => (
            <option key={category} value={category}>{category}</option>
          ))}
        </select>
      </label>
      <label>
        <span>Бренд:</span>
        <select
          value={selectedBrand}
          onChange={(event) => onBrandChange(event.target.value)}
          aria-label="Фильтр по бренду"
        >
          <option value="all">Все бренды</option>
          {brands.map((brand) => (
            <option key={brand} value={brand}>{brand}</option>
          ))}
        </select>
      </label>
      <label>
        <input
          type="checkbox"
          checked={showOnlyFavorites}
          onChange={(event) => onShowOnlyFavoritesChange(event.target.checked)}
          aria-label="Показать только избранные"
        />
        <span>Только избранные</span>
      </label>
      <label>
        <span>Сортировка:</span>
        <select
          value={sortBy}
          onChange={(event) => onSortByChange(event.target.value as SortBy)}
          aria-label="Сортировка каталога"
        >
          <option value="name">По названию</option>
          <option value="price">По цене</option>
          <option value="rating">По рейтингу</option>
        </select>
      </label>
      <button type="button" className="sort-order-btn" onClick={onSortOrderToggle} aria-label="Переключить порядок сортировки">
        {sortOrder === 'asc' ? '↑' : '↓'}
      </button>
      <button type="button" className="export-json-btn" onClick={onExportCatalog} aria-label="Экспорт каталога в JSON">
        Экспорт JSON
      </button>
    </div>
  )
}
