import { AnimatePresence, MotionConfig, motion } from 'motion/react'
import { Suspense, lazy, useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router'

import { Footer } from './components/Footer'
import { Nav } from './components/Nav'
import { ToastProvider } from './components/Toast'
import { BookingsProvider } from './lib/bookings'
import { Bookings } from './pages/Bookings'
import { EventDetail } from './pages/EventDetail'
import { Events } from './pages/Events'
import { Gallery } from './pages/Gallery'
import { Home } from './pages/Home'
import { MenuPage } from './pages/Menu'
import { NotFound } from './pages/NotFound'
import { PrivateEvents } from './pages/PrivateEvents'
import { Reservations } from './pages/Reservations'
import { Visit } from './pages/Visit'

// The style guide is a developer page; load it on demand.
const Styleguide = lazy(() => import('./pages/Styleguide').then((m) => ({ default: m.Styleguide })))

function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const t = window.setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView({ block: 'start' }), 420)
      return () => window.clearTimeout(t)
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [pathname, hash])
  return null
}

function Pages() {
  const location = useLocation()
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.main
        id="main"
        tabIndex={-1}
        key={location.pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="flex-1 focus:outline-none"
      >
        <Routes location={location}>
          <Route index element={<Home />} />
          {/* New salon routes; legacy paths remain available while page content is converted. */}
          <Route path="offers" element={<Events />} />
          <Route path="offers/:slug" element={<EventDetail />} />
          <Route path="services" element={<MenuPage />} />
          <Route path="packages" element={<PrivateEvents />} />
          <Route path="appointments" element={<Reservations />} />
          <Route path="my-appointments" element={<Bookings />} />
          {/* Legacy aliases keep existing in-page links and bookmarks working. */}
          <Route path="events" element={<Events />} />
          <Route path="events/:slug" element={<EventDetail />} />
          <Route path="menu" element={<MenuPage />} />
          <Route path="private-events" element={<PrivateEvents />} />
          <Route path="reservations" element={<Reservations />} />
          <Route path="bookings" element={<Bookings />} />
          <Route path="gallery" element={<Gallery />} />
          <Route path="visit" element={<Visit />} />
          <Route path="styleguide" element={<Suspense fallback={<div className="min-h-svh bg-night" />}><Styleguide /></Suspense>} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </motion.main>
    </AnimatePresence>
  )
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <BookingsProvider>
          <ToastProvider>
            <ScrollToTop />
            <a href="#main" className="sr-only z-[100] bg-ink px-4 py-2 text-paper focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
              Skip to content
            </a>
            <div className="flex min-h-svh flex-col">
              <Nav />
              <Pages />
              <Footer />
            </div>
          </ToastProvider>
        </BookingsProvider>
      </BrowserRouter>
    </MotionConfig>
  )
}
