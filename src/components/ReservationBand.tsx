import { ConciergeBell } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router'

import { RESERVATION } from '../data'
import { cx } from '../lib/cx'
import { formatTime } from '../lib/format'
import { dateError } from '../shared/validation'
import { Button } from './Button'
import { Field, Input, Select } from './Field'
import { Reveal } from './Reveal'
import { SectionHeading } from './Typography'
import { firstOpenDate, maxBookDate } from '../lib/dates'

/** The cream "Make a reservation" band: party, date and time, then on to /reservations. */
export function ReservationBand({ className }: { className?: string }) {
  const navigate = useNavigate()
  const [party, setParty] = useState(2)
  const [date, setDate] = useState(firstOpenDate)
  const [time, setTime] = useState('19:00')
  const [error, setError] = useState('')

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const err = dateError(date)
    setError(err ?? '')
    if (err) return
    navigate(`/reservations?${new URLSearchParams({ party: String(party), date, time })}`)
  }

  return (
    <section aria-labelledby="reserve-title" className={cx('relative overflow-hidden bg-[linear-gradient(115deg,#ffffff_0%,var(--color-cream)_45%,var(--color-cream-2)_100%)] py-20 lg:py-28', className)}>
      <div className="container-page">
        <Reveal>
          <SectionHeading id="reserve-title" eyebrow="Get your experience" icon={ConciergeBell} title="Make a reservation" align="center" className="[&_h2]:uppercase [&_h2]:tracking-[0.01em]" />
        </Reveal>
        <Reveal delay={0.1}>
          <form onSubmit={submit} noValidate className="mx-auto mt-12 flex max-w-[66rem] flex-col items-center gap-10 lg:mt-14">
            <div className="grid w-full gap-4 sm:grid-cols-3 sm:gap-5">
              <Field label="Guests" hideLabel>
                {(p) => (
                  <Select {...p} value={party} onChange={(e) => setParty(Number(e.target.value))} className="border-gold/45 bg-paper/70">
                    {Array.from({ length: RESERVATION.maxParty }, (_, i) => i + 1).map((n) => (
                      <option key={n} value={n}>
                        {n} {n === 1 ? 'guest' : 'guests'}
                      </option>
                    ))}
                  </Select>
                )}
              </Field>
              <Field label="Date" hideLabel error={error}>
                {(p) => (
                  <Input
                    {...p}
                    type="date"
                    value={date}
                    min={firstOpenDate()}
                    max={maxBookDate()}
                    onChange={(e) => {
                      setDate(e.target.value)
                      setError('')
                    }}
                    className="border-gold/45 bg-paper/70"
                  />
                )}
              </Field>
              <Field label="Time" hideLabel>
                {(p) => (
                  <Select {...p} value={time} onChange={(e) => setTime(e.target.value)} className="border-gold/45 bg-paper/70">
                    {RESERVATION.times.map((t) => (
                      <option key={t} value={t}>
                        {formatTime(t)}
                      </option>
                    ))}
                  </Select>
                )}
              </Field>
            </div>
            <Button type="submit" size="lg" className="min-w-[10.5rem]">
              Book Now
            </Button>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
