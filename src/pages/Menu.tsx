import { GlassWater, Martini } from 'lucide-react'
import type { PointerEvent as ReactPointerEvent } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { useSearchParams } from 'react-router'

import { Badge, Chip } from '../components/Badge'
import { Button } from '../components/Button'
import { EmptyState } from '../components/EmptyState'
import { PageHero } from '../components/PageHero'
import { ReservationBand } from '../components/ReservationBand'
import { StickyServicePhoto } from '../components/StickyServicePhoto'
import { Tabs, tabPanelProps } from '../components/Tabs'
import { Eyebrow } from '../components/Typography'
import { MENU, MENU_PAGE, MENU_TAGS, type MenuItem, type MenuTag, type PhotoKey } from '../data'
import { useStickyMenuPhoto } from '../lib/useStickyMenuPhoto'
import { formatMoney } from '../lib/format'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function MenuPage() {
  useDocumentTitle('Menu')
  const [params, setParams] = useSearchParams()
  const sectionId = MENU.some((m) => m.id === params.get('section')) ? params.get('section')! : MENU[0].id
  const tags = (params.get('tags')?.split(',').filter((t): t is MenuTag => MENU_TAGS.includes(t as MenuTag)) ?? []) as MenuTag[]
  const section = MENU.find((m) => m.id === sectionId)!
  const items = section.items.filter((i) => tags.every((t) => i.tags.includes(t)))
  const { listRef, photo, showHint, onPointerEnter, onFocus } = useStickyMenuPhoto(items, section.photo)

  const set = (patch: Record<string, string | null>) => {
    const next = new URLSearchParams(params)
    for (const [k, v] of Object.entries(patch)) v ? next.set(k, v) : next.delete(k)
    setParams(next, { replace: true, preventScrollReset: true })
  }
  const toggleTag = (t: MenuTag) => {
    const next = tags.includes(t) ? tags.filter((x) => x !== t) : [...tags, t]
    set({ tags: next.length ? next.join(',') : null })
  }

  return (
    <>
      <PageHero photo="backbar" eyebrow={MENU_PAGE.eyebrow} icon={Martini} title={MENU_PAGE.title}>
        <p>{MENU_PAGE.intro}</p>
      </PageHero>

      <section className="py-16 lg:py-24">
        <div className="container-page">
          <Tabs idBase="menu" label="Menu sections" tabs={MENU.map((m) => ({ id: m.id, label: m.label }))} value={sectionId} onChange={(id) => set({ section: id })} />
          <div role="group" aria-label="Dietary filters" className="mt-6 flex flex-wrap gap-2">
            {MENU_TAGS.map((t) => (
              <Chip key={t} active={tags.includes(t)} onClick={() => toggleTag(t)}>
                {t}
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
              <Eyebrow icon={GlassWater}>{section.label}</Eyebrow>
              <p className="mt-4 max-w-xl text-[1.2rem] text-muted">{section.intro}</p>
              <AnimatePresence mode="wait">
                <motion.ul ref={listRef} key={sectionId + tags.join()} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }} className="mt-8">
                  {items.map((i) => (
                    <MenuRow key={i.name} item={i} onPointerEnter={onPointerEnter} onFocusExplore={onFocus} />
                  ))}
                </motion.ul>
              </AnimatePresence>
              {items.length === 0 && (
                <EmptyState
                  icon={GlassWater}
                  title="Nothing in this section"
                  action={
                    <Button variant="outline" onClick={() => set({ tags: null })}>
                      Clear dietary filters
                    </Button>
                  }
                >
                  No {section.label.toLowerCase()} are {tags.join(' and ').toLowerCase()}. Ask the bar; we can usually adapt a drink.
                </EmptyState>
              )}
              <p className="mt-10 text-[15px] text-muted">Tell us about allergies when you order. A discretionary 12.5% service charge is added to tables.</p>
            </div>
          </div>
        </div>
      </section>
      <ReservationBand />
    </>
  )
}

export function MenuRow({ item, onPointerEnter, onFocusExplore }: { item: MenuItem; onPointerEnter?: (event: ReactPointerEvent<HTMLLIElement>, photo: PhotoKey) => void; onFocusExplore?: (photo: PhotoKey) => void }) {
  return (
    <li
      data-menu-photo={item.photo}
      tabIndex={0}
      onPointerEnter={(event) => onPointerEnter?.(event, item.photo)}
      onFocus={() => onFocusExplore?.(item.photo)}
      className="border-b border-line py-6 focus-visible:outline focus-visible:outline-1 focus-visible:outline-gold focus-visible:outline-offset-4"
    >
      <div className="flex items-baseline gap-4">
        <h3 className="font-display text-[1.45rem] leading-tight">{item.name}</h3>
        <span aria-hidden className="h-px flex-1 translate-y-[-4px] bg-line-strong/70" />
        <p className="font-display text-[1.3rem] text-gold-ink">{formatMoney(item.price)}</p>
      </div>
      <p className="mt-2 max-w-xl text-[1.1rem] text-muted">{item.description}</p>
      {(item.tags.length > 0 || item.abv) && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {item.tags.map((t) => (
            <Badge key={t} tone={t === 'House favourite' ? 'gold' : 'muted'}>
              {t}
            </Badge>
          ))}
          {item.abv && <Badge tone="muted">{item.abv} abv</Badge>}
        </div>
      )}
    </li>
  )
}
