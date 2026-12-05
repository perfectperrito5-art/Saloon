// Checks shared by the forms (instant feedback) and the Worker (the real gate).
import { EVENT_TYPES, HOURS, RESERVATION, SPACES } from '../data'

export type FieldErrors = Record<string, string>
type Body = Record<string, unknown>

const str = (v: unknown) => (typeof v === 'string' ? v.trim() : '')
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const DATE = /^\d{4}-\d{2}-\d{2}$/

export function validEmail(v: unknown) {
  return EMAIL.test(str(v))
}

function requireName(body: Body, errors: FieldErrors) {
  const name = str(body.name)
  if (!name) errors.name = 'Enter your name.'
  else if (name.length > 80) errors.name = 'Keep your name under 80 characters.'
}

function requireEmail(body: Body, errors: FieldErrors) {
  if (!str(body.email)) errors.email = 'Enter your email address.'
  else if (!validEmail(body.email)) errors.email = 'Enter a valid email address, like name@example.com.'
}

function optionalPhone(body: Body, errors: FieldErrors) {
  const phone = str(body.phone)
  if (phone && !/^[+()\d\s-]{7,20}$/.test(phone)) errors.phone = 'Enter a phone number with 7 to 20 digits.'
}

/** Parses YYYY-MM-DD as a local date at noon, or null. */
export function parseDate(v: unknown) {
  const s = str(v)
  if (!DATE.test(s)) return null
  const [y, m, d] = s.split('-').map(Number)
  const date = new Date(y, m - 1, d, 12)
  return date.getMonth() === m - 1 ? date : null
}

function startOfToday(now = new Date()) {
  return new Date(now.getFullYear(), now.getMonth(), now.getDate(), 12)
}

export function isOpenOn(date: Date) {
  return HOURS[date.getDay()].open !== null
}

/** Checks the date of a table booking: real, not past, within the window, open. */
export function dateError(v: unknown, now = new Date()): string | null {
  const date = parseDate(v)
  if (!date) return 'Choose a date.'
  const today = startOfToday(now)
  // Allow one day of slack for visitors west of the Worker's timezone.
  if (date.getTime() < today.getTime() - 86_400_000) return 'That date has passed. Choose today or later.'
  if (date.getTime() > today.getTime() + RESERVATION.windowDays * 86_400_000)
    return `We take bookings up to ${RESERVATION.windowDays} days ahead.`
  if (!isOpenOn(date)) return `We are closed on ${HOURS[date.getDay()].day}s. Choose another day.`
  return null
}

export function validateAvailabilityQuery(body: Body): FieldErrors {
  const errors: FieldErrors = {}
  const de = dateError(body.date)
  if (de) errors.date = de
  const party = Number(body.party)
  if (!Number.isInteger(party) || party < RESERVATION.minParty || party > RESERVATION.maxParty)
    errors.party = `Choose between ${RESERVATION.minParty} and ${RESERVATION.maxParty} guests.`
  return errors
}

export function validateReservation(body: Body): FieldErrors {
  const errors = validateAvailabilityQuery(body)
  if (!RESERVATION.times.includes(str(body.time))) errors.time = 'Choose a time.'
  if (!RESERVATION.areas.some((a) => a.id === str(body.area))) errors.area = 'Choose where you would like to sit.'
  requireName(body, errors)
  requireEmail(body, errors)
  optionalPhone(body, errors)
  if (str(body.notes).length > 500) errors.notes = 'Keep notes under 500 characters.'
  return errors
}

export function validateTickets(body: Body, maxTickets = 8): FieldErrors {
  const errors: FieldErrors = {}
  if (!str(body.event)) errors.event = 'Choose an event.'
  const tickets = Number(body.tickets)
  if (!Number.isInteger(tickets) || tickets < 1) errors.tickets = 'Choose at least one ticket.'
  else if (tickets > maxTickets) errors.tickets = `You can book up to ${maxTickets} tickets at a time.`
  requireName(body, errors)
  requireEmail(body, errors)
  return errors
}

export function validateEnquiry(body: Body): FieldErrors {
  const errors: FieldErrors = {}
  requireName(body, errors)
  requireEmail(body, errors)
  optionalPhone(body, errors)
  if (!SPACES.some((s) => s.slug === str(body.space)) && str(body.space) !== 'any') errors.space = 'Choose a space.'
  if (!EVENT_TYPES.includes(str(body.type))) errors.type = 'Choose the kind of event.'
  const guests = Number(body.guests)
  if (!Number.isInteger(guests) || guests < 8) errors.guests = 'Private events start at 8 guests.'
  else if (guests > 250) errors.guests = 'Our largest space holds 180 standing. Call us for bigger events.'
  const date = parseDate(body.date)
  if (!date) errors.date = 'Choose a date.'
  else if (date.getTime() < startOfToday().getTime() - 86_400_000) errors.date = 'That date has passed.'
  const message = str(body.message)
  if (message.length > 2000) errors.message = 'Keep your message under 2,000 characters.'
  return errors
}

export function validateContact(body: Body): FieldErrors {
  const errors: FieldErrors = {}
  requireName(body, errors)
  requireEmail(body, errors)
  const message = str(body.message)
  if (message.length < 10) errors.message = 'Write at least 10 characters so we can help.'
  else if (message.length > 2000) errors.message = 'Keep your message under 2,000 characters.'
  return errors
}

export function validateSubscribe(body: Body): FieldErrors {
  const errors: FieldErrors = {}
  requireEmail(body, errors)
  return errors
}
