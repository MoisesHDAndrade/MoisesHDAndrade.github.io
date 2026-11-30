const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

function parse(ym) {
  const [y, m] = ym.split('-').map(Number)
  return { y, m }
}

/** '2024-04' -> 'Apr 2024' */
export function formatMonth(ym) {
  if (!ym) return 'Present'
  const { y, m } = parse(ym)
  return `${MONTHS[m - 1]} ${y}`
}

/** Inclusive month count between start and end (or today), e.g. '2 yrs 7 mos'. */
export function formatDuration(start, end, now = new Date()) {
  const s = parse(start)
  const e = end ? parse(end) : { y: now.getFullYear(), m: now.getMonth() + 1 }
  const total = (e.y - s.y) * 12 + (e.m - s.m) + 1
  const years = Math.floor(total / 12)
  const months = total % 12
  const parts = []
  if (years) parts.push(`${years} yr${years > 1 ? 's' : ''}`)
  if (months) parts.push(`${months} mo${months > 1 ? 's' : ''}`)
  return parts.join(' ') || '1 mo'
}
