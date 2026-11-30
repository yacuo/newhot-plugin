/** Small formatting helpers shared by the feed widgets. */

export function formatCount(value: number): string {
  if (!Number.isFinite(value)) return '0'
  return Math.max(0, Math.trunc(value)).toLocaleString('en-US')
}

/** `2026-11-29` → `11月29日`; anything else is returned untouched. */
export function formatDate(value: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value)
  if (!match) return value

  return `${Number(match[2])}月${Number(match[3])}日`
}

/** `2026-11-29T15:35:20.993Z` → `2026-11-29`; used for the “更新至” line. */
export function formatDay(value: string): string {
  const day = value.slice(0, 10)
  return /^\d{4}-\d{2}-\d{2}$/.test(day) ? day : ''
}
