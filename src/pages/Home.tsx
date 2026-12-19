import { CalendarDays, Scissors, Music2, Sparkles } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useSearchParams } from 'react-router'

import { Chip } from '../components/Badge'
import { Button, ButtonLink } from '../components/Button'
import { EmptyState } from '../components/EmptyState'
import { StickyServicePhoto } from '../components/StickyServicePhoto'
import { PageHero } from '../components/PageHero'
import { ReservationBand } from '../components/ReservationBand'
import { Reveal } from '../components/Reveal'
import { SpaceFeature } from '../components/SpaceFeature'
import { Tabs, tabPanelProps } from '../components/Tabs'
import { Eyebrow, SectionHeading } from '../components/Typography'
import { HOME, MENU, MENU_TAGS, SPACES, type MenuTag } from '../data'
import { useStickyMenuPhoto } from '../lib/useStickyMenuPhoto'
import { MenuRow } from './Menu'
import { useDocumentTitle } from '../lib/useDocumentTitle'

// Legacy Events implementation retained for possible restoration:
// import { useState } from 'react'
// import { EventRow } from '../components/EventRow'
// import { TicketDialog } from '../components/TicketDialog'
// import { EVENTS, type VenueEvent } from '../data'

export function Home() {
  useDocumentTitle()

  const [params, setParams] = useSearchParams()
  const sectionId = MENU.some((item) => item.id === params.get('section')) ? params.get('section')! : MENU[0].id
  const tags = (params.get('tags')?.split(',').filter((tag): tag is MenuTag => MENU_TAGS.includes(tag as MenuTag)) ?? []) as MenuTag[]
  const section = MENU.find((item) => item.id === sectionId)!
  const items = section.items.filter((item) => tags.every((tag) => item.tags.includes(tag)))
  const { listRef, photo, showHint, onPointerEnter, onFocus } = useStickyMenuPhoto(items, section.photo)

  const set = (patch: Record<string, string | null>) => {
    const next = new URLSearchParams(params)
    for (const [key, value] of Object.entries(patch)) value ? next.set(key, value) : next.delete(key)
    setParams(next, { replace: true, preventScrollReset: true })
  }
  const toggleTag = (tag: MenuTag) => {
    const next = tags.includes(tag) ? tags.filter((value) => value !== tag) : [...tags, tag]
    set({ tags: next.length ? next.join(',') : null })
  }

  // Legacy Events state retained for possible restoration:
  // const [booking, setBooking] = useState<VenueEvent | null>(null)

  return (
    <>
      <PageHero photo="hero" eyebrow={HOME.eyebrow} icon={CalendarDays} title={HOME.title.map((line, index) => (<span key={line} className="block">{line}{index < HOME.title.length - 1 && ' '}</span>))} size="lg">
        <p>{HOME.intro}</p>
      </PageHero>

      <section aria-labelledby="lineup-title" className="py-20 lg:py-28">
        <div className="container-page">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading id="lineup-title" eyebrow={HOME.lineupEyebrow} icon={Music2} title={HOME.lineupTitle} />
            <ButtonLink to="/services" variant="ghost" className="text-[17px]">
              All services
            </ButtonLink>
          </Reveal>

          <div className="mt-8 lg:mt-10">
            <Tabs idBase="menu" label="Service types" tabs={MENU.map((item) => ({ id: item.id, label: item.label }))} value={sectionId} onChange={(id) => set({ section: id })} />
            <div role="group" aria-label="Service filters" className="mt-6 flex flex-wrap gap-2">
              {MENU_TAGS.map((tag) => (
                <Chip key={tag} active={tags.includes(tag)} onClick={() => toggleTag(tag)}>
                  {tag}
                </Chip>
              ))}
            </div>

            <div {...tabPanelProps('menu', sectionId)} className="mt-12 grid gap-14 focus-visible:outline-offset-8 lg:grid-cols-[24rem_1fr] lg:gap-20">
              <div className="hidden lg:block">
                <div className="sticky top-28">
                  <StickyServicePhoto photo={photo} showHint={showHint} />
                </div>
              </div>
              <div>
                <Eyebrow icon={Scissors}>{section.label}</Eyebrow>
                <AnimatePresence mode="wait">
                  <motion.ul ref={listRef} key={sectionId + tags.join()} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }} className="mt-8">
                    {items.map((item) => (
                      <MenuRow key={item.name} item={item} onPointerEnter={onPointerEnter} onFocusExplore={onFocus} />
                    ))}
                  </motion.ul>
                </AnimatePresence>
                {items.length === 0 && (
                  <EmptyState
                    icon={Scissors}
                    title="No matching services"
                    action={
                      <Button variant="outline" onClick={() => set({ tags: null })}>
                        Clear filters
                      </Button>
                    }
                  >
                    No services in this type match the selected filters.
                  </EmptyState>
                )}
                <p className="mt-10 text-[15px] text-muted">Service times are estimates and may vary depending on hair length, thickness and the style selected.</p>
              </div>
            </div>
          </div>

          {/* Original Events listing retained as comments for later restoration:
          <div className="mt-8 lg:mt-10">
            {EVENTS.slice(0, 4).map((event, index) => (
              <Reveal key={event.slug} delay={0.05 * index}>
                <EventRow event={event} onBook={setBooking} />
              </Reveal>
            ))}
          </div>
          */}
        </div>
      </section>

      <section aria-labelledby="spaces-title" className="bg-[linear-gradient(180deg,#ffffff_0%,#f7f5f2_60%,#ffffff_100%)] pt-10 pb-24 lg:pb-32">
        <div className="container-page">
          <Reveal>
            <SectionHeading id="spaces-title" eyebrow={HOME.spacesEyebrow} icon={Sparkles} title={HOME.spacesTitle} align="center" />
          </Reveal>
          <div className="mt-16 flex flex-col gap-24 lg:mt-20 lg:gap-32">
            {SPACES.slice(0, 2).map((space, index) => (
              <SpaceFeature key={space.slug} space={space} flip={index % 2 === 1} />
            ))}
          </div>
        </div>
      </section>

      <ReservationBand />
      {/* Original Events dialog retained for possible restoration:
      <TicketDialog event={booking} onClose={() => setBooking(null)} />
      */}
    </>
  )
}
