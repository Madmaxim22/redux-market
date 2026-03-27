type SortBy = 'name' | 'price' | 'rating'

type SortControlsProps = {
  sortBy: SortBy
  sortOrder: 'asc' | 'desc'
  selectedCategory: string
  selectedBrand: string
  categories: string[]
  brands: string[]
  onSortByChange: (value: SortBy) => void
  onSortOrderToggle: () => void
  onCategoryChange: (value: string) => void
  onBrandChange: (value: string) => void
}

export function SortControls({
  sortBy,
  sortOrder,
  selectedCategory,
  selectedBrand,
  categories,
  brands,
  onSortByChange,
  onSortOrderToggle,
  onCategoryChange,
  onBrandChange,
}: SortControlsProps) {
  return (
    <div className="sort-controls">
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
