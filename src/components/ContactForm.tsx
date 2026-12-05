import { useState, type FormEvent } from 'react'

import { postJson } from '../lib/api'
import { validateContact, type FieldErrors } from '../shared/validation'
import { Button } from './Button'
import { Field, FormMessage, Input, Textarea } from './Field'

/** General enquiries. Posts to /api/contact. */
export function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState<FieldErrors>({})
  const [status, setStatus] = useState<{ tone: 'error' | 'success'; text: string } | null>(null)
  const [loading, setLoading] = useState(false)
  const set = (k: keyof typeof form) => (e: { target: { value: string } }) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    setStatus(null)
    const local = validateContact(form)
    setErrors(local)
    if (Object.keys(local).length) return setStatus({ tone: 'error', text: 'Please check the highlighted fields.' })
    setLoading(true)
    const res = await postJson('/api/contact', form)
    setLoading(false)
    if (!res.ok) {
      setErrors(res.fieldErrors ?? {})
      return setStatus({ tone: 'error', text: res.error })
    }
    setForm({ name: '', email: '', message: '' })
    setStatus({ tone: 'success', text: 'Thank you. We reply to every message within a day.' })
  }

  return (
    <form onSubmit={submit} noValidate className="grid gap-6 sm:grid-cols-2">
      <Field label="Name" error={errors.name}>
        {(p) => <Input {...p} autoComplete="name" value={form.name} onChange={set('name')} />}
      </Field>
      <Field label="Email" error={errors.email}>
        {(p) => <Input {...p} type="email" autoComplete="email" value={form.email} onChange={set('email')} />}
      </Field>
      <Field label="Message" error={errors.message} className="sm:col-span-2">
        {(p) => <Textarea {...p} value={form.message} onChange={set('message')} />}
      </Field>
      {status && (
        <div className="sm:col-span-2">
          <FormMessage tone={status.tone}>{status.text}</FormMessage>
        </div>
      )}
      <div className="sm:col-span-2">
        <Button type="submit" size="lg" loading={loading}>
          Send message
        </Button>
      </div>
    </form>
  )
}
