import { CalendarDays, Music2, Sparkles } from 'lucide-react'
import { useState } from 'react'

import { ButtonLink } from '../components/Button'
import { EventRow } from '../components/EventRow'
import { PageHero } from '../components/PageHero'
import { ReservationBand } from '../components/ReservationBand'
import { Reveal } from '../components/Reveal'
import { SpaceFeature } from '../components/SpaceFeature'
import { TicketDialog } from '../components/TicketDialog'
import { SectionHeading } from '../components/Typography'
import { EVENTS, HOME, SPACES, type VenueEvent } from '../data'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function Home() {
  useDocumentTitle()
  const [booking, setBooking] = useState<VenueEvent | null>(null)
  return (
    <>
      <PageHero photo="hero" eyebrow={HOME.eyebrow} icon={CalendarDays} title={HOME.title.map((l, i) => (<span key={l} className="block">{l}{i < HOME.title.length - 1 && ' '}</span>))} size="lg">
        <p>{HOME.intro}</p>
      </PageHero>

      <section aria-labelledby="lineup-title" className="py-20 lg:py-28">
        <div className="container-page">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading id="lineup-title" eyebrow={HOME.lineupEyebrow} icon={Music2} title={HOME.lineupTitle} />
            <ButtonLink to="/events" variant="ghost" className="text-[17px]">
              See all events
            </ButtonLink>
          </Reveal>
          <div className="mt-8 lg:mt-10">
            {EVENTS.slice(0, 4).map((e, i) => (
              <Reveal key={e.slug} delay={0.05 * i}>
                <EventRow event={e} onBook={setBooking} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="spaces-title" className="bg-[linear-gradient(180deg,#ffffff_0%,#f7f5f2_60%,#ffffff_100%)] pt-10 pb-24 lg:pb-32">
        <div className="container-page">
          <Reveal>
            <SectionHeading id="spaces-title" eyebrow={HOME.spacesEyebrow} icon={Sparkles} title={HOME.spacesTitle} align="center" />
          </Reveal>
          <div className="mt-16 flex flex-col gap-24 lg:mt-20 lg:gap-32">
            {SPACES.slice(0, 2).map((s, i) => (
              <SpaceFeature key={s.slug} space={s} flip={i % 2 === 1} />
            ))}
          </div>
        </div>
      </section>

      <ReservationBand />
      <TicketDialog event={booking} onClose={() => setBooking(null)} />
    </>
  )
}
