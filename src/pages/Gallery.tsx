import { Camera, Maximize2 } from 'lucide-react'
import { useState } from 'react'
import { useSearchParams } from 'react-router'

import { Chip } from '../components/Badge'
import { Lightbox } from '../components/Lightbox'
import { PageHero } from '../components/PageHero'
import { Photo } from '../components/Photo'
import { Reveal } from '../components/Reveal'
import { GALLERY, GALLERY_CATEGORIES, GALLERY_PAGE, type GalleryCategory } from '../data'
import { cx } from '../lib/cx'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function Gallery() {
  useDocumentTitle('Gallery')
  const [params, setParams] = useSearchParams()
  const category = GALLERY_CATEGORIES.includes(params.get('show') as GalleryCategory) ? (params.get('show') as GalleryCategory) : null
  const items = GALLERY.filter((g) => !category || g.category === category)
  const [open, setOpen] = useState<number | null>(null)

  return (
    <>
      <PageHero photo="champagne" eyebrow={GALLERY_PAGE.eyebrow} icon={Camera} title={GALLERY_PAGE.title}>
        <p>{GALLERY_PAGE.intro}</p>
      </PageHero>
      <section className="py-14 lg:py-24">
        <div className="container-page">
          <div role="group" aria-label="Filter photos" className="flex flex-wrap gap-2">
            <Chip active={!category} count={GALLERY.length} onClick={() => setParams({}, { replace: true, preventScrollReset: true })}>
              All
            </Chip>
            {GALLERY_CATEGORIES.map((c) => (
              <Chip key={c} active={category === c} count={GALLERY.filter((g) => g.category === c).length} onClick={() => setParams(category === c ? {} : { show: c }, { replace: true, preventScrollReset: true })}>
                {c}
              </Chip>
            ))}
          </div>
          <ul className="mt-10 columns-1 gap-5 sm:columns-2 lg:columns-3">
            {items.map((g, i) => (
              <li key={g.photo + g.caption} className="mb-5 break-inside-avoid">
                <Reveal delay={(i % 3) * 0.06}>
                  <button type="button" onClick={() => setOpen(i)} className="group relative block w-full text-left" aria-label={`Open photo: ${g.caption}`}>
                    <Photo photo={g.photo} decorative sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className={cx(g.tall ? 'aspect-[4/5]' : 'aspect-[4/3]')} imgClassName="transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:scale-[1.04]" />
                    <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-scrim/75 via-transparent to-transparent opacity-80 transition-opacity group-hover:opacity-100" />
                    <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 text-smoke">
                      <span>
                        <span className="eyebrow block text-[10px] text-gold-light">{g.category}</span>
                        <span className="mt-2 block font-display text-[1.25rem] leading-snug">{g.caption}</span>
                      </span>
                      <Maximize2 className="size-4 shrink-0 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100" aria-hidden />
                    </span>
                  </button>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <Lightbox items={items} index={open} onIndex={setOpen} onClose={() => setOpen(null)} />
    </>
  )
}
