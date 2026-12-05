import { CalendarDays, Heart, Music2, Palette, Sparkles, Wine } from 'lucide-react'
import { motion } from 'motion/react'
import { useState, type ReactNode } from 'react'

import { Accordion } from '../components/Accordion'
import { Badge, Chip, type BadgeTone } from '../components/Badge'
import { Button, IconButton, type ButtonSize, type ButtonVariant } from '../components/Button'
import { EmptyState, Skeleton } from '../components/EmptyState'
import { EventRow } from '../components/EventRow'
import { Field, FormMessage, Input, Select, Textarea } from '../components/Field'
import { Lightbox } from '../components/Lightbox'
import { Logo } from '../components/Logo'
import { Modal } from '../components/Modal'
import { NewsletterForm } from '../components/NewsletterForm'
import { PageHero } from '../components/PageHero'
import { FramedPhoto, Photo } from '../components/Photo'
import { SlotPicker } from '../components/SlotPicker'
import { SpaceFeature } from '../components/SpaceFeature'
import { Stepper } from '../components/Stepper'
import { Tabs, tabPanelProps } from '../components/Tabs'
import { TicketDialog } from '../components/TicketDialog'
import { useToast } from '../components/Toast'
import { Eyebrow, GoldRule, SectionHeading } from '../components/Typography'
import { EVENTS, FAQ, GALLERY, SPACES, type VenueEvent } from '../data'
import { cx } from '../lib/cx'
import { slotsFor } from '../shared/availability'
import { firstOpenDate } from '../lib/dates'
import { MenuRow } from './Menu'
import { MENU } from '../data'
import { useDocumentTitle } from '../lib/useDocumentTitle'

// Mirrors @theme in src/styles.css.
const COLORS: { group: string; items: { name: string; token: string; hex: string; use: string }[] }[] = [
  {
    group: 'Surfaces',
    items: [
      { name: 'Paper', token: 'paper', hex: '#ffffff', use: 'Page background' },
      { name: 'Cream', token: 'cream', hex: '#f3ede5', use: 'Reservation band, skeletons' },
      { name: 'Cream 2', token: 'cream-2', hex: '#e9e1d6', use: 'Band gradient end' },
      { name: 'Line', token: 'line', hex: '#e7e2db', use: 'Row dividers' },
      { name: 'Line strong', token: 'line-strong', hex: '#cfc6ba', use: 'Input and chip borders' },
    ],
  },
  {
    group: 'Text',
    items: [
      { name: 'Ink', token: 'ink', hex: '#17120f', use: 'Headings and body' },
      { name: 'Ink 2', token: 'ink-2', hex: '#2b221c', use: 'Long-form body' },
      { name: 'Muted', token: 'muted', hex: '#5f5750', use: 'Secondary text (7.1:1)' },
      { name: 'Faint', token: 'faint', hex: '#9a9189', use: 'Placeholders, decoration only' },
    ],
  },
  {
    group: 'Brass',
    items: [
      { name: 'Gold', token: 'gold', hex: '#b08d57', use: 'Frames, rules, icons, large type' },
      { name: 'Gold ink', token: 'gold-ink', hex: '#7d5e35', use: 'Small gold text on light (6.0:1)' },
      { name: 'Gold deep', token: 'gold-deep', hex: '#8c6a3d', use: 'Button fill under white text (5.0:1)' },
      { name: 'Gold light', token: 'gold-light', hex: '#d4b37c', use: 'Gold text on night (8.2:1)' },
      { name: 'Gold soft', token: 'gold-soft', hex: '#f4ede2', use: 'Selected cards, gold badges' },
    ],
  },
  {
    group: 'Night',
    items: [
      { name: 'Night', token: 'night', hex: '#16110e', use: 'Nav, footer, hero base' },
      { name: 'Night 2', token: 'night-2', hex: '#241a15', use: 'Photo wells' },
      { name: 'Night 3', token: 'night-3', hex: '#34271f', use: 'Dark button hover' },
      { name: 'Smoke', token: 'smoke', hex: '#e9e1d6', use: 'Text on night' },
      { name: 'Scrim', token: 'scrim', hex: '#0f0b09', use: 'Overlays' },
    ],
  },
  {
    group: 'Status',
    items: [
      { name: 'Success', token: 'success', hex: '#3f6b4b', use: 'Confirmations' },
      { name: 'Danger', token: 'danger', hex: '#a23b2c', use: 'Errors, sold out' },
    ],
  },
]

