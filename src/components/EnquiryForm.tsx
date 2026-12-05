import { CheckCircle2 } from 'lucide-react'
import { useState, type FormEvent } from 'react'

import { EVENT_TYPES, SPACES } from '../data'
import { postJson } from '../lib/api'
import { firstOpenDate } from '../lib/dates'
import { formatDate } from '../lib/format'
import { validateEnquiry, type FieldErrors } from '../shared/validation'
import { Button } from './Button'
import { Field, FormMessage, Input, Select, Textarea } from './Field'

/** Private event enquiry. Posts to /api/private-enquiries. */
export function EnquiryForm({ initialSpace }: { initialSpace?: string }) {
  const [form, setForm] = useState({
    space: SPACES.some((s) => s.slug === initialSpace) ? initialSpace! : 'any',
    type: EVENT_TYPES[0],
    guests: '30',
    date: firstOpenDate(),
    name: '',
    email: '',
    phone: '',
    message: '',
  })
  const [errors, setErrors] = useState<FieldErrors>({})
  const [formError, setFormError] = useState('')
  const [loading, setLoading] = useState(false)
  const [reference, setReference] = useState('')

  const set = (k: keyof typeof form) => (e: { target: { value: string } }) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    setFormError('')
    const body = { ...form, guests: Number(form.guests) }
    const local = validateEnquiry(body)
    setErrors(local)
    if (Object.keys(local).length) {
      setFormError('Please check the highlighted fields.')
      return
    }
    setLoading(true)
    const res = await postJson<{ reference: string }>('/api/private-enquiries', body)
    setLoading(false)
    if (!res.ok) {
      setErrors(res.fieldErrors ?? {})
      setFormError(res.error)
      return
    }
    setReference(res.data.reference)
  }

  if (reference) {
    const space = SPACES.find((s) => s.slug === form.space)
    return (
      <div role="status" className="flex flex-col items-center py-10 text-center">
        <CheckCircle2 className="size-11 text-success" strokeWidth={1.4} aria-hidden />
        <h3 className="mt-5 font-display text-[2rem]">Thank you, {form.name.split(' ')[0]}</h3>
        <p className="mt-3 max-w-md text-[1.1rem] text-muted">
          Our events team will reply within one working day about your {form.type.toLowerCase()} for {form.guests} guests
          {space ? ` in ${space.name}` : ''} on {formatDate(form.date)}. Your reference is <strong className="text-ink">{reference}</strong>.
        </p>
        <Button variant="outline" className="mt-8" onClick={() => setReference('')}>
          Send another enquiry
        </Button>
      </div>
    )
  }

  return (
    <form onSubmit={submit} noValidate className="grid gap-6 sm:grid-cols-2">
      <Field label="Space" error={errors.space}>
        {(p) => (
          <Select {...p} value={form.space} onChange={set('space')}>
            <option value="any">Not sure yet</option>
            {SPACES.map((s) => (
              <option key={s.slug} value={s.slug}>
                {s.name}
              </option>
            ))}
          </Select>
        )}
      </Field>
      <Field label="Kind of event" error={errors.type}>
        {(p) => (
          <Select {...p} value={form.type} onChange={set('type')}>
            {EVENT_TYPES.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </Select>
        )}
      </Field>
      <Field label="Guests" error={errors.guests} hint="From 8 guests.">
        {(p) => <Input {...p} type="number" inputMode="numeric" min={8} max={250} value={form.guests} onChange={set('guests')} />}
      </Field>
      <Field label="Preferred date" error={errors.date}>
        {(p) => <Input {...p} type="date" min={firstOpenDate()} value={form.date} onChange={set('date')} />}
      </Field>
      <Field label="Name" error={errors.name}>
        {(p) => <Input {...p} autoComplete="name" value={form.name} onChange={set('name')} />}
      </Field>
      <Field label="Email" error={errors.email}>
        {(p) => <Input {...p} type="email" autoComplete="email" value={form.email} onChange={set('email')} />}
      </Field>
      <Field label="Phone" optional error={errors.phone} className="sm:col-span-2">
        {(p) => <Input {...p} type="tel" autoComplete="tel" value={form.phone} onChange={set('phone')} />}
      </Field>
      <Field label="Tell us about the night" optional error={errors.message} className="sm:col-span-2">
        {(p) => <Textarea {...p} value={form.message} onChange={set('message')} placeholder="Timings, food, music, anything we should know" />}
      </Field>
      {formError && (
        <div className="sm:col-span-2">
          <FormMessage tone="error">{formError}</FormMessage>
        </div>
      )}
      <div className="flex justify-center sm:col-span-2">
        <Button type="submit" size="lg" loading={loading} className="min-w-[13rem]">
          Send enquiry
        </Button>
      </div>
    </form>
  )
}
