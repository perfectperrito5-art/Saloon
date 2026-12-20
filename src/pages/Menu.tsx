import { Scissors } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useSearchParams } from 'react-router'

import { Chip } from '../components/Badge'
import { Button } from '../components/Button'
import { EmptyState } from '../components/EmptyState'
import { PageHero } from '../components/PageHero'
import { ReservationBand } from '../components/ReservationBand'
import { StickyServicePhoto } from '../components/StickyServicePhoto'
import { Tabs, tabPanelProps } from '../components/Tabs'
import { Eyebrow } from '../components/Typography'
import { CATEGORIES, MENU_PAGE, SERVICES, type MenuTag } from '../data'
import { useStickyMenuPhoto } from '../lib/useStickyMenuPhoto'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { MenuRow } from './Menu'

export function MenuPage() {
  useDocumentTitle('Services')
  const [params, setParams] = useSearchParams()
  const categoryId = CATEGORIES.some((category) => category.id === params.get('category'))
    ? params.get('category')!
    : CATEGORIES[0].id
  const category = CATEGORIES.find((item) => item.id === categoryId)!
  const selectedSubCategoryId = category.subCategories.some((item) => item.id === params.get('subCategory'))
    ? params.get('subCategory')
    : category.subCategories[0]?.id ?? null
  const categoryServices = SERVICES.filter((service) => service.categoryId === categoryId)
  const items = categoryServices
    .filter((service) => !selectedSubCategoryId || service.subCategoryIds.includes(selectedSubCategoryId))
    .map((service) => ({ ...service, tags: [] as MenuTag[] }))
  const { listRef, photo, showHint, onPointerEnter, onFocus } = useStickyMenuPhoto(items, category.photo)

  const set = (patch: Record<string, string | null>) => {
    const next = new URLSearchParams(params)
    for (const [key, value] of Object.entries(patch)) value ? next.set(key, value) : next.delete(key)
    setParams(next, { replace: true, preventScrollReset: true })
  }
  const selectCategory = (id: string) => {
    set({ category: id, subCategory: null, section: null, tags: null })
  }
  const toggleSubCategory = (id: string) => {
    set({ subCategory: id })
  }

  return (
    <>
      <PageHero photo="backbar" eyebrow={MENU_PAGE.eyebrow} icon={Scissors} title={MENU_PAGE.title}>
        <p>{MENU_PAGE.intro}</p>
      </PageHero>

      <section className="py-16 lg:py-24">
        <div className="container-page">
          <Tabs idBase="menu" label="Main categories" tabs={CATEGORIES.map((item) => ({ id: item.id, label: item.label }))} value={categoryId} onChange={selectCategory} />
          <div role="group" aria-label="Service sub-categories" className="mt-6 flex flex-wrap gap-2">
            {category.subCategories.map((subCategory) => (
              <Chip key={subCategory.id} active={selectedSubCategoryId === subCategory.id} onClick={() => toggleSubCategory(subCategory.id)}>
                {subCategory.label}
              </Chip>
            ))}
          </div>

          <div {...tabPanelProps('menu', categoryId)} className="mt-12 grid gap-14 focus-visible:outline-offset-8 lg:grid-cols-[24rem_1fr] lg:gap-20">
            <div className="hidden lg:block">
              <div className="sticky top-28">
                <StickyServicePhoto photo={photo} showHint={showHint} />
              </div>
            </div>
            <div>
              <Eyebrow icon={Scissors}>{category.label}</Eyebrow>
              <AnimatePresence mode="wait">
                <motion.ul ref={listRef} key={categoryId + (selectedSubCategoryId ?? '')} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }} className="mt-8">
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
                    <Button variant="outline" onClick={() => set({ subCategory: category.subCategories[0]?.id ?? null })}>
                      Show first sub-category
                    </Button>
                  }
                >
                  {selectedSubCategoryId ? 'No services are listed in this sub-category yet.' : 'No services are listed in this category yet.'}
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
