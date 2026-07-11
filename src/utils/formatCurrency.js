export function formatINR(value) {
  if (!Number.isFinite(value)) return '—'
  const sign = value < 0 ? '-' : ''
  const rounded = Math.round(Math.abs(value))
  return `${sign}₹${rounded.toLocaleString('en-IN')}`
}

export function formatPercent(value, decimals = 2) {
  if (!Number.isFinite(value)) return '—'
  return `${value.toFixed(decimals)}%`
}
