import { Clock, MapPin, MessageCircle, Navigation, Phone } from 'lucide-react'

import { Accordion } from '../components/Accordion'
import { AreaMap } from '../components/AreaMap'
import { Badge } from '../components/Badge'
import { ContactForm } from '../components/ContactForm'
import { PageHero } from '../components/PageHero'
import { Reveal } from '../components/Reveal'
import { Eyebrow, SectionHeading } from '../components/Typography'
import { ABOUT, FAQ, GETTING_HERE, HOURS, SITE, VISIT_PAGE } from '../data'
import { cx } from '../lib/cx'
import { hoursLabel, openState } from '../lib/hours'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function Visit() {
  useDocumentTitle('Visit')
  const state = openState()
  const today = new Date().getDay()
  return (
    <>
      <PageHero photo="garden" eyebrow={VISIT_PAGE.eyebrow} icon={MapPin} title={VISIT_PAGE.title}>
        <p>{VISIT_PAGE.intro}</p>
      </PageHero>

      <section className="py-16 lg:py-24">
        <div className="container-page grid gap-14 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
          <Reveal className="flex flex-col gap-10">
            <div>
              <Eyebrow icon={Clock}>Opening hours</Eyebrow>
              <p className="mt-4">
                <Badge tone={state.open ? 'success' : 'muted'}>{state.label}</Badge>
              </p>
              <dl className="mt-6 divide-y divide-line border-y border-line">
                {[1, 2, 3, 4, 5, 6, 0].map((d) => (
                  <div key={d} className={cx('flex justify-between gap-4 py-3 text-[1.1rem]', d === today && 'font-semibold')}>
                    <dt>
                      {HOURS[d].day}
                      {d === today && <span className="sr-only"> (today)</span>}
                    </dt>
                    <dd className={HOURS[d].open ? '' : 'text-muted'}>{hoursLabel(HOURS[d].open, HOURS[d].close)}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-3 text-[15px] text-muted">Kitchen closes an hour before the bar.</p>
            </div>
            <div className="grid gap-8 sm:grid-cols-2">
              <div>
                <Eyebrow icon={MapPin}>Address</Eyebrow>
                <address className="mt-4 text-[1.15rem] not-italic">
                  {SITE.address.map((l) => (
                    <span key={l} className="block">
                      {l}
                    </span>
                  ))}
                </address>
                <a href={SITE.mapsUrl} target="_blank" rel="noreferrer" className="link-underline mt-2 inline-flex min-h-10 items-center gap-2 text-gold-ink">
                  <Navigation className="size-4" aria-hidden /> Directions
                </a>
              </div>
              <div>
                <Eyebrow icon={Phone}>Call or write</Eyebrow>
                <p className="mt-4 text-[1.15rem]">
                  <a href={SITE.phoneHref} className="link-underline inline-flex min-h-10 items-center">
                    {SITE.phone}
                  </a>
                  <br />
                  <a href={`mailto:${SITE.email}`} className="link-underline inline-flex min-h-10 items-center break-all">
                    {SITE.email}
                  </a>
                </p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <AreaMap label={`Map: ${SITE.name} on ${SITE.address[0]}, by the river and the Riverside tram stop`} />
            <ul className="mt-6 grid gap-4 sm:grid-cols-3">
              {GETTING_HERE.map((g) => (
                <li key={g.label} className="border-t border-gold/50 pt-4">
                  <p className="font-display text-lg">{g.label}</p>
                  <p className="mt-1 text-muted">{g.text}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="about-title" className="border-y border-line bg-[#faf8f5] py-16 lg:py-24">
        <div className="container-page grid gap-14 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <Reveal>
            <SectionHeading id="about-title" eyebrow="Questions" icon={MessageCircle} title={ABOUT.heading} intro={ABOUT.body} size="md" />
          </Reveal>
          <Reveal delay={0.1}>
            <Accordion items={FAQ} defaultOpen={0} />
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="contact-title" className="py-16 lg:py-24">
        <div className="container-page max-w-[52rem]">
          <SectionHeading id="contact-title" eyebrow="Contact" icon={MessageCircle} title="Write to us" align="center" intro="For bookings, the quickest route is the reservation page. For everything else, send a note." size="md" />
          <div className="mt-12">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  )
}
