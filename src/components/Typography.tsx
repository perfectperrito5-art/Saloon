import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'

import { cx } from '../lib/cx'

/** Small gold icon + tracked capitals above a heading. */
export function Eyebrow({ icon: Icon, children, tone = 'light', className }: { icon?: LucideIcon; children: ReactNode; tone?: 'light' | 'dark'; className?: string }) {
  return (
    <p className={cx('eyebrow inline-flex items-center gap-2.5', tone === 'light' ? 'text-gold-ink' : 'text-gold-light', className)}>
      {Icon && <Icon className={cx('size-3.5', tone === 'light' ? 'text-gold' : 'text-gold-light')} strokeWidth={1.6} aria-hidden />}
      <span>{children}</span>
    </p>
  )
}

/** The short gold hairline under the hero title. */
export function GoldRule({ className }: { className?: string }) {
  return <span aria-hidden className={cx('block h-px w-24 origin-left animate-rule bg-gold/80', className)} />
}

export function SectionHeading({
  eyebrow,
  icon,
  title,
  intro,
  align = 'left',
  tone = 'light',
  as: Tag = 'h2',
  size = 'lg',
  className,
  id,
}: {
  eyebrow?: string
  icon?: LucideIcon
  title: ReactNode
  intro?: ReactNode
  align?: 'left' | 'center'
  tone?: 'light' | 'dark'
  as?: 'h1' | 'h2' | 'h3'
  size?: 'md' | 'lg' | 'xl'
  className?: string
  id?: string
}) {
  return (
    <div className={cx('flex flex-col gap-4', align === 'center' && 'items-center text-center', className)}>
      {eyebrow && (
        <Eyebrow icon={icon} tone={tone}>
          {eyebrow}
        </Eyebrow>
      )}
      <Tag
        id={id}
        className={cx(
          'font-display text-balance',
          tone === 'light' ? 'text-ink' : 'text-smoke',
          size === 'xl' && 'text-[2.75rem] sm:text-6xl lg:text-[4.25rem]',
          size === 'lg' && 'text-[2.5rem] sm:text-5xl lg:text-[3.75rem]',
          size === 'md' && 'text-[2rem] sm:text-[2.5rem] lg:text-[3rem]',
        )}
      >
        {title}
      </Tag>
      {intro && (
        <p className={cx('max-w-[38rem] text-pretty text-lg leading-relaxed', tone === 'light' ? 'text-muted' : 'text-smoke/80', align === 'center' && 'mx-auto')}>
          {intro}
        </p>
      )}
    </div>
  )
}
