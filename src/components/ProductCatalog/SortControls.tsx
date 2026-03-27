type SortBy = 'name' | 'price' | 'rating'

type SortControlsProps = {
  sortBy: SortBy
  sortOrder: 'asc' | 'desc'
  onSortByChange: (value: SortBy) => void
  onSortOrderToggle: () => void
}

export function SortControls({ sortBy, sortOrder, onSortByChange, onSortOrderToggle }: SortControlsProps) {
  return (
    <div className="sort-controls">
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
