import { CalendarDays, CalendarSearch, Search } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router'

import { Chip } from '../components/Badge'
import { Button } from '../components/Button'
import { EmptyState } from '../components/EmptyState'
import { EventRow } from '../components/EventRow'
import { Input } from '../components/Field'
import { PageHero } from '../components/PageHero'
import { ReservationBand } from '../components/ReservationBand'
import { TicketDialog } from '../components/TicketDialog'
import { EVENT_CATEGORIES, EVENTS, EVENTS_PAGE, type EventCategory, type VenueEvent } from '../data'
import { formatDate } from '../lib/format'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function Events() {
  useDocumentTitle('Events')
  const [params, setParams] = useSearchParams()
  const category = (params.get('category') ?? '') as EventCategory | ''
  const q = params.get('q') ?? ''
  const freeOnly = params.get('free') === '1'
  const [booking, setBooking] = useState<VenueEvent | null>(null)

  const update = (patch: Record<string, string | null>) => {
    const next = new URLSearchParams(params)
    for (const [k, v] of Object.entries(patch)) {
      if (v) next.set(k, v)
      else next.delete(k)
    }
    setParams(next, { replace: true, preventScrollReset: true })
  }

  const filtered = useMemo(
    () =>
      EVENTS.filter(
        (e) =>
          (!category || e.category === category) &&
          (!freeOnly || e.price === 0) &&
          (!q || `${e.title} ${e.summary} ${e.lineup.join(' ')}`.toLowerCase().includes(q.toLowerCase())),
      ),
    [category, q, freeOnly],
  )

  const byMonth = useMemo(() => {
    const groups = new Map<string, VenueEvent[]>()
    for (const e of filtered) {
      const key = formatDate(e.date, { month: 'long', year: 'numeric' })
      groups.set(key, [...(groups.get(key) ?? []), e])
    }
    return [...groups]
  }, [filtered])

  const counts = (c: EventCategory) => EVENTS.filter((e) => e.category === c).length

  return (
    <>
      <PageHero photo="shiningSparkle" eyebrow={EVENTS_PAGE.eyebrow} icon={CalendarDays} title={EVENTS_PAGE.title}>
        <p>{EVENTS_PAGE.intro}</p>
      </PageHero>

      <section aria-label="Events" className="py-16 lg:py-24">
        <div className="container-page">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div role="group" aria-label="Filter by kind" className="flex flex-wrap gap-2">
              <Chip active={!category} count={EVENTS.length} onClick={() => update({ category: null })}>
                All
              </Chip>
              {EVENT_CATEGORIES.map((c) => (
                <Chip key={c} active={category === c} count={counts(c)} onClick={() => update({ category: category === c ? null : c })}>
                  {c}
                </Chip>
              ))}
              <Chip active={freeOnly} onClick={() => update({ free: freeOnly ? null : '1' })}>
                Free entry
              </Chip>
            </div>
            <div className="relative w-full lg:max-w-xs">
              <label htmlFor="event-search" className="sr-only">
                Search events
              </label>
              <Search className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-gold-ink" aria-hidden />
              <Input
                id="event-search"
                type="search"
                placeholder="Search events or artists"
                value={q}
                onChange={(e) => update({ q: e.target.value || null })}
                className="h-12 pl-11"
              />
            </div>
          </div>

          <p className="mt-8 text-muted" role="status">
            {filtered.length === EVENTS.length ? `${EVENTS.length} upcoming events` : `${filtered.length} of ${EVENTS.length} events`}
          </p>

          {filtered.length === 0 ? (
            <EmptyState
              icon={CalendarSearch}
              title="Nothing matches"
              className="mt-8"
              action={
                <Button variant="outline" onClick={() => setParams({}, { replace: true })}>
                  Clear filters
                </Button>
              }
            >
              No events match those filters. Clear them to see the whole lineup.
            </EmptyState>
          ) : (
            byMonth.map(([month, events]) => (
              <div key={month} className="mt-10">
                <h2 className="eyebrow border-b border-gold/40 pb-4 text-gold-ink">{month}</h2>
                {events.map((e) => (
                  <EventRow key={e.slug} event={e} onBook={setBooking} showCategory />
                ))}
              </div>
            ))
          )}
        </div>
      </section>
      <ReservationBand />
      <TicketDialog event={booking} onClose={() => setBooking(null)} />
    </>
  )
}
