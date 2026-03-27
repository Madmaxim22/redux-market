type SortBy = 'name' | 'price' | 'rating'

type SortControlsProps = {
  sortBy: SortBy
  sortOrder: 'asc' | 'desc'
  onSortByChange: (value: SortBy) => void
}

export function SortControls({ sortBy, sortOrder, onSortByChange }: SortControlsProps) {
  return (
    <div className="sort-controls">
      <label>
        <span>Сортировка:</span>
        <select
          value={sortBy}
          onChange={(event) => onSortByChange(event.target.value as SortBy)}
          aria-label="Сортировка каталога"
        >
          <option value="name">По названию ({sortOrder === 'asc' ? 'А-Я' : 'Я-А'})</option>
          <option value="price">По цене ({sortOrder === 'asc' ? 'Дешевле' : 'Дороже'})</option>
          <option value="rating">По рейтингу ({sortOrder === 'asc' ? 'Ниже' : 'Выше'})</option>
        </select>
      </label>
    </div>
  )
}
