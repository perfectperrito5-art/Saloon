import { CalendarCheck, CheckCircle2, ConciergeBell, Info } from 'lucide-react'
import { useEffect, useState, type FormEvent } from 'react'
import { Link, useSearchParams } from 'react-router'

import { Button, ButtonLink } from '../components/Button'
import { Field, FormMessage, Input } from '../components/Field'
import { PageHero } from '../components/PageHero'
import { SlotPicker } from '../components/SlotPicker'
import { Stepper } from '../components/Stepper'
import { Eyebrow } from '../components/Typography'
import { RESERVATION, RESERVE_PAGE, SITE } from '../data'
import { getJson, postJson } from '../lib/api'
import { useBookings, type TableBooking } from '../lib/bookings'
import { cx } from '../lib/cx'
import { firstOpenDate, maxBookDate } from '../lib/dates'
import { formatDate, formatTime } from '../lib/format'
import type { Slot } from '../shared/availability'
import { dateError, validateReservation, type FieldErrors } from '../shared/validation'
import { useDocumentTitle } from '../lib/useDocumentTitle'

type Avail = { state: 'loading' } | { state: 'error'; message: string } | { state: 'ready'; slots: Slot[] }

export function Reservations() {
  useDocumentTitle('Reserve a table')
  const [params] = useSearchParams()
  const { add } = useBookings()
  const initialParty = Math.min(RESERVATION.maxParty, Math.max(1, Number(params.get('party')) || 2))
  const initialDate = params.get('date') && !dateError(params.get('date')) ? params.get('date')! : firstOpenDate()

  const [party, setParty] = useState(initialParty)
  const [date, setDate] = useState(initialDate)
  const [time, setTime] = useState(params.get('time') ?? '')
  const [area, setArea] = useState<string>(RESERVATION.areas[0].id)
  const [details, setDetails] = useState({ name: '', email: '', phone: '', notes: '' })
  const [avail, setAvail] = useState<Avail>({ state: 'loading' })
  const [errors, setErrors] = useState<FieldErrors>({})
  const [formError, setFormError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [confirmed, setConfirmed] = useState<TableBooking | null>(null)
  const [reload, setReload] = useState(0)

  useEffect(() => {
    const err = dateError(date)
    if (err) {
      setAvail({ state: 'error', message: err })
      return
    }
    let live = true
    setAvail({ state: 'loading' })
    // A short debounce so stepping through guests does not fire a request per click.
    const t = window.setTimeout(() => {
      getJson<{ slots: Slot[] }>(`/api/availability?${new URLSearchParams({ date, party: String(party) })}`).then((res) => {
        if (!live) return
        if (!res.ok) setAvail({ state: 'error', message: res.fieldErrors?.date ?? res.fieldErrors?.party ?? res.error })
        else setAvail({ state: 'ready', slots: res.data.slots })
      })
    }, 150)
    return () => {
      live = false
      window.clearTimeout(t)
    }
  }, [date, party, reload])

  // Drop a chosen time that is no longer available for the new date or party.
  useEffect(() => {
    if (avail.state === 'ready' && time && !avail.slots.find((s) => s.time === time)?.available) setTime('')
  }, [avail, time])

  const setDetail = (k: keyof typeof details) => (e: { target: { value: string } }) => setDetails((d) => ({ ...d, [k]: e.target.value }))

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    setFormError('')
    const body = { party, date, time, area, ...details }
    const local = validateReservation(body)
    setErrors(local)
    if (Object.keys(local).length) {
      setFormError('Please check the highlighted fields.')
      return
    }
    setSubmitting(true)
    const res = await postJson<{ reference: string }>('/api/reservations', body)
    setSubmitting(false)
    if (!res.ok) {
      setErrors(res.fieldErrors ?? {})
      setFormError(res.error)
      setReload((n) => n + 1)
      return
    }
    const booking: TableBooking = { kind: 'table', reference: res.data.reference, ...body, createdAt: new Date().toISOString() }
    add(booking)
    setConfirmed(booking)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const areaLabel = RESERVATION.areas.find((a) => a.id === area)?.label

  return (
    <>
      <PageHero photo="candles" eyebrow={RESERVE_PAGE.eyebrow} icon={ConciergeBell} title={confirmed ? 'See you soon' : RESERVE_PAGE.title}>
        <p>{confirmed ? 'Your table is booked. We have sent the details to your email.' : RESERVE_PAGE.intro}</p>
      </PageHero>

      <section className="bg-[linear-gradient(180deg,#ffffff_0%,#faf8f5_100%)] py-14 lg:py-24">
        <div className="container-page">
          {confirmed ? (
            <Confirmation booking={confirmed} onAnother={() => setConfirmed(null)} />
          ) : (
            <form onSubmit={submit} noValidate className="grid gap-12 lg:grid-cols-[1fr_22rem] lg:gap-16">
              <div className="flex flex-col gap-14">
                <Step n={1} title="Guests, date and seating">
                  <div className="grid gap-8 sm:grid-cols-2">
                    <div className="flex flex-col gap-2">
                      <span className="text-[15px] font-semibold">Guests</span>
                      <Stepper value={party} onChange={setParty} min={RESERVATION.minParty} max={RESERVATION.maxParty} label="Guests" unit={['guest', 'guests']} />
                      {party === RESERVATION.maxParty && (
                        <p className="flex gap-2 text-[15px] text-muted">
                          <Info className="mt-1 size-4 shrink-0 text-gold" aria-hidden />
                          <span>
                            {RESERVATION.largeGroupNote}{' '}
                            <Link to="/private-events#enquire" className="link-underline text-gold-ink">
                              Enquire
                            </Link>
                          </span>
                        </p>
                      )}
                    </div>
                    <Field label="Date" error={errors.date}>
                      {(p) => <Input {...p} type="date" value={date} min={firstOpenDate()} max={maxBookDate()} onChange={(e) => setDate(e.target.value)} />}
                    </Field>
                  </div>
                  <fieldset className="mt-8">
                    <legend className="mb-3 text-[15px] font-semibold">Where would you like to sit?</legend>
                    <div className="grid gap-3 sm:grid-cols-3">
                      {RESERVATION.areas.map((a) => (
                        <label
                          key={a.id}
                          className={cx(
                            'flex min-h-24 cursor-pointer flex-col justify-center border p-4 transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-gold-deep',
                            area === a.id ? 'border-gold-deep bg-gold-soft' : 'border-line-strong bg-paper hover:border-gold',
                          )}
                        >
                          <input type="radio" name="area" value={a.id} checked={area === a.id} onChange={() => setArea(a.id)} className="sr-only" />
                          <span className="font-display text-[1.15rem]">{a.label}</span>
                          <span className="mt-1 text-[15px] leading-snug text-muted">{a.note}</span>
                        </label>
                      ))}
                    </div>
                  </fieldset>
                </Step>

                <Step n={2} title="Choose a time" titleId="time-label">
                  {avail.state === 'error' ? (
                    <FormMessage tone="error">{avail.message}</FormMessage>
                  ) : avail.state === 'ready' && !avail.slots.some((s) => s.available) ? (
                    <FormMessage tone="error">
                      We are fully booked for {party} on {formatDate(date)}. Try another date, or walk in: the bar always keeps space.
                    </FormMessage>
                  ) : (
                    <SlotPicker slots={avail.state === 'ready' ? avail.slots : []} loading={avail.state === 'loading'} value={time} onChange={setTime} labelledBy="time-label" invalid={!!errors.time} />
                  )}
                  {errors.time && avail.state === 'ready' && <p className="mt-3 text-[15px] text-danger">{errors.time}</p>}
                  <p className="mt-4 text-[15px] text-muted">We hold tables for {RESERVATION.holdMinutes} minutes and ask for them back after two and a half hours.</p>
                </Step>

                <Step n={3} title="Your details">
                  <div className="grid gap-6 sm:grid-cols-2">
                    <Field label="Name" error={errors.name}>
                      {(p) => <Input {...p} autoComplete="name" value={details.name} onChange={setDetail('name')} />}
                    </Field>
                    <Field label="Email" error={errors.email}>
                      {(p) => <Input {...p} type="email" autoComplete="email" value={details.email} onChange={setDetail('email')} />}
                    </Field>
                    <Field label="Phone" optional error={errors.phone} hint="Only used if we need to reach you on the night.">
                      {(p) => <Input {...p} type="tel" autoComplete="tel" value={details.phone} onChange={setDetail('phone')} />}
                    </Field>
                    <Field label="Occasion or requests" optional error={errors.notes}>
                      {(p) => <Input {...p} value={details.notes} onChange={setDetail('notes')} placeholder="Birthday, allergies, a quiet corner" />}
                    </Field>
                  </div>
                </Step>
              </div>

              <aside aria-label="Booking summary" className="lg:sticky lg:top-28 lg:self-start">
                <div className="border border-gold/45 bg-paper p-6 shadow-[var(--shadow-card)] sm:p-8">
                  <Eyebrow icon={CalendarCheck}>Your table</Eyebrow>
                  <dl className="mt-6 divide-y divide-line border-y border-line">
                    {[
                      ['Guests', `${party} ${party === 1 ? 'guest' : 'guests'}`],
                      ['Date', dateError(date) ? 'Choose a date' : formatDate(date)],
                      ['Time', time ? formatTime(time) : 'Choose a time'],
                      ['Seating', areaLabel],
                    ].map(([k, v]) => (
                      <div key={k} className="flex justify-between gap-4 py-3">
                        <dt className="text-muted">{k}</dt>
                        <dd className="text-right font-display">{v}</dd>
                      </div>
                    ))}
                  </dl>
                  {formError && (
                    <div className="mt-5">
                      <FormMessage tone="error">{formError}</FormMessage>
                    </div>
                  )}
                  <Button type="submit" size="lg" loading={submitting} className="mt-6 w-full">
                    Book Now
                  </Button>
                  <p className="mt-4 text-[15px] text-muted">
                    No card needed. Questions? Call{' '}
                    <a href={SITE.phoneHref} className="link-underline text-gold-ink">
                      {SITE.phone}
                    </a>
                  </p>
                </div>
              </aside>
            </form>
          )}
        </div>
      </section>
    </>
  )
}

function Step({ n, title, titleId, children }: { n: number; title: string; titleId?: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={titleId ?? `step-${n}`}>
      <div className="mb-6 flex items-center gap-4 border-b border-line pb-4">
        <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-gold font-display text-gold-ink">{n}</span>
        <h2 id={titleId ?? `step-${n}`} className="font-display text-[1.75rem]">
          {title}
        </h2>
      </div>
      {children}
    </section>
  )
}

function Confirmation({ booking, onAnother }: { booking: TableBooking; onAnother: () => void }) {
  const area = RESERVATION.areas.find((a) => a.id === booking.area)?.label
  return (
    <div role="status" className="mx-auto flex max-w-2xl flex-col items-center border border-gold/45 bg-paper px-6 py-14 text-center shadow-[var(--shadow-card)] sm:px-12">
      <CheckCircle2 className="size-12 text-success" strokeWidth={1.3} aria-hidden />
      <h2 className="mt-6 font-display text-[2.4rem] leading-tight">Table for {booking.party}, booked</h2>
      <p className="mt-4 text-[1.2rem] text-muted">
        {formatDate(booking.date)} at {formatTime(booking.time)}, {area?.toLowerCase()}. Your reference is <strong className="text-ink">{booking.reference}</strong>.
      </p>
      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <ButtonLink to="/bookings" size="lg">
          My bookings
        </ButtonLink>
        <Button variant="outline" size="lg" onClick={onAnother}>
          Book another table
        </Button>
      </div>
    </div>
  )
}
