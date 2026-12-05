import { RESERVATION, isoDate } from '../data'
import { isOpenOn } from '../shared/validation'

/** Today, or the next day the bar is open. */
export function firstOpenDate(now = new Date()) {
  const d = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 12)
  for (let i = 0; i < 7 && !isOpenOn(d); i++) d.setDate(d.getDate() + 1)
  return isoDate(d)
}

export function maxBookDate(now = new Date()) {
  const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + RESERVATION.windowDays, 12)
  return isoDate(d)
}

export const todayIso = () => isoDate(new Date())
