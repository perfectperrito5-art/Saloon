import { useRef, type KeyboardEvent } from 'react'

import { cx } from '../lib/cx'

/** Underlined tab list with arrow-key navigation. Panels are rendered by the caller with `tabPanelProps`. */
export function Tabs<T extends string>({
  tabs,
  value,
  onChange,
  label,
  idBase,
  className,
}: {
  tabs: { id: T; label: string }[]
  value: T
  onChange: (id: T) => void
  label: string
  idBase: string
  className?: string
}) {
  const refs = useRef<(HTMLButtonElement | null)[]>([])
  const onKey = (e: KeyboardEvent, i: number) => {
    let next = -1
    if (e.key === 'ArrowRight') next = (i + 1) % tabs.length
    if (e.key === 'ArrowLeft') next = (i - 1 + tabs.length) % tabs.length
    if (e.key === 'Home') next = 0
    if (e.key === 'End') next = tabs.length - 1
    if (next < 0) return
    e.preventDefault()
    onChange(tabs[next].id)
    refs.current[next]?.focus()
  }
  return (
    <div role="tablist" aria-label={label} className={cx('scrollbar-none -mx-5 flex gap-1 overflow-x-auto border-b border-line px-5 sm:mx-0 sm:px-0', className)}>
      {tabs.map((t, i) => {
        const selected = t.id === value
        return (
          <button
            key={t.id}
            ref={(el) => {
              refs.current[i] = el
            }}
            role="tab"
            type="button"
            id={`${idBase}-tab-${t.id}`}
            aria-selected={selected}
            aria-controls={`${idBase}-panel-${t.id}`}
            tabIndex={selected ? 0 : -1}
            onClick={() => onChange(t.id)}
            onKeyDown={(e) => onKey(e, i)}
            className={cx(
              'relative h-12 shrink-0 px-4 font-display text-[17px] transition-colors focus-visible:-outline-offset-2',
              selected ? 'text-ink' : 'text-muted hover:text-gold-ink',
            )}
          >
            {t.label}
            <span aria-hidden className={cx('absolute inset-x-3 -bottom-px h-0.5 origin-left bg-gold transition-transform duration-[var(--duration-base)]', selected ? 'scale-x-100' : 'scale-x-0')} />
          </button>
        )
      })}
    </div>
  )
}

export const tabPanelProps = (idBase: string, id: string) => ({
  role: 'tabpanel' as const,
  id: `${idBase}-panel-${id}`,
  'aria-labelledby': `${idBase}-tab-${id}`,
  tabIndex: 0,
})
