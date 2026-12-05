import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'

// Table reservations and event tickets made in this browser, kept in
// localStorage so "My bookings" survives a reload. Connect the Worker routes
// to a real booking system to keep them server-side.
const KEY = 'velvet-hour.bookings.v1'

export type TableBooking = {
  kind: 'table'
  reference: string
  date: string
  time: string
  party: number
  area: string
  name: string
  email: string
  phone?: string
  notes?: string
  createdAt: string
  cancelled?: boolean
}

export type TicketBooking = {
  kind: 'tickets'
  reference: string
  event: string
  tickets: number
  total: number
  name: string
  email: string
  createdAt: string
  cancelled?: boolean
}

export type Booking = TableBooking | TicketBooking

function read(): Booking[] {
  try {
    const value = JSON.parse(localStorage.getItem(KEY) ?? '[]')
    return Array.isArray(value) ? value.filter((b) => b && typeof b.reference === 'string') : []
  } catch {
    return []
  }
}

type Store = {
  bookings: Booking[]
  add: (b: Booking) => void
  cancel: (reference: string) => void
  remove: (reference: string) => void
  /** Tickets this browser holds for an event (not cancelled). */
  ticketsFor: (slug: string) => number
}

const Ctx = createContext<Store | null>(null)

export function BookingsProvider({ children }: { children: ReactNode }) {
  const [bookings, setBookings] = useState<Booking[]>(read)

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(bookings))
    } catch {
      /* storage blocked: keep in memory */
    }
  }, [bookings])

  useEffect(() => {
    const onStorage = (e: StorageEvent) => e.key === KEY && setBookings(read())
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  const add = useCallback((b: Booking) => setBookings((list) => [b, ...list]), [])
  const cancel = useCallback(
    (reference: string) => setBookings((list) => list.map((b) => (b.reference === reference ? { ...b, cancelled: true } : b))),
    [],
  )
  const remove = useCallback((reference: string) => setBookings((list) => list.filter((b) => b.reference !== reference)), [])
  const ticketsFor = useCallback(
    (slug: string) =>
      bookings.reduce((n, b) => (b.kind === 'tickets' && b.event === slug && !b.cancelled ? n + b.tickets : n), 0),
    [bookings],
  )

  const value = useMemo(() => ({ bookings, add, cancel, remove, ticketsFor }), [bookings, add, cancel, remove, ticketsFor])
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useBookings() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useBookings needs <BookingsProvider>')
  return ctx
}
