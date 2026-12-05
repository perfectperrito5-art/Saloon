// Demo availability: a deterministic pattern of free and full seating times,
// so the same date always shows the same slots. Replace `slotsFor` with a
// lookup against your booking system or a D1 table.
import { RESERVATION } from '../data'

export type Slot = { time: string; available: boolean; tablesLeft: number }

function hash(s: string) {
  let h = 2166136261
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}

export function slotsFor(date: string, party: number): Slot[] {
  const weekend = [5, 6].includes(new Date(date + 'T12:00:00').getDay())
  return RESERVATION.times.map((time) => {
    const h = hash(`${date}|${time}`)
    // Busier on weekends, at peak times and for bigger groups.
    const peak = time >= '19:00' && time <= '21:00'
    let tables = h % 6
    if (weekend) tables -= 1
    if (peak) tables -= 1
    if (party >= 6) tables -= 1
    tables = Math.max(0, tables)
    return { time, available: tables > 0, tablesLeft: tables }
  })
}
