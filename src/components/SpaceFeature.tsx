import { Martini, Sofa, Trees, UtensilsCrossed, type LucideIcon } from 'lucide-react'

import type { Space } from '../data'
import { cx } from '../lib/cx'
import { ButtonLink } from './Button'
import { FramedPhoto } from './Photo'
import { Reveal } from './Reveal'
import { Eyebrow } from './Typography'

export const SPACE_ICONS: Record<string, LucideIcon> = { Outdoor: Trees, Food: UtensilsCrossed, Private: Sofa, Bar: Martini }

/** Editorial photo and copy feature, alternating sides. */
export function SpaceFeature({
  space,
  flip,
  detail,
  eyebrow,
  title,
  summary,
  ctaLabel = 'Reserve Now',
  href,
}: {
  space: Space
  flip?: boolean
  detail?: boolean
  eyebrow?: string
  title?: string
  summary?: string
  ctaLabel?: string
  href?: string
}) {
  return (
    <div className={cx('grid items-center gap-12 md:grid-cols-2 md:gap-16 lg:gap-24')}>
      <Reveal className={cx(flip && 'md:order-2')}>
        <FramedPhoto photo={space.photo} frame={flip ? 'bottom-right' : 'top-left'} className={cx('mx-3 sm:mx-5', flip ? 'md:mr-5 md:ml-0' : 'md:mr-0 md:ml-5')} />
      </Reveal>
      <Reveal delay={0.1} className="flex flex-col items-center text-center">
        <Eyebrow>{eyebrow ?? space.kind}</Eyebrow>
        <h3 className="mt-5 max-w-xl font-display text-[2.4rem] leading-tight text-ink lg:text-[3.2rem]">
          {title ?? space.name}
        </h3>
        <p className="mt-6 max-w-[27rem] text-pretty text-[1.1rem] leading-[1.75] text-muted lg:text-[1.2rem]">
          {summary ?? space.summary}
        </p>
        {detail && (
          <dl className="mt-7 grid w-full max-w-sm grid-cols-3 border-y border-line py-4">
            <div>
              <dt className="eyebrow text-[10px] text-gold-ink">Seated</dt>
              <dd className="mt-2 font-display text-2xl">{space.seated}</dd>
            </div>
            <div className="border-x border-line">
              <dt className="eyebrow text-[10px] text-gold-ink">Standing</dt>
              <dd className="mt-2 font-display text-2xl">{space.standing}</dd>
            </div>
            <div>
              <dt className="eyebrow text-[10px] text-gold-ink">From</dt>
              <dd className="mt-2 font-display text-2xl">${(space.minimumSpend / 1000).toFixed(1).replace('.0', '')}k</dd>
            </div>
          </dl>
        )}
        {ctaLabel && (
          <ButtonLink to={href ?? `/private-events?space=${space.slug}#enquire`} className="mt-9" size="lg" aria-label={`${ctaLabel} ${space.name}`}>
            {ctaLabel}
          </ButtonLink>
        )}
      </Reveal>
    </div>
  )
}
