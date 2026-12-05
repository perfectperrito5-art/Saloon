import { CheckCircle2 } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { Link } from 'react-router'

import type { VenueEvent } from '../data'
import { postJson } from '../lib/api'
import { useBookings } from '../lib/bookings'
import { formatDate, formatMoney, formatPrice, formatRange } from '../lib/format'
import { validateTickets, type FieldErrors } from '../shared/validation'
import { Button } from './Button'
import { Field, FormMessage, Input } from './Field'
import { Stepper } from './Stepper'

export const MAX_TICKETS = 8

export function useRemaining(event: VenueEvent) {
  const { ticketsFor } = useBookings()
  return Math.max(0, event.remaining - ticketsFor(event.slug))
}

/** Ticket booking for one event. Posts to /api/event-bookings and saves to My bookings. */
export function TicketForm({ event, onDone }: { event: VenueEvent; onDone?: () => void }) {
  const remaining = useRemaining(event)
  const { add } = useBookings()
  const max = Math.max(1, Math.min(MAX_TICKETS, remaining))
  const [tickets, setTickets] = useState(Math.min(2, max))
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [errors, setErrors] = useState<FieldErrors>({})
  const [formError, setFormError] = useState('')
  const [loading, setLoading] = useState(false)
  const [done, setDone] = useState<{ reference: string; tickets: number; total: number } | null>(null)

  if (done) {
    return (
      <div className="flex flex-col items-start gap-4" role="status">
        <CheckCircle2 className="size-9 text-success" strokeWidth={1.5} aria-hidden />
        <div>
          <p className="font-display text-2xl">You are on the list</p>
          <p className="mt-2 text-muted">
            {done.tickets} {done.tickets === 1 ? 'ticket' : 'tickets'} for {event.title} on {formatDate(event.date)}.
            {done.total > 0 ? ` Pay ${formatMoney(done.total)} at the door.` : ''} Your reference is{' '}
            <strong className="font-semibold text-ink">{done.reference}</strong>.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link to="/bookings" onClick={onDone} className="link-underline inline-flex min-h-11 items-center font-display font-semibold text-gold-ink">
            View my bookings
          </Link>
        </div>
      </div>
    )
  }

  if (remaining === 0) {
    return <FormMessage tone="error">{event.title} is sold out. Follow the newsletter for the next date.</FormMessage>
  }

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    setFormError('')
    const body = { event: event.slug, tickets, name, email }
    const local = validateTickets(body, max)
    setErrors(local)
    if (Object.keys(local).length) return
    setLoading(true)
    const res = await postJson<{ reference: string; total: number }>('/api/event-bookings', body)
    setLoading(false)
    if (!res.ok) {
      setErrors(res.fieldErrors ?? {})
      setFormError(res.error)
      return
    }
    add({ kind: 'tickets', reference: res.data.reference, event: event.slug, tickets, total: res.data.total, name, email, createdAt: new Date().toISOString() })
    setDone({ reference: res.data.reference, tickets, total: res.data.total })
  }

  return (
    <form onSubmit={submit} noValidate className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-y border-line py-4">
        <div>
          <p className="font-display text-lg">{formatDate(event.date)}</p>
          <p className="text-muted">{formatRange(event.start, event.end)}</p>
        </div>
        <p className="font-display text-lg text-gold-ink">{formatPrice(event.price)}{event.price > 0 && <span className="text-[15px] text-muted"> each</span>}</p>
      </div>
      <div className="flex flex-col gap-2">
        <span id={`tickets-${event.slug}`} className="text-[15px] font-semibold">
          Tickets
        </span>
        <Stepper value={tickets} onChange={setTickets} min={1} max={max} label="Tickets" unit={['ticket', 'tickets']} />
        <p className="text-[15px] text-muted">{remaining <= 12 ? `Only ${remaining} left.` : `${remaining} available.`} Up to {MAX_TICKETS} per booking.</p>
        {errors.tickets && <p className="text-[15px] text-danger">{errors.tickets}</p>}
      </div>
      <Field label="Name" error={errors.name}>
        {(p) => <Input {...p} autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} data-autofocus />}
      </Field>
      <Field label="Email" error={errors.email} hint="We send the tickets here.">
        {(p) => <Input {...p} type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />}
      </Field>
      {formError && <FormMessage tone="error">{formError}</FormMessage>}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
        <p className="font-display text-xl">
          Total <span className="text-gold-ink">{event.price ? formatMoney(event.price * tickets) : 'Free'}</span>
        </p>
        <Button type="submit" size="lg" loading={loading}>
          Book tickets
        </Button>
      </div>
    </form>
  )
}
