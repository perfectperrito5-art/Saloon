import { Link } from 'react-router'

import type { VenueEvent } from '../data'
import { cx } from '../lib/cx'
import { formatDate, formatRange } from '../lib/format'
import { Badge } from './Badge'
import { Button } from './Button'
import { Photo } from './Photo'
import { useRemaining } from './TicketForm'

/** One line of the events lineup: thumbnail, title, date and time, Book Now. */
export function EventRow({ event, onBook, showCategory, className }: { event: VenueEvent; onBook: (e: VenueEvent) => void; showCategory?: boolean; className?: string }) {
  const remaining = useRemaining(event)
  const soldOut = remaining === 0
  return (
    <article className={cx('group grid grid-cols-[96px_1fr] items-center gap-x-5 gap-y-3 border-b border-line py-6 sm:grid-cols-[150px_1fr_auto] sm:gap-x-7 lg:grid-cols-[200px_1fr_auto] lg:py-8', className)}>
      <Link to={`/events/${event.slug}`} tabIndex={-1} aria-hidden className="row-span-2 block self-start overflow-hidden sm:row-span-1">
        <Photo photo={event.photo} decorative sizes="200px" className="aspect-[3/2]" imgClassName="transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:scale-[1.05]" />
      </Link>
      <div className="min-w-0">
        {showCategory && (
          <p className="eyebrow mb-2.5 text-[10.5px] text-gold-ink">{event.category}</p>
        )}
        <h3 className="font-display text-[1.3rem] font-semibold leading-tight lg:text-[1.6rem]">
          <Link to={`/events/${event.slug}`} className="link-underline -my-2 inline-block py-2">
            {event.title}
          </Link>
        </h3>
        <p className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[16px] text-muted lg:mt-3 lg:text-[1.15rem]">
          <span>{formatDate(event.date)}</span>
          <span aria-hidden className="h-3.5 w-px bg-gold/70" />
          <span>{formatRange(event.start, event.end)}</span>
          {!soldOut && remaining <= 12 && <Badge tone="gold" className="ml-1">{remaining} left</Badge>}
        </p>
      </div>
      <div className="col-start-2 sm:col-start-auto">
        {soldOut ? (
          <Button variant="outline" size="lg" disabled aria-label={`${event.title} is sold out`} className="min-w-[11.5rem] max-sm:h-12 max-sm:min-w-0">
            Sold out
          </Button>
        ) : (
          <Button variant="outline" size="lg" onClick={() => onBook(event)} aria-label={`Book ${event.title}`} className="min-w-[11.5rem] max-sm:h-12 max-sm:min-w-0">
            Book Now
          </Button>
        )}
      </div>
    </article>
  )
}
