import { AnimatePresence, motion, useReducedMotion } from 'motion/react'

import { PHOTOS, type PhotoKey } from '../data'
import { cx } from '../lib/cx'

export function StickyServicePhoto({ photo, showHint }: { photo: PhotoKey; showHint: boolean }) {
  const current = PHOTOS[photo]
  const reduceMotion = useReducedMotion()

  return (
    <div className="relative ml-5">
      <span
        aria-hidden
        className="pointer-events-none absolute border border-gold/80 -top-3 right-8 bottom-12 -left-3 sm:-top-[18px] sm:-left-[18px]"
      />
      <div className={cx('notch-br relative aspect-[4/5] overflow-hidden bg-night-2')}>
        <AnimatePresence initial={false}>
          <motion.img
            key={photo}
            src={current.src}
            alt={current.alt}
            loading="eager"
            decoding="async"
            draggable={false}
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 1.025 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.99 }}
            transition={{ opacity: { duration: reduceMotion ? 0.01 : 0.48, ease: 'easeInOut' }, scale: { duration: reduceMotion ? 0.01 : 0.65, ease: 'easeOut' } }}
            className="absolute inset-0 size-full object-cover"
          />
        </AnimatePresence>
        <AnimatePresence>
          {showHint && (
            <motion.p
              role="status"
              aria-live="polite"
              initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 5 }}
              transition={{ duration: reduceMotion ? 0.01 : 0.22 }}
              className="absolute bottom-4 left-4 right-4 rounded-sm bg-white/90 px-4 py-3 text-center text-sm text-night shadow-sm backdrop-blur-sm"
            >
              Take a moment to explore each style.
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
