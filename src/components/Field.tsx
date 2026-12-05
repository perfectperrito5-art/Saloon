import { ChevronDown } from 'lucide-react'
import { useId, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from 'react'

import { cx } from '../lib/cx'

export const controlClass =
  'w-full rounded-none border border-line-strong bg-paper px-4 text-[17px] text-ink placeholder:text-faint transition-[border-color,box-shadow] duration-[var(--duration-fast)] hover:border-gold focus:border-gold-deep focus:shadow-[var(--shadow-focus)] focus:outline-none focus-visible:outline-none disabled:cursor-not-allowed disabled:bg-cream disabled:text-muted aria-[invalid=true]:border-danger aria-[invalid=true]:focus:shadow-[0_0_0_3px_rgb(162_59_44/0.2)] data-[force=hover]:border-gold data-[force=focus]:border-gold-deep data-[force=focus]:shadow-[var(--shadow-focus)]'

type FieldProps = {
  label: string
  hint?: string
  error?: string
  optional?: boolean
  /** Keep the label for screen readers only (the value describes itself). */
  hideLabel?: boolean
  className?: string
  children: (props: { id: string; 'aria-invalid'?: boolean; 'aria-describedby'?: string }) => ReactNode
}

/** Label + control + hint/error, wired for screen readers. */
export function Field({ label, hint, error, optional, hideLabel, className, children }: FieldProps) {
  const id = useId()
  const describedBy = error ? `${id}-error` : hint ? `${id}-hint` : undefined
  return (
    <div className={cx('flex flex-col gap-2', className)}>
      <label
        htmlFor={id}
        className={cx('flex items-baseline justify-between text-[15px] font-semibold text-ink', hideLabel && 'sr-only')}
      >
        {label}
        {optional && <span className="text-sm font-normal text-muted">Optional</span>}
      </label>
      {children({ id, 'aria-invalid': error ? true : undefined, 'aria-describedby': describedBy })}
      {error ? (
        <p id={`${id}-error`} className="text-[15px] leading-snug text-danger">
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="text-[15px] leading-snug text-muted">
          {hint}
        </p>
      ) : null}
    </div>
  )
}

export function Input({ className, ...rest }: InputHTMLAttributes<HTMLInputElement> & { 'data-force'?: string }) {
  return <input className={cx(controlClass, 'h-14', className)} {...rest} />
}

export function Textarea({ className, ...rest }: TextareaHTMLAttributes<HTMLTextAreaElement> & { 'data-force'?: string }) {
  return <textarea className={cx(controlClass, 'min-h-36 resize-y py-3 leading-relaxed', className)} {...rest} />
}

export function Select({ className, children, ...rest }: SelectHTMLAttributes<HTMLSelectElement> & { 'data-force'?: string }) {
  return (
    <div className="relative">
      <select className={cx(controlClass, 'h-14 appearance-none pr-11', className)} {...rest}>
        {children}
      </select>
      <ChevronDown className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-gold-ink" aria-hidden />
    </div>
  )
}

/** Form-level status line: error summary or success. */
export function FormMessage({ tone, children }: { tone: 'error' | 'success'; children: ReactNode }) {
  return (
    <p
      role={tone === 'error' ? 'alert' : 'status'}
      className={cx(
        'border px-4 py-3 text-[16px] leading-snug',
        tone === 'error' ? 'border-danger/30 bg-danger/5 text-danger' : 'border-success/30 bg-success/5 text-success',
      )}
    >
      {children}
    </p>
  )
}
