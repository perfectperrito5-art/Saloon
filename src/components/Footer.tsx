import { Link } from 'react-router'

import { HOURS, NAV, SITE } from '../data'
import { hoursLabel } from '../lib/hours'
import { Logo } from './Logo'
import { NewsletterForm } from './NewsletterForm'

export function Footer() {
  return (
    <footer className="on-dark bg-night text-smoke">
      <div className="container-page grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr_1.3fr] lg:py-20">
        <div>
          <Logo />
          <p className="mt-6 max-w-xs text-smoke/75">{SITE.tagline}</p>
          <address className="mt-6 not-italic text-smoke/75">
            {SITE.address.map((l) => (
              <span key={l} className="block">
                {l}
              </span>
            ))}
            <a href={SITE.phoneHref} className="link-underline mt-2 inline-flex min-h-10 items-center text-smoke">
              {SITE.phone}
            </a>
            <br />
            <a href={`mailto:${SITE.email}`} className="link-underline inline-flex min-h-10 items-center text-smoke">
              {SITE.email}
            </a>
          </address>
        </div>
        <div>
          <h2 className="eyebrow text-gold-light">Visit</h2>
          <ul className="mt-5 space-y-0.5">
            {[...NAV, { to: '/appointments', label: 'Book Appointment' }, { to: '/my-appointments', label: 'My Appointments' }].map((n) => (
              <li key={n.to}>
                <Link to={n.to} className="link-underline inline-flex min-h-10 min-w-11 items-center text-smoke/85 hover:text-smoke">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="eyebrow text-gold-light">Hours</h2>
          <dl className="mt-5 space-y-2 text-[16px]">
            {[1, 2, 3, 4, 5, 6, 0].map((d) => (
              <div key={d} className="flex justify-between gap-4">
                <dt className="text-smoke/75">{HOURS[d].day.slice(0, 3)}</dt>
                <dd>{hoursLabel(HOURS[d].open, HOURS[d].close)}</dd>
              </div>
            ))}
          </dl>
        </div>
        <NewsletterForm />
      </div>
      <div className="border-t border-smoke/10">
        <div className="container-page flex flex-col gap-2 py-6 text-[15px] text-smoke/70 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {SITE.name}. Please drink responsibly.
          </p>
          <div className="flex gap-6">
            <a href={SITE.instagram} target="_blank" rel="noreferrer" className="link-underline inline-flex min-h-10 items-center hover:text-smoke">
              Instagram
            </a>
            <Link to="/styleguide" className="link-underline inline-flex min-h-10 items-center hover:text-smoke">
              Style guide
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
