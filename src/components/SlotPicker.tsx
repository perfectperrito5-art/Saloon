import type { Slot } from '../shared/availability'
import { cx } from '../lib/cx'
import { formatTime } from '../lib/format'
import { Skeleton } from './EmptyState'

/** Radio group of seating times. Full slots are disabled. */
export function SlotPicker({
  slots,
  value,
  onChange,
  loading,
  name = 'time',
  labelledBy,
  invalid,
}: {
  slots: Slot[]
  value: string
  onChange: (time: string) => void
  loading?: boolean
  name?: string
  labelledBy: string
  invalid?: boolean
}) {
  if (loading) {
    return (
      <div className="grid grid-cols-3 gap-2 sm:grid-cols-4" role="status" aria-busy="true" aria-label="Checking availability">
        {Array.from({ length: 8 }, (_, i) => (
          <Skeleton key={i} className="h-14" />
        ))}
      </div>
    )
  }
  return (
    <div role="radiogroup" aria-labelledby={labelledBy} aria-invalid={invalid || undefined} className="grid grid-cols-3 gap-2 sm:grid-cols-4">
      {slots.map((s) => {
        const checked = value === s.time
        return (
          <label
            key={s.time}
            className={cx(
              'relative flex h-14 cursor-pointer flex-col items-center justify-center border text-center transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-gold-deep',
              !s.available && 'cursor-not-allowed border-dashed border-line-strong bg-cream text-muted',
              s.available && !checked && 'border-line-strong bg-paper hover:border-gold',
              checked && 'border-gold-deep bg-gold-deep text-white',
            )}
          >
            <input
              type="radio"
              name={name}
              value={s.time}
              checked={checked}
              disabled={!s.available}
              onChange={() => onChange(s.time)}
              className="sr-only"
            />
            <span className="font-display text-[17px] leading-none">{formatTime(s.time)}</span>
            <span className={cx('mt-1 text-[13px] leading-none', checked ? 'text-white/85' : 'text-muted')}>
              {s.available ? (s.tablesLeft <= 2 ? `${s.tablesLeft} left` : 'Available') : 'Full'}
            </span>
          </label>
        )
      })}
    </div>
  )
}
