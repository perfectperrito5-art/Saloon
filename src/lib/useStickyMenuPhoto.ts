import { useCallback, useEffect, useRef, useState, type PointerEvent } from 'react'
import { PHOTOS, type MenuItem, type PhotoKey } from '../data'

/**
 * Keeps the sticky service image in sync with the item being explored.
 * Scroll position is the default controller; deliberate pointer/focus/tap
 * interaction can temporarily select a row between scroll updates.
 */
export function useStickyMenuPhoto(items: MenuItem[], fallbackPhoto: PhotoKey) {
  const listRef = useRef<HTMLUListElement>(null)
  const itemSignature = `${fallbackPhoto}|${items.map((item) => `${item.name}:${item.photo}`).join('|')}`
  const [photo, setPhoto] = useState<PhotoKey>(items[0]?.photo ?? fallbackPhoto)
  const [showHint, setShowHint] = useState(false)
  const lastPointerMove = useRef(0)
  const lastPointer = useRef({ x: 0, y: 0 })
  const recentSelections = useRef<number[]>([])
  const hintCooldown = useRef(0)
  const hintTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    setPhoto(items[0]?.photo ?? fallbackPhoto)
  }, [itemSignature])

  useEffect(() => {
    const onPointerMove = (event: PointerEvent) => {
      const previous = lastPointer.current
      if (Math.abs(event.clientX - previous.x) + Math.abs(event.clientY - previous.y) > 2) {
        lastPointerMove.current = Date.now()
        lastPointer.current = { x: event.clientX, y: event.clientY }
      }
    }
    document.addEventListener('pointermove', onPointerMove, { passive: true })
    return () => document.removeEventListener('pointermove', onPointerMove)
  }, [])

  useEffect(() => {
    items.forEach((item) => {
      const image = new Image()
      image.src = PHOTOS[item.photo].src
    })
  }, [itemSignature])

  useEffect(() => {
    const list = listRef.current
    if (!list) return

    const visibleRows = new Map<Element, IntersectionObserverEntry>()
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) visibleRows.set(entry.target, entry)
        else visibleRows.delete(entry.target)
      })
      const visible = [...visibleRows.values()].sort((a, b) => {
          const center = window.innerHeight * 0.43
          return Math.abs(a.boundingClientRect.top + a.boundingClientRect.height / 2 - center)
            - Math.abs(b.boundingClientRect.top + b.boundingClientRect.height / 2 - center)
        })
      const active = visible[0]?.target as HTMLElement | undefined
      const nextPhoto = active?.dataset.menuPhoto as PhotoKey | undefined
      if (nextPhoto) setPhoto(nextPhoto)
    }, { root: null, rootMargin: '-30% 0px -45% 0px', threshold: 0 })

    list.querySelectorAll<HTMLElement>('[data-menu-photo]').forEach((row) => observer.observe(row))
    return () => observer.disconnect()
  }, [itemSignature])

  useEffect(() => () => {
    if (hintTimer.current) clearTimeout(hintTimer.current)
  }, [])

  const selectFromIntent = useCallback((nextPhoto: PhotoKey, countForHint = true) => {
    setPhoto(nextPhoto)
    if (!countForHint) return
    const now = Date.now()
    recentSelections.current = [...recentSelections.current.filter((time) => now - time < 1400), now]
    if (recentSelections.current.length >= 4 && now > hintCooldown.current) {
      setShowHint(true)
      hintCooldown.current = now + 8000
      if (hintTimer.current) clearTimeout(hintTimer.current)
      hintTimer.current = setTimeout(() => setShowHint(false), 2200)
      recentSelections.current = []
    }
  }, [])

  const onPointerEnter = useCallback((event: PointerEvent<HTMLElement>, nextPhoto: PhotoKey) => {
    if (event.pointerType === 'mouse' && Date.now() - lastPointerMove.current < 250) {
      selectFromIntent(nextPhoto, true)
    } else if (event.pointerType === 'touch') {
      selectFromIntent(nextPhoto, false)
    }
  }, [selectFromIntent])

  const onFocus = useCallback((nextPhoto: PhotoKey) => selectFromIntent(nextPhoto, false), [selectFromIntent])

  return { listRef, photo, showHint, onPointerEnter, onFocus }
}
