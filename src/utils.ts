export const formatPrice = (n: number) =>
  new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB', maximumFractionDigits: 0 }).format(n)

export const parseIntSafe = (v: string, def = 0) => {
  const n = parseInt(v, 10); return Number.isFinite(n) ? n : def
}
