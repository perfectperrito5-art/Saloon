import type { ButtonHTMLAttributes, ReactNode } from 'react'

import { cx } from '../lib/cx'

export type BadgeTone = 'gold' | 'ink' | 'muted' | 'success' | 'danger' | 'night'

const tones: Record<BadgeTone, string> = {
  gold: 'bg-gold-soft text-gold-ink',
  ink: 'bg-ink text-paper',
  muted: 'bg-cream text-muted',
  success: 'bg-success/10 text-success',
  danger: 'bg-danger/10 text-danger',
  night: 'bg-night/70 text-smoke backdrop-blur',
}

export function Badge({ tone = 'gold', children, className }: { tone?: BadgeTone; children: ReactNode; className?: string }) {
  return (
    <span className={cx('inline-flex h-7 items-center gap-1.5 px-2.5 text-[13px] font-semibold tracking-[0.02em]', tones[tone], className)}>
      {children}
    </span>
  )
}

/** Toggle chip for filters. Reports its state with aria-pressed. */
export function Chip({
  active,
  count,
  className,
  children,
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { active?: boolean; count?: number; 'data-force'?: string }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      className={cx(
        'inline-flex h-11 items-center gap-2 border px-4 text-[16px] transition-[background-color,border-color,color] duration-[var(--duration-fast)] disabled:pointer-events-none disabled:opacity-40 active:translate-y-px data-[force=pressed]:translate-y-px',
        active
          ? 'border-gold-deep bg-gold-deep text-white'
          : 'border-line-strong bg-paper text-ink hover:border-gold hover:text-gold-ink data-[force=hover]:border-gold data-[force=hover]:text-gold-ink',
        'data-[force=focus]:outline-2 data-[force=focus]:outline-offset-3 data-[force=focus]:outline-gold-deep',
        className,
      )}
      {...rest}
    >
      {children}
      {count !== undefined && <span className={cx('text-[14px]', active ? 'text-white' : 'text-muted')}>{count}</span>}
    </button>
  )
}
