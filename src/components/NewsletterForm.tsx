import { ArrowRight } from 'lucide-react'
import { useState, type FormEvent } from 'react'

import { postJson } from '../lib/api'
import { cx } from '../lib/cx'
import { validEmail } from '../shared/validation'

/** Footer email signup. Posts to /api/subscribe. */
export function NewsletterForm({ className }: { className?: string }) {
  const [email, setEmail] = useState('')
  const [state, setState] = useState<'idle' | 'loading' | 'done' | 'error'>('idle')
  const [error, setError] = useState('')

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    if (!validEmail(email)) {
      setState('error')
      setError('Enter a valid email address.')
      return
    }
    setState('loading')
    const res = await postJson('/api/subscribe', { email })
    if (res.ok) {
      setState('done')
      setEmail('')
    } else {
      setState('error')
      setError(res.fieldErrors?.email ?? res.error)
    }
  }

  return (
    <form onSubmit={submit} noValidate className={cx('w-full', className)}>
      <label htmlFor="newsletter-email" className="eyebrow text-gold-light">
        Beauty notes from PERFECT
      </label>
      <div className="mt-4 flex border-b border-smoke/40 focus-within:border-gold-light">
        <input
          id="newsletter-email"
          type="email"
          autoComplete="email"
          placeholder="Your email address"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value)
            if (state !== 'loading') setState('idle')
          }}
          aria-invalid={state === 'error' || undefined}
          aria-describedby="newsletter-status"
          className="h-12 min-w-0 flex-1 bg-transparent text-[17px] text-smoke placeholder:text-smoke/55 focus:outline-none"
        />
        <button
          type="submit"
          disabled={state === 'loading'}
          aria-label="Subscribe"
          className="inline-flex size-12 items-center justify-center text-gold-light transition-transform hover:translate-x-0.5 disabled:opacity-50"
        >
          <ArrowRight className="size-5" />
        </button>
      </div>
      <p id="newsletter-status" role="status" className={cx('mt-2 min-h-6 text-[15px]', state === 'error' ? 'text-[#f0a08f]' : 'text-smoke/75')}>
        {state === 'done' ? 'You are on the list. See you soon.' : state === 'error' ? error : state === 'loading' ? 'Signing you up…' : ''}
      </p>
    </form>
  )
}
