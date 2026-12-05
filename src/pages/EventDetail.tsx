import { ArrowLeft, CalendarDays, Clock, Mic2, Ticket, Users } from 'lucide-react'
import { useState } from 'react'
import { Link, useParams } from 'react-router'

import { Badge } from '../components/Badge'
import { EventRow } from '../components/EventRow'
import { PageHero } from '../components/PageHero'
import { Reveal } from '../components/Reveal'
import { TicketDialog } from '../components/TicketDialog'
import { TicketForm, useRemaining } from '../components/TicketForm'
import { Eyebrow, SectionHeading } from '../components/Typography'
import { EVENTS, findEvent, type VenueEvent } from '../data'
import { formatDate, formatPrice, formatRange } from '../lib/format'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { NotFound } from './NotFound'

export function EventDetail() {
  const { slug } = useParams()
  const event = findEvent(slug)
  if (!event) return <NotFound what="event" />
  return <Detail event={event} />
}

function Detail({ event }: { event: VenueEvent }) {
  useDocumentTitle(event.title)
  const remaining = useRemaining(event)
  const [booking, setBooking] = useState<VenueEvent | null>(null)
  const more = EVENTS.filter((e) => e.slug !== event.slug).slice(0, 3)
  const facts = [
    { icon: CalendarDays, label: 'Date', value: formatDate(event.date) },
    { icon: Clock, label: 'Time', value: formatRange(event.start, event.end) },
    { icon: Ticket, label: 'Price', value: event.price ? `${formatPrice(event.price)} per guest` : 'Free entry' },
    { icon: Users, label: 'Capacity', value: `${event.capacity} guests` },
  ]

  return (
    <>
      <PageHero
        photo={event.photo}
        eyebrow={event.category}
        icon={Mic2}
        title={event.title}
        aside={
          <div className="flex flex-wrap gap-2">
            {remaining === 0 ? <Badge tone="danger" className="bg-danger text-white">Sold out</Badge> : remaining <= 12 ? <Badge tone="night">{remaining} tickets left</Badge> : <Badge tone="night">Tickets available</Badge>}
          </div>
        }
      >
        <p>{event.summary}</p>
      </PageHero>

      <section className="py-14 lg:py-24">
        <div className="container-page">
          <Link to="/events" className="link-underline inline-flex min-h-11 items-center gap-2 text-gold-ink">
            <ArrowLeft className="size-4" aria-hidden /> All events
          </Link>
          <div className="mt-8 grid gap-14 lg:grid-cols-[1fr_26rem] lg:gap-20">
            <div>
              <dl className="grid grid-cols-2 gap-px border border-line bg-line sm:grid-cols-4">
                {facts.map((f) => (
                  <div key={f.label} className="bg-paper p-5">
                    <dt className="eyebrow flex items-center gap-2 text-[10px] text-gold-ink">
                      <f.icon className="size-3.5 text-gold" aria-hidden /> {f.label}
                    </dt>
                    <dd className="mt-3 font-display text-[1.1rem] leading-snug">{f.value}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-12 space-y-5 text-[1.2rem] leading-[1.75] text-ink-2">
                {event.description.map((p) => (
                  <p key={p.slice(0, 20)} className="text-pretty">
                    {p}
                  </p>
                ))}
              </div>
              <div className="mt-12 grid gap-10 sm:grid-cols-2">
                <div>
                  <Eyebrow icon={Mic2}>On the night</Eyebrow>
                  <ul className="mt-5 space-y-3">
                    {event.lineup.map((l) => (
                      <li key={l} className="border-b border-line pb-3 font-display text-xl">
                        {l}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <Eyebrow icon={Ticket}>Included</Eyebrow>
                  <ul className="mt-5 space-y-3">
                    {event.includes.map((l) => (
                      <li key={l} className="flex gap-3 border-b border-line pb-3 text-[1.1rem]">
                        <span aria-hidden className="mt-3 h-px w-4 shrink-0 bg-gold" />
                        {l}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
            <aside aria-labelledby="tickets-title" className="lg:sticky lg:top-28 lg:self-start">
              <div className="relative border border-gold/50 bg-paper p-6 shadow-[var(--shadow-card)] sm:p-8">
                <h2 id="tickets-title" className="font-display text-[1.9rem]">
                  Book tickets
                </h2>
                <div className="mt-5">
                  <TicketForm event={event} />
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section aria-labelledby="more-title" className="border-t border-line bg-[#faf8f5] py-16 lg:py-24">
        <div className="container-page">
          <Reveal>
            <SectionHeading id="more-title" eyebrow="Also coming up" icon={CalendarDays} title="More nights" size="md" />
          </Reveal>
          <div className="mt-6">
            {more.map((e) => (
              <EventRow key={e.slug} event={e} onBook={setBooking} showCategory />
            ))}
          </div>
        </div>
      </section>
      <TicketDialog event={booking} onClose={() => setBooking(null)} />
    </>
  )
}
