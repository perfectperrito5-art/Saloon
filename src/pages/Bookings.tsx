import { CalendarCheck, CalendarX2, Ticket, Utensils } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router'

import { Badge } from '../components/Badge'
import { Button, ButtonLink } from '../components/Button'
import { EmptyState } from '../components/EmptyState'
import { Modal } from '../components/Modal'
import { PageHero } from '../components/PageHero'
import { Photo } from '../components/Photo'
import { useToast } from '../components/Toast'
import { BOOKINGS_PAGE, RESERVATION, findEvent } from '../data'
import { useBookings, type Booking } from '../lib/bookings'
import { cx } from '../lib/cx'
import { todayIso } from '../lib/dates'
import { formatDate, formatMoney, formatRange, formatTime } from '../lib/format'
import { useDocumentTitle } from '../lib/useDocumentTitle'

const dateOf = (b: Booking) => (b.kind === 'table' ? b.date : (findEvent(b.event)?.date ?? ''))

export function Bookings() {
  useDocumentTitle('My bookings')
  const { bookings, cancel, remove } = useBookings()
  const toast = useToast()
  const [confirming, setConfirming] = useState<Booking | null>(null)
  const today = todayIso()
  const sorted = [...bookings].sort((a, b) => dateOf(a).localeCompare(dateOf(b)))
  const upcoming = sorted.filter((b) => !b.cancelled && dateOf(b) >= today)
  const past = sorted.filter((b) => b.cancelled || dateOf(b) < today)

  return (
    <>
      <PageHero photo="velvetRoom" eyebrow={BOOKINGS_PAGE.eyebrow} icon={CalendarCheck} title={BOOKINGS_PAGE.title}>
        <p>{BOOKINGS_PAGE.intro}</p>
      </PageHero>
      <section className="py-14 lg:py-24">
        <div className="container-page max-w-[60rem]">
          {bookings.length === 0 ? (
            <EmptyState
              icon={CalendarX2}
              title="No bookings yet"
              action={
                <div className="flex flex-wrap justify-center gap-3">
                  <ButtonLink to="/reservations" size="lg">
                    Reserve a table
                  </ButtonLink>
                  <ButtonLink to="/events" variant="outline" size="lg">
                    See the lineup
                  </ButtonLink>
                </div>
              }
            >
              Tables and tickets you book on this device show up here.
            </EmptyState>
          ) : (
            <>
              <h2 className="eyebrow border-b border-gold/40 pb-4 text-gold-ink">Upcoming ({upcoming.length})</h2>
              {upcoming.length === 0 ? (
                <p className="py-8 text-muted">
                  Nothing coming up.{' '}
                  <Link to="/reservations" className="link-underline text-gold-ink">
                    Reserve a table
                  </Link>
                </p>
              ) : (
                <ul>
                  {upcoming.map((b) => (
                    <BookingRow key={b.reference} booking={b} action={<Button variant="outline" onClick={() => setConfirming(b)} aria-label={`Cancel booking ${b.reference}`}>Cancel</Button>} />
                  ))}
                </ul>
              )}
              {past.length > 0 && (
                <>
                  <h2 className="eyebrow mt-14 border-b border-line pb-4 text-muted">Past and cancelled ({past.length})</h2>
                  <ul>
                    {past.map((b) => (
                      <BookingRow
                        key={b.reference}
                        booking={b}
                        muted
                        action={
                          <Button variant="ghost" onClick={() => { remove(b.reference); toast('Booking removed from this list.') }} aria-label={`Remove booking ${b.reference}`}>
                            Remove
                          </Button>
                        }
                      />
                    ))}
                  </ul>
                </>
              )}
            </>
          )}
        </div>
      </section>

      <Modal open={!!confirming} onClose={() => setConfirming(null)} title="Cancel this booking?" description={confirming ? summary(confirming) : undefined}>
        <p className="text-muted">We will release the {confirming?.kind === 'table' ? 'table' : 'tickets'} for someone else. This cannot be undone here.</p>
        <div className="mt-8 flex flex-wrap justify-end gap-3">
          <Button variant="outline" onClick={() => setConfirming(null)} data-autofocus>
            Keep it
          </Button>
          <Button
            onClick={() => {
              if (confirming) cancel(confirming.reference)
              setConfirming(null)
              toast('Booking cancelled.')
            }}
          >
            Cancel booking
          </Button>
        </div>
      </Modal>
    </>
  )
}

function summary(b: Booking) {
  if (b.kind === 'table') return `Table for ${b.party}, ${formatDate(b.date)} at ${formatTime(b.time)}`
  const e = findEvent(b.event)
  return `${b.tickets} × ${e?.title ?? 'event'}${e ? `, ${formatDate(e.date)}` : ''}`
}

function BookingRow({ booking: b, action, muted }: { booking: Booking; action: React.ReactNode; muted?: boolean }) {
  const event = b.kind === 'tickets' ? findEvent(b.event) : undefined
  const area = b.kind === 'table' ? RESERVATION.areas.find((a) => a.id === b.area)?.label : undefined
  return (
    <li className={cx('grid grid-cols-[72px_1fr] items-center gap-x-5 gap-y-3 border-b border-line py-6 sm:grid-cols-[96px_1fr_auto]', muted && '[&_h3]:text-muted')}>
      {event ? (
        <Photo photo={event.photo} decorative sizes="96px" className="row-span-2 aspect-square sm:row-span-1" />
      ) : (
        <span className="row-span-2 inline-flex aspect-square items-center justify-center bg-night text-gold-light sm:row-span-1">
          <Utensils className="size-7" strokeWidth={1.3} aria-hidden />
        </span>
      )}
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="font-display text-[1.35rem]">{b.kind === 'table' ? `Table for ${b.party}` : (event?.title ?? 'Event')}</h3>
          {b.cancelled && <Badge tone="danger">Cancelled</Badge>}
          {b.kind === 'tickets' && (
            <Badge tone="gold">
              <Ticket className="size-3.5" aria-hidden /> {b.tickets}
            </Badge>
          )}
        </div>
        <p className="mt-1 text-muted">
          {b.kind === 'table'
            ? `${formatDate(b.date)}, ${formatTime(b.time)}, ${area}`
            : event
              ? `${formatDate(event.date)}, ${formatRange(event.start, event.end)}${b.total ? `, ${formatMoney(b.total)} at the door` : ''}`
              : 'This event is no longer listed'}
        </p>
        <p className="mt-1 text-[15px] text-muted">Reference {b.reference}</p>
      </div>
      <div className="col-start-2 sm:col-start-auto">{action}</div>
    </li>
  )
}
