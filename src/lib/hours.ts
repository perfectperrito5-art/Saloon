import { HOURS } from '../data'
import { formatTime } from './format'

const minutes = (hhmm: string) => {
  const [h, m] = hhmm.split(':').map(Number)
  return h * 60 + m
}

/** Whether the bar is open at `now`, and the next change. */
export function openState(now = new Date()) {
  const mins = now.getHours() * 60 + now.getMinutes()
  const today = HOURS[now.getDay()]
  const yesterday = HOURS[(now.getDay() + 6) % 7]
  // Still open from last night's late close?
  if (yesterday.open && yesterday.close && minutes(yesterday.close) < minutes(yesterday.open) && mins < minutes(yesterday.close)) {
    return { open: true, label: `Open now until ${formatTime(yesterday.close)}` }
  }
  if (today.open && today.close) {
    const o = minutes(today.open)
    const c = minutes(today.close)
    const crosses = c <= o
    if (mins >= o && (crosses || mins < c)) return { open: true, label: `Open now until ${formatTime(today.close)}` }
    if (mins < o) return { open: false, label: `Closed now. Opens today at ${formatTime(today.open)}` }
  }
  for (let i = 1; i <= 7; i++) {
    const d = HOURS[(now.getDay() + i) % 7]
    if (d.open) return { open: false, label: `Closed now. Opens ${i === 1 ? 'tomorrow' : d.day} at ${formatTime(d.open)}` }
  }
  return { open: false, label: 'Closed' }
}

export const hoursLabel = (open: string | null, close: string | null) =>
  open && close ? `${formatTime(open)} - ${formatTime(close)}` : 'Closed'
