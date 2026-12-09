import { CalendarCheck, Menu, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link, NavLink, useLocation } from 'react-router'

import { NAV, SITE } from '../data'
import { useBookings } from '../lib/bookings'
import { cx } from '../lib/cx'
import { useScrolled } from '../lib/useScrolled'
import { ButtonLink, IconButton } from './Button'
import { Logo } from './Logo'
import { useFocusTrap } from './Modal'

const linkClass = ({ isActive }: { isActive: boolean }) =>
  cx(
    'eyebrow relative inline-flex h-11 items-center px-1 text-[11.5px] transition-colors after:absolute after:inset-x-1 after:bottom-2 after:h-px after:origin-left after:bg-gold-light after:transition-transform after:duration-300',
    isActive ? 'text-gold-light after:scale-x-100' : 'text-smoke/85 after:scale-x-0 hover:text-smoke hover:after:scale-x-100',
  )

export function Nav() {
  const scrolled = useScrolled(40)
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const { bookings } = useBookings()
  const active = bookings.filter((b) => !b.cancelled).length

  useEffect(() => setOpen(false), [pathname])

  return (
    <header
      className={cx(
        'on-dark fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-[var(--duration-base)]',
        scrolled ? 'bg-night/92 shadow-[0_1px_0_rgb(176_141_87/0.25)] backdrop-blur-md' : 'bg-transparent',
      )}
    >
      <nav aria-label="Main" className={cx('container-page grid grid-cols-[1fr_auto_1fr] items-center transition-[height] duration-300', scrolled ? 'h-[72px]' : 'h-[88px] xl:h-[104px]')}>
        <div className="flex items-center gap-5">
          <IconButton tone="dark" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(true)} className="xl:hidden">
            <Menu className="size-5" />
          </IconButton>
          <ul className="hidden items-center gap-6 xl:flex">
            {NAV.slice(0, 3).map((n) => (
              <li key={n.to}>
                <NavLink to={n.to} className={linkClass}>
                  {n.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
        <Link to="/" aria-label={`${SITE.name}, home`} className="inline-flex min-h-11 items-center px-2">
          <Logo size={scrolled ? 'sm' : 'md'} />
        </Link>
        <div className="flex items-center justify-end gap-6">
          <ul className="hidden items-center gap-6 xl:flex">
            {NAV.slice(3).map((n) => (
              <li key={n.to}>
                <NavLink to={n.to} className={linkClass}>
                  {n.label}
                </NavLink>
              </li>
            ))}
            <li>
              <NavLink to="/my-appointments" className={linkClass}>
                My Appointments{active > 0 && <span className="ml-1.5 inline-flex size-5 items-center justify-center rounded-full bg-gold-deep text-[10px] tracking-normal text-white">{active}</span>}
              </NavLink>
            </li>
          </ul>
          <span className="hidden xl:block">
            <ButtonLink to="/appointments" variant="light" size="sm">
              Book Appointment
            </ButtonLink>
          </span>
          <Link
            to="/appointments"
            aria-label="Book an appointment"
            className="inline-flex size-11 items-center justify-center border border-smoke/30 text-smoke transition-colors hover:border-gold-light hover:text-gold-light xl:hidden"
          >
            <CalendarCheck className="size-5" />
          </Link>
        </div>
      </nav>
      <MobileMenu open={open} onClose={() => setOpen(false)} bookings={active} />
    </header>
  )
}

function MobileMenu({ open, onClose, bookings }: { open: boolean; onClose: () => void; bookings: number }) {
  return createPortal(<AnimatePresence>{open && <MenuPanel onClose={onClose} bookings={bookings} />}</AnimatePresence>, document.body)
}

function MenuPanel({ onClose, bookings }: { onClose: () => void; bookings: number }) {
  const ref = useRef<HTMLDivElement>(null)
  useFocusTrap(true, ref, onClose)
  const items = [...NAV, { to: '/appointments', label: 'Book Appointment' }, { to: '/my-appointments', label: bookings ? `My Appointments (${bookings})` : 'My Appointments' }]
  return (
    <motion.div
      ref={ref}
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      className="on-dark fixed inset-0 z-[70] flex flex-col overflow-y-auto bg-night text-smoke"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
    >
      <div className="container-page flex h-[88px] shrink-0 items-center justify-between">
        <Logo size="sm" />
        <IconButton tone="dark" aria-label="Close menu" onClick={onClose}>
          <X className="size-5" />
        </IconButton>
      </div>
      <ul className="container-page flex flex-1 flex-col justify-center gap-1 pb-16">
        {items.map((n, i) => (
          <motion.li key={n.to} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.04 * i + 0.05, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}>
            <NavLink
              to={n.to}
              onClick={onClose}
              className={({ isActive }) => cx('flex min-h-14 items-center border-b border-smoke/10 font-display text-[2rem]', isActive ? 'text-gold-light' : 'text-smoke')}
            >
              {n.label}
            </NavLink>
          </motion.li>
        ))}
      </ul>
      <p className="container-page pb-8 text-smoke/70">
        {SITE.address.join(', ')}
        <br />
        <a href={SITE.phoneHref} className="link-underline text-smoke">
          {SITE.phone}
        </a>
      </p>
    </motion.div>
  )
}
