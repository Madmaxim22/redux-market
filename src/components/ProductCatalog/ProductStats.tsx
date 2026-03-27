type ProductStatsProps = {
  shownCount: number
}

export function ProductStats({ shownCount }: ProductStatsProps) {
  return <p className="counter">Показано товаров: {shownCount}</p>
}
