type FeatureInputProps = {
  value: string
  features: string[]
  onValueChange: (value: string) => void
  onAdd: () => void
  onRemove: (index: number) => void
}

export function FeatureInput({
  value,
  features,
  onValueChange,
  onAdd,
  onRemove,
}: FeatureInputProps) {
  return (
    <div className="feature-control">
      <label className="feature-control__label" htmlFor="feature-input">
        Особенности
      </label>
      <div className="feature-control__row">
        <input
          id="feature-input"
          className="input"
          type="text"
          value={value}
          onChange={(event) => onValueChange(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter') {
              event.preventDefault()
              onAdd()
            }
          }}
          placeholder="Введите особенность и нажмите Enter"
        />
        <button type="button" className="feature-control__add-btn" onClick={onAdd}>
          Добавить
        </button>
      </div>
      {features.length > 0 && (
        <div className="feature-tags" aria-label="Список особенностей">
          {features.map((feature, index) => (
            <button
              key={`${feature}-${index}`}
              type="button"
              className="feature-tag"
              onClick={() => onRemove(index)}
            >
              {feature} <span aria-hidden="true">x</span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
