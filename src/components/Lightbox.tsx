import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'

import { PHOTOS, type PhotoKey } from '../data'
import { IconButton } from './Button'
import { useFocusTrap } from './Modal'

export type LightboxItem = { photo: PhotoKey; caption: string }

/** Full-screen photo viewer. Arrow keys move, Esc closes, focus is trapped and restored. */
export function Lightbox({ items, index, onIndex, onClose }: { items: LightboxItem[]; index: number | null; onIndex: (i: number) => void; onClose: () => void }) {
  return createPortal(
    <AnimatePresence>{index !== null && items[index] && <Viewer items={items} index={index} onIndex={onIndex} onClose={onClose} />}</AnimatePresence>,
    document.body,
  )
}

function Viewer({ items, index, onIndex, onClose }: { items: LightboxItem[]; index: number; onIndex: (i: number) => void; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null)
  useFocusTrap(true, ref, onClose)
  const item = items[index]
  const go = (d: number) => onIndex((index + d + items.length) % items.length)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })
  return (
    <motion.div
      ref={ref}
      role="dialog"
      aria-modal="true"
      aria-label={`Photo ${index + 1} of ${items.length}: ${item.caption}`}
      className="on-dark fixed inset-0 z-[85] flex flex-col bg-scrim/95 text-smoke"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <p className="eyebrow text-gold-light" aria-live="polite">
          {index + 1} / {items.length}
        </p>
        <IconButton tone="dark" aria-label="Close photo" onClick={onClose} data-autofocus>
          <X className="size-5" />
        </IconButton>
      </div>
      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-20">
        <AnimatePresence mode="wait" initial={false}>
          <motion.img
            key={item.photo + index}
            src={PHOTOS[item.photo].src}
            alt={PHOTOS[item.photo].alt}
            className="max-h-full max-w-full object-contain"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          />
        </AnimatePresence>
        <IconButton tone="glass" aria-label="Previous photo" onClick={() => go(-1)} className="absolute top-1/2 left-3 -translate-y-1/2 sm:left-6">
          <ChevronLeft className="size-5" />
        </IconButton>
        <IconButton tone="glass" aria-label="Next photo" onClick={() => go(1)} className="absolute top-1/2 right-3 -translate-y-1/2 sm:right-6">
          <ChevronRight className="size-5" />
        </IconButton>
      </div>
      <p className="px-6 py-5 text-center font-display text-xl">{item.caption}</p>
    </motion.div>
  )
}
