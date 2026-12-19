import { Scissors } from 'lucide-react'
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
  useDocumentTitle('Services')
  const [params, setParams] = useSearchParams()
  const sectionId = MENU.some((m) => m.id === params.get('section')) ? params.get('section')! : MENU[0].id
  const tags = (params.get('tags')?.split(',').filter((t): t is MenuTag => MENU_TAGS.includes(t as MenuTag)) ?? []) as MenuTag[]
  const section = MENU.find((m) => m.id === sectionId)!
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

  return (
    <>
      <PageHero photo="backbar" eyebrow={MENU_PAGE.eyebrow} icon={Scissors} title={MENU_PAGE.title}>
        <p>{MENU_PAGE.intro}</p>
      </PageHero>

      <section className="py-16 lg:py-24">
        <div className="container-page">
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
        <p className="font-display text-[1.1rem] text-gold-ink">{item.price === null ? 'Price on request' : formatMoney(item.price)}</p>
      </div>
      <p className="mt-2 max-w-xl text-[1.1rem] text-muted">{item.description}</p>
      <div className="mt-3 flex flex-wrap gap-1.5">
        <Badge tone="muted">{item.duration}</Badge>
      </div>
    </li>
  )
}
