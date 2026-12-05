import { Hono } from 'hono'

import { EVENTS } from '../data'
import { slotsFor } from '../shared/availability'
import {
  validateAvailabilityQuery,
  validateContact,
  validateEnquiry,
  validateReservation,
  validateSubscribe,
  validateTickets,
  type FieldErrors,
} from '../shared/validation'

// The Worker in front of the static site. The form routes validate input and
// return a reference; connect them to your booking system, email or a D1 table
// to keep the bookings. Everything else falls through to the built assets.
type Env = {
  ASSETS: Fetcher
}

const app = new Hono<{ Bindings: Env }>()

const reference = (prefix: string) => `${prefix}-${Math.random().toString(36).slice(2, 7).toUpperCase()}`

async function readBody(req: Request): Promise<Record<string, unknown> | null> {
  try {
    const body = await req.json()
    return body && typeof body === 'object' && !Array.isArray(body) ? (body as Record<string, unknown>) : null
  } catch {
    return null
  }
}

const invalid = (fieldErrors: FieldErrors) =>
  Response.json({ error: 'Please check the highlighted fields.', fieldErrors }, { status: 422 })
const badJson = () => Response.json({ error: 'Send a JSON object.' }, { status: 400 })

app.get('/api/health', (c) => c.json({ ok: true }))

app.get('/api/events', (c) => c.json({ events: EVENTS.map(({ description: _d, ...e }) => e) }))

// GET /api/availability?date=YYYY-MM-DD&party=2
app.get('/api/availability', (c) => {
  const query = { date: c.req.query('date'), party: c.req.query('party') }
  const errors = validateAvailabilityQuery(query)
  if (Object.keys(errors).length) return invalid(errors)
  return c.json({ date: query.date, party: Number(query.party), slots: slotsFor(String(query.date), Number(query.party)) })
})

app.post('/api/reservations', async (c) => {
  const body = await readBody(c.req.raw)
  if (!body) return badJson()
  const errors = validateReservation(body)
  if (Object.keys(errors).length) return invalid(errors)
  const slot = slotsFor(String(body.date), Number(body.party)).find((s) => s.time === body.time)
  if (!slot?.available) {
    return c.json({ error: 'That time has just been booked. Choose another.', fieldErrors: { time: 'No tables left at this time.' } }, 409)
  }
  return c.json({ ok: true, reference: reference('VH') }, 201)
})

app.post('/api/event-bookings', async (c) => {
  const body = await readBody(c.req.raw)
  if (!body) return badJson()
  const errors = validateTickets(body)
  const event = EVENTS.find((e) => e.slug === body.event)
  if (!errors.event && !event) errors.event = 'That event is no longer on.'
  if (Object.keys(errors).length) return invalid(errors)
  if (event!.remaining === 0) return c.json({ error: `${event!.title} is sold out.` }, 409)
  if (Number(body.tickets) > event!.remaining) {
    return c.json(
      { error: `Only ${event!.remaining} tickets are left.`, fieldErrors: { tickets: `Choose ${event!.remaining} or fewer.` } },
      409,
    )
  }
  return c.json({ ok: true, reference: reference('EV'), total: event!.price * Number(body.tickets) }, 201)
})

app.post('/api/private-enquiries', async (c) => {
  const body = await readBody(c.req.raw)
  if (!body) return badJson()
  const errors = validateEnquiry(body)
  if (Object.keys(errors).length) return invalid(errors)
  return c.json({ ok: true, reference: reference('PE') }, 201)
})

app.post('/api/contact', async (c) => {
  const body = await readBody(c.req.raw)
  if (!body) return badJson()
  const errors = validateContact(body)
  if (Object.keys(errors).length) return invalid(errors)
  return c.json({ ok: true }, 201)
})

app.post('/api/subscribe', async (c) => {
  const body = await readBody(c.req.raw)
  if (!body) return badJson()
  const errors = validateSubscribe(body)
  if (Object.keys(errors).length) return invalid(errors)
  return c.json({ ok: true }, 201)
})

app.all('/api/*', (c) => c.json({ error: 'Not found' }, 404))

app.all('*', (c) => c.env.ASSETS.fetch(c.req.raw))

export default app
