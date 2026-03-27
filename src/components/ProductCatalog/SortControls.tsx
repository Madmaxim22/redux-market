type SortBy = 'name' | 'price' | 'rating'

type SortControlsProps = {
  sortBy: SortBy
  sortOrder: 'asc' | 'desc'
  selectedCategory: string
  selectedBrand: string
  searchQuery: string
  categories: string[]
  brands: string[]
  onSortByChange: (value: SortBy) => void
  onSortOrderToggle: () => void
  onCategoryChange: (value: string) => void
  onBrandChange: (value: string) => void
  onSearchQueryChange: (value: string) => void
}

export function SortControls({
  sortBy,
  sortOrder,
  selectedCategory,
  selectedBrand,
  searchQuery,
  categories,
  brands,
  onSortByChange,
  onSortOrderToggle,
  onCategoryChange,
  onBrandChange,
  onSearchQueryChange,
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
    </div>
  )
}
