const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })

export const formatPrice = (n: number) => (n === 0 ? 'Free' : money.format(n))
export const formatMoney = (n: number) => money.format(n)

function toDate(iso: string) {
  return new Date(iso + 'T12:00:00')
}

/** "Saturday, December 3, 2026" */
export function formatDate(iso: string, opts: Intl.DateTimeFormatOptions = { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }) {
  return new Intl.DateTimeFormat('en-US', opts).format(toDate(iso))
}

export const formatShortDate = (iso: string) => formatDate(iso, { weekday: 'short', month: 'short', day: 'numeric' })

/** "19:30" → "7:30pm", "19:00" → "7pm", "00:00" → "12am" */
export function formatTime(hhmm: string) {
  const [h, m] = hhmm.split(':').map(Number)
  const suffix = h >= 12 && h < 24 ? 'pm' : 'am'
  const hour = h % 12 === 0 ? 12 : h % 12
  return `${hour}${m ? ':' + String(m).padStart(2, '0') : ''}${suffix}`
}

export const formatRange = (start: string, end: string) => `${formatTime(start)} - ${formatTime(end)}`

export function dayParts(iso: string) {
  const d = toDate(iso)
  return {
    day: String(d.getDate()),
    month: new Intl.DateTimeFormat('en-US', { month: 'short' }).format(d),
    weekday: new Intl.DateTimeFormat('en-US', { weekday: 'short' }).format(d),
  }
}
