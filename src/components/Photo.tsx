import { PHOTOS, type PhotoKey } from '../data'
import { cx } from '../lib/cx'

/** Every image on the site goes through this component and PHOTOS in data.ts. */
export function Photo({
  photo,
  className,
  imgClassName,
  eager,
  sizes = '(min-width: 1024px) 50vw, 100vw',
  decorative,
}: {
  photo: PhotoKey
  className?: string
  imgClassName?: string
  eager?: boolean
  sizes?: string
  decorative?: boolean
}) {
  const p = PHOTOS[photo]
  return (
    <div className={cx('overflow-hidden bg-night-2', !className?.includes('absolute') && 'relative', className)}>
      <img
        src={p.src}
        alt={decorative ? '' : p.alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        sizes={sizes}
        className={cx('absolute inset-0 size-full object-cover', imgClassName)}
      />
    </div>
  )
}

/**
 * A photo with the reference's offset gold frame and a cut corner.
 * `frame` says which corner the hairline frame pokes out from.
 */
export function FramedPhoto({
  photo,
  frame = 'top-left',
  className,
  ratio = 'aspect-[4/5]',
  eager,
}: {
  photo: PhotoKey
  frame?: 'top-left' | 'bottom-right'
  className?: string
  ratio?: string
  eager?: boolean
}) {
  return (
    <div className={cx('relative', className)}>
      <span
        aria-hidden
        className={cx(
          'pointer-events-none absolute border border-gold/80',
          frame === 'top-left' ? '-top-3 right-8 bottom-12 -left-3 sm:-top-[18px] sm:-left-[18px]' : 'top-12 -right-3 -bottom-3 left-8 sm:-right-[18px] sm:-bottom-[18px]',
        )}
      />
      <Photo photo={photo} className={cx('relative', ratio, frame === 'top-left' ? 'notch-br' : 'notch-tl [--notch:var(--notch-lg)]')} eager={eager} />
    </div>
  )
}
