import { LoaderCircle } from 'lucide-react'
import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Link, type LinkProps } from 'react-router'

import { cx } from '../lib/cx'

// Buttons carry the reference's cut top-left corner. The notch is drawn on
// layers behind the label (not on the button itself) so the focus ring is
// never clipped. `data-force="hover|focus|pressed"` pins a state for the style guide.

export type ButtonVariant = 'solid' | 'outline' | 'light' | 'dark' | 'ghost'
export type ButtonSize = 'sm' | 'md' | 'lg'

const base =
  'group/btn relative isolate inline-flex select-none items-center justify-center gap-2 whitespace-nowrap font-display font-semibold tracking-[0.01em] transition-[color,transform] duration-[var(--duration-fast)] ease-[var(--ease-out-soft)] active:translate-y-px data-[force=pressed]:translate-y-px disabled:pointer-events-none disabled:opacity-35 aria-disabled:pointer-events-none aria-disabled:opacity-35 data-[force=focus]:outline-2 data-[force=focus]:outline-offset-3 data-[force=focus]:outline-gold-deep'

const text: Record<ButtonVariant, string> = {
  solid: 'text-white',
  outline: 'text-gold-ink hover:text-white data-[force=hover]:text-white data-[force=pressed]:text-white',
  light: 'text-gold-light hover:text-night data-[force=hover]:text-night on-dark',
  dark: 'text-smoke',
  ghost: 'text-gold-ink hover:text-ink data-[force=hover]:text-ink',
}

// Frame = the outer layer (border colour, or the fill for solid buttons).
const frame: Record<ButtonVariant, string> = {
  solid: 'bg-gold-deep group-hover/btn:bg-gold-ink group-data-[force=hover]/btn:bg-gold-ink group-active/btn:bg-[#6c5130] group-data-[force=pressed]/btn:bg-[#6c5130]',
  outline: 'bg-gold',
  light: 'bg-gold-light/80 group-hover/btn:bg-gold-light group-data-[force=hover]/btn:bg-gold-light',
  dark: 'bg-night group-hover/btn:bg-night-3 group-data-[force=hover]/btn:bg-night-3',
  ghost: '',
}
// Fill = the inner layer, inset by the border width (outline variants only).
const fill: Partial<Record<ButtonVariant, string>> = {
  outline: 'bg-paper group-hover/btn:bg-gold-deep group-data-[force=hover]/btn:bg-gold-deep group-active/btn:bg-gold-ink group-data-[force=pressed]/btn:bg-gold-ink',
  light: 'bg-night/70 group-hover/btn:bg-gold-light group-data-[force=hover]/btn:bg-gold-light',
}

const sizes: Record<ButtonSize, string> = {
  sm: 'h-10 px-4 text-[15px] [--notch:7px]',
  md: 'h-12 px-6 text-base [--notch:9px]',
  lg: 'h-14 px-8 text-[17px] [--notch:11px]',
}

export function buttonClass(variant: ButtonVariant = 'solid', size: ButtonSize = 'md', className?: string) {
  return cx(base, text[variant], variant === 'ghost' ? sizes[size].replace(/px-\d+/, 'px-1') : sizes[size], className)
}

function Layers({ variant }: { variant: ButtonVariant }) {
  if (variant === 'ghost') return null
  return (
    <>
      <span aria-hidden className={cx('absolute inset-0 -z-10 notch-tl transition-colors duration-[var(--duration-fast)]', frame[variant])} />
      {fill[variant] && (
        <span aria-hidden className={cx('absolute inset-px -z-10 notch-tl transition-colors duration-[var(--duration-fast)]', fill[variant])} />
      )}
    </>
  )
}

type Common = { variant?: ButtonVariant; size?: ButtonSize; icon?: ReactNode; iconRight?: ReactNode; 'data-force'?: string }

export function Button({
  variant = 'solid',
  size = 'md',
  loading = false,
  icon,
  iconRight,
  className,
  children,
  disabled,
  type = 'button',
  ...rest
}: Common & ButtonHTMLAttributes<HTMLButtonElement> & { loading?: boolean }) {
  return (
    <button
      type={type}
      className={buttonClass(variant, size, className)}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...rest}
    >
      <Layers variant={variant} />
      {loading ? <LoaderCircle className="size-4 animate-spin" aria-hidden /> : icon}
      <span>{children}</span>
      {!loading && iconRight}
    </button>
  )
}

export function ButtonLink({ variant = 'solid', size = 'md', icon, iconRight, className, children, ...rest }: Common & LinkProps) {
  return (
    <Link className={buttonClass(variant, size, className)} {...rest}>
      <Layers variant={variant} />
      {icon}
      <span>{children}</span>
      {iconRight}
    </Link>
  )
}

/** Square icon-only button. Always pass an aria-label. */
export function IconButton({
  className,
  tone = 'default',
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { tone?: 'default' | 'dark' | 'glass'; 'aria-label': string; 'data-force'?: string }) {
  return (
    <button
      type="button"
      className={cx(
        'inline-flex size-11 shrink-0 items-center justify-center transition-[background-color,color,transform] duration-[var(--duration-fast)] active:scale-95 disabled:pointer-events-none disabled:opacity-35 data-[force=pressed]:scale-95',
        tone === 'default' && 'border border-line-strong bg-paper text-ink hover:border-gold hover:text-gold-ink data-[force=hover]:border-gold data-[force=hover]:text-gold-ink',
        tone === 'dark' && 'border border-smoke/30 text-smoke hover:border-gold-light hover:text-gold-light data-[force=hover]:border-gold-light on-dark',
        tone === 'glass' && 'bg-night/55 text-smoke backdrop-blur hover:bg-night/80 data-[force=hover]:bg-night/80 on-dark',
        'data-[force=focus]:outline-2 data-[force=focus]:outline-offset-3 data-[force=focus]:outline-gold-deep',
        className,
      )}
      {...rest}
    />
  )
}