const TYPE = [
  { label: 'Display (hero)', spec: 'Playfair 400, clamp 50–92px', el: <p className="font-display text-display">Every Night</p> },
  { label: 'Section title', spec: 'Playfair 400, 60px', el: <p className="font-display text-[2.5rem] sm:text-5xl lg:text-[3.75rem]">Our Events Lineup</p> },
  { label: 'Feature title', spec: 'Playfair 400, 51px', el: <p className="font-display text-[2.4rem] lg:text-[3.2rem]">Riverside Garden</p> },
  { label: 'Row title', spec: 'Playfair 600, 26px', el: <p className="font-display text-[1.6rem] font-semibold">Hidden Nights</p> },
  { label: 'Lead', spec: 'Crimson Pro 400, 19px', el: <p className="text-[1.2rem] text-muted">A serene escape by the water, with festoon lights and olive trees.</p> },
  { label: 'Body', spec: 'Crimson Pro 400, 17px', el: <p>Tell us about allergies when you order.</p> },
  { label: 'Small', spec: 'Crimson Pro 400, 15px', el: <p className="text-[15px] text-muted">We hold tables for 15 minutes.</p> },
  { label: 'Eyebrow', spec: 'Crimson Pro 600, 11px, 0.34em tracking, capitals', el: <Eyebrow icon={CalendarDays}>Events</Eyebrow> },
]

const SPACING = [4, 8, 12, 16, 24, 32, 48, 64, 96, 128]
const SHADOWS = [
  { name: 'card', value: 'var(--shadow-card)' },
  { name: 'float', value: 'var(--shadow-float)' },
  { name: 'focus', value: 'var(--shadow-focus)' },
]
const MOTION = [
  { name: 'fast', value: '160ms', ms: 160 },
  { name: 'base', value: '300ms', ms: 300 },
  { name: 'slow', value: '700ms', ms: 700 },
]

const VARIANTS: ButtonVariant[] = ['solid', 'outline', 'light', 'dark', 'ghost']
const STATES = ['default', 'hover', 'focus', 'pressed', 'disabled', 'loading'] as const

function Block({ id, title, children, note }: { id: string; title: string; children: ReactNode; note?: string }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-28 border-t border-line py-14">
      <h2 id={`${id}-title`} className="font-display text-[2rem]">
        {title}
      </h2>
      {note && <p className="mt-2 max-w-2xl text-muted">{note}</p>}
      <div className="mt-8">{children}</div>
    </section>
  )
}

function Label({ children }: { children: ReactNode }) {
  return <p className="eyebrow mb-3 text-[10px] text-muted">{children}</p>
}

