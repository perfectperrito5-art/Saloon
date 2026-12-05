import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'

import type { PhotoKey } from '../data'
import { cx } from '../lib/cx'
import { Photo } from './Photo'
import { Eyebrow, GoldRule } from './Typography'

/** Dark photo band that opens every page, under the transparent nav. */
export function PageHero({
  photo,
  eyebrow,
  icon,
  title,
  children,
  size = 'md',
  aside,
}: {
  photo: PhotoKey
  eyebrow: string
  icon?: LucideIcon
  title: ReactNode
  children?: ReactNode
  size?: 'md' | 'lg'
  aside?: ReactNode
}) {
  return (
    <section className={cx('on-dark relative isolate overflow-hidden bg-night text-smoke', size === 'lg' ? 'min-h-[640px] lg:min-h-[760px]' : 'min-h-[440px] lg:min-h-[520px]')}>
      <Photo photo={photo} eager decorative sizes="100vw" className="absolute inset-0 -z-10" imgClassName="motion-safe:animate-drift" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgb(15_11_9/0.82)_0%,rgb(15_11_9/0.55)_48%,rgb(15_11_9/0.25)_100%)]" />
      <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-40 bg-gradient-to-b from-scrim/70 to-transparent" />
      <div className={cx('container-page flex h-full flex-col justify-end pb-14 lg:pb-20', size === 'lg' ? 'min-h-[640px] pt-40 lg:min-h-[760px]' : 'min-h-[440px] pt-36 lg:min-h-[520px]')}>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className={cx('animate-fade-up', size === 'lg' ? 'max-w-5xl' : 'max-w-3xl')}>
            <Eyebrow icon={icon} tone="dark">
              {eyebrow}
            </Eyebrow>
            <h1 className={cx('mt-4 font-display text-balance text-white', size === 'lg' ? 'text-display' : 'text-[2.9rem] leading-[1.08] sm:text-6xl lg:text-[4.5rem]')}>{title}</h1>
            <GoldRule className="mt-7" />
            {children && <div className="mt-6 max-w-[34rem] text-[1.1rem] leading-relaxed text-smoke/85 lg:text-[1.2rem]">{children}</div>}
          </div>
          {aside}
        </div>
      </div>
    </section>
  )
}
