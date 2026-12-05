import { cx } from '../lib/cx'

/** Wordmark: the name in Playfair with a small row of bar glyphs beneath. */
export function Logo({ tone = 'gold', size = 'md', className }: { tone?: 'gold' | 'ink'; size?: 'sm' | 'md'; className?: string }) {
  const color = tone === 'gold' ? 'text-gold-light' : 'text-gold-ink'
  return (
    <span className={cx('inline-flex flex-col items-center leading-none', color, className)}>
      <span className={cx('whitespace-nowrap font-display italic tracking-[0.02em]', size === 'md' ? 'text-[1.9rem]' : 'text-[1.45rem]')}>velvet hour</span>
      <svg aria-hidden viewBox="0 0 64 12" className={cx('mt-1', size === 'md' ? 'h-2.5' : 'h-2')} fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round">
        {/* coupe */}
        <path d="M14 1.5h8l-4 4.2-4-4.2ZM18 5.7v4.8M15.5 10.5h5" />
        {/* star */}
        <path d="M32 1.2l1.1 3.1 3.2.1-2.5 2 .9 3.1-2.7-1.8-2.7 1.8.9-3.1-2.5-2 3.2-.1L32 1.2Z" />
        {/* notes */}
        <path d="M44 9.5V2.5l6-1.2v7M44 9.5a1.4 1.4 0 1 1-2.8 0 1.4 1.4 0 0 1 2.8 0ZM50 8.3a1.4 1.4 0 1 1-2.8 0 1.4 1.4 0 0 1 2.8 0Z" />
      </svg>
      <span className="sr-only">Velvet Hour</span>
    </span>
  )
}