export function Styleguide() {
  useDocumentTitle('Style guide')
  const toast = useToast()
  const [modal, setModal] = useState(false)
  const [lightbox, setLightbox] = useState<number | null>(null)
  const [booking, setBooking] = useState<VenueEvent | null>(null)
  const [tab, setTab] = useState('signatures')
  const [chip, setChip] = useState(true)
  const [count, setCount] = useState(2)
  const [slot, setSlot] = useState('')
  const [replay, setReplay] = useState(0)
  const slots = slotsFor(firstOpenDate(), 2)
  const nav = [
    ['colour', 'Colour'],
    ['type', 'Type'],
    ['space', 'Spacing'],
    ['shape', 'Radii & notches'],
    ['shadow', 'Shadows'],
    ['motion', 'Motion'],
    ['buttons', 'Buttons'],
    ['controls', 'Chips & badges'],
    ['forms', 'Forms'],
    ['booking', 'Booking'],
    ['content', 'Content'],
    ['overlays', 'Overlays'],
    ['states', 'Empty & loading'],
  ]

  return (
    <>
      <PageHero photo="backbar" eyebrow="Design system" icon={Palette} title="Style guide">
        <p>Tokens and every component, drawn with the real code. Hover, focus and pressed states are pinned with <code className="text-gold-light">data-force</code>.</p>
      </PageHero>
      <div className="container-page py-12">
        <nav aria-label="Style guide sections" className="flex flex-wrap gap-x-5 gap-y-1">
          {nav.map(([id, label]) => (
            <a key={id} href={`#${id}`} className="link-underline inline-flex min-h-10 min-w-10 items-center justify-center text-gold-ink">
              {label}
            </a>
          ))}
        </nav>

        <Block id="colour" title="Colour" note="Reference gold (#b08d57) fails AA for small text on white (3.1:1), so small gold text uses gold-ink and filled buttons use gold-deep. Bright gold stays for frames, rules, icons and display type.">
          <div className="flex flex-col gap-10">
            {COLORS.map((g) => (
              <div key={g.group}>
                <Label>{g.group}</Label>
                <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
                  {g.items.map((c) => (
                    <li key={c.token} className="border border-line">
                      <span className="block h-20 border-b border-line" style={{ background: c.hex }} />
                      <div className="p-3">
                        <p className="font-display">{c.name}</p>
                        <p className="text-[15px] text-muted">
                          {c.hex} <span className="text-faint">/</span> {c.token}
                        </p>
                        <p className="mt-1 text-[14px] leading-snug text-muted">{c.use}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Block>

        <Block id="type" title="Type" note="Playfair Display for display and UI labels, Crimson Pro for reading text.">
          <ul className="divide-y divide-line">
            {TYPE.map((t) => (
              <li key={t.label} className="grid gap-3 py-5 md:grid-cols-[14rem_1fr] md:items-baseline">
                <div>
                  <p className="font-display">{t.label}</p>
                  <p className="text-[14px] text-muted">{t.spec}</p>
                </div>
                <div className="min-w-0 overflow-hidden">{t.el}</div>
              </li>
            ))}
          </ul>
        </Block>

        <Block id="space" title="Spacing" note="Tailwind's 4px scale. Sections use 80–128px vertical padding; rows 24–32px.">
          <ul className="flex flex-wrap items-end gap-5">
            {SPACING.map((s) => (
              <li key={s} className="flex flex-col items-center gap-2">
                <span className="block bg-gold/70" style={{ width: s, height: s }} />
                <span className="text-[14px] text-muted">{s}</span>
              </li>
            ))}
          </ul>
        </Block>

        <Block id="shape" title="Radii & notches" note="Corners are square. The brand shape is the cut corner: 7–11px on buttons, 14px on panels, 34px on feature photos.">
          <div className="flex flex-wrap gap-8">
            {[
              ['notch-sm 8px', 'notch-tl [--notch:var(--notch-sm)]'],
              ['notch-md 14px', 'notch-tl [--notch:var(--notch-md)]'],
              ['notch-lg 34px', 'notch-br [--notch:var(--notch-lg)]'],
              ['both corners', 'notch-tl-br'],
            ].map(([label, cls]) => (
              <div key={label}>
                <span className={cx('block size-28 bg-gold-deep', cls)} />
                <p className="mt-2 text-[14px] text-muted">{label}</p>
              </div>
            ))}
            <div>
              <span className="block size-28 border border-line-strong" />
              <p className="mt-2 text-[14px] text-muted">radius-none (inputs)</p>
            </div>
          </div>
        </Block>

        <Block id="shadow" title="Shadows">
          <div className="flex flex-wrap gap-8">
            {SHADOWS.map((s) => (
              <div key={s.name}>
                <span className="block h-24 w-40 bg-paper" style={{ boxShadow: s.value }} />
                <p className="mt-3 text-[14px] text-muted">--shadow-{s.name}</p>
              </div>
            ))}
          </div>
        </Block>

        <Block id="motion" title="Motion" note="Ease out cubic-bezier(0.22, 1, 0.36, 1). With reduced motion, the hero drift, rule growth and reveals stop; fades remain.">
          <Button variant="outline" onClick={() => setReplay((n) => n + 1)}>
            Replay
          </Button>
          <div className="mt-6 flex flex-col gap-4">
            {MOTION.map((m) => (
              <div key={m.name} className="flex items-center gap-5">
                <p className="w-32 shrink-0 text-[15px] text-muted sm:w-40">
                  --duration-{m.name} {m.value}
                </p>
                <div className="relative h-8 min-w-0 flex-1 overflow-hidden border-b border-line">
                  <motion.span key={replay} className="absolute top-1 left-0 block size-6 bg-gold" initial={{ left: '0%' }} animate={{ left: 'calc(100% - 1.5rem)' }} transition={{ duration: m.ms / 1000, ease: [0.22, 1, 0.36, 1] }} />
                </div>
              </div>
            ))}
            <div className="flex items-center gap-5">
              <p className="w-32 shrink-0 text-[15px] text-muted sm:w-40">rule-grow 900ms</p>
              <GoldRule key={replay} className="w-40" />
            </div>
            <div className="flex items-center gap-5">
              <p className="w-32 shrink-0 text-[15px] text-muted sm:w-40">drift 14s (hero)</p>
              <Photo photo="hero" decorative className="h-24 w-40" imgClassName="motion-safe:animate-drift" />
            </div>
          </div>
        </Block>

        <Block id="buttons" title="Buttons" note="Variants by state. Sizes sm 40px, md 48px, lg 56px.">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[54rem] border-collapse">
              <thead>
                <tr>
                  <th className="eyebrow w-28 pb-4 text-left text-[10px] text-muted">Variant</th>
                  {STATES.map((s) => (
                    <th key={s} className="eyebrow pb-4 text-left text-[10px] text-muted">
                      {s}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {VARIANTS.map((v) => (
                  <tr key={v} className={cx(v === 'light' || v === 'dark' ? 'bg-night on-dark' : '')}>
                    <th scope="row" className={cx('py-4 pl-2 text-left font-display font-normal', v === 'light' || v === 'dark' ? 'text-smoke' : '')}>
                      {v}
                    </th>
                    {STATES.map((s) => (
                      <td key={s} className="py-4 pr-3">
                        <Button
                          variant={v === 'dark' ? 'dark' : v}
                          data-force={['hover', 'focus', 'pressed'].includes(s) ? s : undefined}
                          disabled={s === 'disabled'}
                          loading={s === 'loading'}
                          className={v === 'dark' ? 'ring-1 ring-smoke/20' : ''}
                        >
                          Book Now
                        </Button>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            {(['sm', 'md', 'lg'] as ButtonSize[]).map((s) => (
              <Button key={s} size={s}>
                Reserve Now {s}
              </Button>
            ))}
          </div>
          <div className="mt-10">
            <Label>Icon buttons: default, hover, focus, pressed, disabled</Label>
            <div className="flex flex-wrap gap-3">
              {[undefined, 'hover', 'focus', 'pressed'].map((f) => (
                <IconButton key={f ?? 'd'} aria-label="Save" data-force={f}>
                  <Heart className="size-4" />
                </IconButton>
              ))}
              <IconButton aria-label="Save" disabled>
                <Heart className="size-4" />
              </IconButton>
              <span className="on-dark inline-flex gap-3 bg-night p-2">
                <IconButton tone="dark" aria-label="Save">
                  <Heart className="size-4" />
                </IconButton>
                <IconButton tone="glass" aria-label="Save">
                  <Heart className="size-4" />
                </IconButton>
              </span>
            </div>
          </div>
        </Block>

        <Block id="controls" title="Chips & badges">
          <Label>Chip: default, hover, focus, pressed, active, disabled</Label>
          <div className="flex flex-wrap gap-2">
            <Chip>Live music</Chip>
            <Chip data-force="hover">Live music</Chip>
            <Chip data-force="focus">Live music</Chip>
            <Chip data-force="pressed">Live music</Chip>
            <Chip active={chip} count={3} onClick={() => setChip((c) => !c)}>
              Toggle me
            </Chip>
            <Chip disabled>Live music</Chip>
          </div>
          <Label>
            <span className="mt-8 block">Badges</span>
          </Label>
          <div className="flex flex-wrap gap-2">
            {(['gold', 'ink', 'muted', 'success', 'danger', 'night'] as BadgeTone[]).map((t) => (
              <Badge key={t} tone={t}>
                {t}
              </Badge>
            ))}
          </div>
          <Label>
            <span className="mt-8 block">Tabs</span>
          </Label>
          <Tabs idBase="sg-tabs" label="Example tabs" tabs={MENU.map((m) => ({ id: m.id, label: m.label }))} value={tab} onChange={setTab} />
          <div {...tabPanelProps('sg-tabs', tab)} className="pt-4 text-muted">
            Selected: {MENU.find((m) => m.id === tab)?.label}. Use the arrow keys to move.
          </div>
        </Block>

        <Block id="forms" title="Forms" note="Labels sit above controls. The home reservation band hides them visually because each value describes itself.">
          <div className="grid gap-6 md:grid-cols-3">
            <Field label="Default">{(p) => <Input {...p} placeholder="Your name" />}</Field>
            <Field label="Hover">{(p) => <Input {...p} data-force="hover" defaultValue="Ines Varga" />}</Field>
            <Field label="Focus">{(p) => <Input {...p} data-force="focus" defaultValue="ines@" />}</Field>
            <Field label="Error" error="Enter a valid email address, like name@example.com.">
              {(p) => <Input {...p} defaultValue="ines@" />}
            </Field>
            <Field label="Disabled" hint="Shown when a field cannot change.">
              {(p) => <Input {...p} disabled defaultValue="Velvet Room" />}
            </Field>
            <Field label="Select" optional>
              {(p) => (
                <Select {...p} defaultValue="2">
                  <option value="2">2 guests</option>
                  <option value="4">4 guests</option>
                </Select>
              )}
            </Field>
            <Field label="Textarea" className="md:col-span-3">
              {(p) => <Textarea {...p} placeholder="Tell us about the night" />}
            </Field>
          </div>
          <div className="mt-6 grid gap-3 md:grid-cols-2">
            <FormMessage tone="error">Please check the highlighted fields.</FormMessage>
            <FormMessage tone="success">Thank you. We reply within a day.</FormMessage>
          </div>
          <div className="on-dark mt-8 max-w-md bg-night p-8">
            <NewsletterForm />
          </div>
        </Block>

        <Block id="booking" title="Booking">
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <Label>Stepper</Label>
              <Stepper value={count} onChange={setCount} min={1} max={10} label="Guests" unit={['guest', 'guests']} />
            </div>
            <div>
              <Label>Slot picker: ready (full slots disabled)</Label>
              <p id="sg-slots" className="sr-only">
                Example times
              </p>
              <SlotPicker slots={slots} value={slot} onChange={setSlot} labelledBy="sg-slots" name="sg-time" />
            </div>
            <div>
              <Label>Slot picker: loading</Label>
              <SlotPicker slots={[]} value="" onChange={() => {}} loading labelledBy="sg-slots" />
            </div>
          </div>
          <div className="mt-10">
            <Label>Event rows: available, few left, sold out</Label>
            {[EVENTS.find((e) => e.remaining > 12)!, EVENTS.find((e) => e.remaining > 0 && e.remaining <= 12)!, EVENTS.find((e) => e.remaining === 0)!].map((e) => (
              <EventRow key={e.slug} event={e} onBook={setBooking} showCategory />
            ))}
          </div>
        </Block>

        <Block id="content" title="Content">
          <div className="grid gap-12 md:grid-cols-2 [&>*]:min-w-0">
            <div className="flex flex-col gap-8">
              <SectionHeading eyebrow="Events" icon={Music2} title="Section heading" intro="Eyebrow with an icon, a Playfair title and an optional lead." size="md" />
              <div className="flex flex-wrap items-center gap-8">
                <span className="bg-night p-5">
                  <Logo />
                </span>
                <Logo tone="ink" />
              </div>
              <ul>
                {MENU[0].items.slice(0, 2).map((i) => (
                  <MenuRow key={i.name} item={i} />
                ))}
              </ul>
            </div>
            <div className="flex flex-col gap-10">
              <FramedPhoto photo="coupe" ratio="aspect-[4/3]" className="ml-5" />
              <FramedPhoto photo="negroni" frame="bottom-right" ratio="aspect-[4/3]" className="mr-5" />
            </div>
          </div>
          <div className="mt-16">
            <Label>Space feature</Label>
            <SpaceFeature space={SPACES[2]} detail />
          </div>
          <div className="mt-16 max-w-2xl">
            <Label>Accordion</Label>
            <Accordion items={FAQ.slice(0, 3)} />
          </div>
        </Block>

        <Block id="overlays" title="Overlays" note="Tab is trapped inside, Esc closes and focus returns to the trigger.">
          <div className="flex flex-wrap gap-3">
            <Button variant="outline" onClick={() => setModal(true)}>
              Open modal
            </Button>
            <Button variant="outline" onClick={() => setLightbox(0)}>
              Open lightbox
            </Button>
            <Button variant="outline" onClick={() => setBooking(EVENTS.find((e) => e.remaining > 0)!)}>
              Open ticket dialog
            </Button>
            <Button variant="outline" onClick={() => toast('Booking cancelled.')}>
              Show toast
            </Button>
          </div>
        </Block>

        <Block id="states" title="Empty & loading">
          <div className="grid gap-8 md:grid-cols-2">
            <EmptyState icon={Wine} title="Nothing matches" action={<Button variant="outline">Clear filters</Button>}>
              No events match those filters.
            </EmptyState>
            <div className="flex flex-col gap-3" role="status" aria-label="Loading example">
              <Skeleton className="h-40" />
              <Skeleton className="h-6 w-2/3" />
              <Skeleton className="h-6 w-1/3" />
            </div>
          </div>
          <div className="mt-8 flex items-center gap-2 text-muted">
            <Sparkles className="size-4 text-gold" aria-hidden /> Sold out and error states appear in the event rows and forms above.
          </div>
        </Block>
      </div>

      <Modal open={modal} onClose={() => setModal(false)} title="Cancel this booking?" description="Table for 2, Saturday at 8pm">
        <p className="text-muted">Modal body text. Press Esc or use a button to close.</p>
        <div className="mt-8 flex justify-end gap-3">
          <Button variant="outline" onClick={() => setModal(false)}>
            Keep it
          </Button>
          <Button onClick={() => setModal(false)}>Cancel booking</Button>
        </div>
      </Modal>
      <Lightbox items={GALLERY} index={lightbox} onIndex={setLightbox} onClose={() => setLightbox(null)} />
      <TicketDialog event={booking} onClose={() => setBooking(null)} />
    </>
  )
}
