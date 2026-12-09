import { cx } from '../lib/cx'

/** Simple salon wordmark used as the home link. */
export function Logo({ tone = 'gold', size = 'md', className }: { tone?: 'gold' | 'ink'; size?: 'sm' | 'md'; className?: string }) {
  const color = tone === 'gold' ? 'text-gold-light' : 'text-gold-ink'
  return (
    <span className={cx('inline-flex items-center leading-none', color, className)}>
      <span className={cx('whitespace-nowrap font-display italic tracking-[0.02em]', size === 'md' ? 'text-[1.55rem]' : 'text-[1.25rem]')}>PERFECT</span>
    </span>
  )
}
