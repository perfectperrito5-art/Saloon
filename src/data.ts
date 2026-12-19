// Every string, price, date and photo on the site lives in this file.
// Edit here first; the pages and the Worker both read it.

export const SITE = {
  name: 'PERFECT',
  role: 'Beauty, Perfected',
  tagline: 'Discover a space where beauty meets elegance.',
  address: ['14 Lantern Row', 'Riverside Quarter'],
  phone: '+1 555 014 2290',
  phoneHref: 'tel:+15550142290',
  email: 'hello@velvethour.example',
  instagram: 'https://www.instagram.com/',
  mapsUrl: 'https://www.openstreetmap.org/',
}

// Opening hours, Sunday = 0. `null` means closed. Times are 24h "HH:MM";
// a close earlier than the open runs past midnight.
export const HOURS: { day: string; open: string | null; close: string | null }[] = [
  { day: 'Sunday', open: '16:00', close: '23:00' },
  { day: 'Monday', open: null, close: null },
  { day: 'Tuesday', open: '17:00', close: '00:00' },
  { day: 'Wednesday', open: '17:00', close: '00:00' },
  { day: 'Thursday', open: '17:00', close: '01:00' },
  { day: 'Friday', open: '17:00', close: '02:00' },
  { day: 'Saturday', open: '16:00', close: '02:00' },
]

// ---------------------------------------------------------------------------
// Photos. Every image on the site comes through PHOTOS. The placeholders are
// generated images in /public/images; swap each `src` for your own photography
// (a file in /public/images or any URL) and update its `alt` text.

export type Photo = { src: string; alt: string }

export const PHOTOS = {
  hero: { src: '/images/hero.webp', alt: 'Guests raising glasses of red and white wine in a candle-lit lounge' },
  hiddenNights: { src: '/images/hidden-nights.webp', alt: 'A long candle-lit table set for a supper club' },
  shiningSparkle: { src: '/images/shining-sparkle.webp', alt: 'A dancer in sequins under pink neon light' },
  jazz: { src: '/images/jazz.webp', alt: 'A jazz trio on a small stage under a warm spotlight' },
  backbar: { src: '/images/backbar.webp', alt: 'A backlit bar with shelves of bottles and brass pendant lamps' },
  garden: { src: '/images/garden.webp', alt: 'A riverside garden at dusk under strings of festoon lights' },
  ballroom: { src: '/images/ballroom.webp', alt: 'An events room with crystal chandeliers and round tables dressed in cream' },
  velvetRoom: { src: '/images/velvet-room.webp', alt: 'Green velvet armchairs beside a low brass lamp and a record player' },
  coupe: { src: '/images/coupe.webp', alt: 'A pale gold cocktail in a coupe glass with a lemon twist' },
  negroni: { src: '/images/negroni.webp', alt: 'A negroni over a single large ice cube' },
  candles: { src: '/images/candles.webp', alt: 'Candles flickering on a marble bar top' },
  disco: { src: '/images/disco.webp', alt: 'A mirror ball scattering light across a dance floor' },
  whisky: { src: '/images/whisky.webp', alt: 'Whisky in a crystal tumbler beside a cheese board' },
  champagne: { src: '/images/champagne.webp', alt: 'Champagne poured into a tower of coupes' },
  vinyl: { src: '/images/vinyl.webp', alt: 'A record spinning on the bar turntable' },
} satisfies Record<string, Photo>

export type PhotoKey = keyof typeof PHOTOS

// ---------------------------------------------------------------------------
// Events. Dates are computed relative to today so the lineup never goes stale:
// `when` is [weekday (0 = Sunday), weeks ahead].

export type EventCategory = 'Live music' | 'DJ night' | 'Tasting' | 'Supper club'

export const EVENT_CATEGORIES: EventCategory[] = ['Live music', 'DJ night', 'Tasting', 'Supper club']

type EventSeed = {
  slug: string
  title: string
  category: EventCategory
  when: [weekday: number, weeksAhead: number]
  start: string
  end: string
  price: number
  capacity: number
  /** Tickets left before any booking made in this browser. 0 = sold out. */
  remaining: number
  photo: PhotoKey
  summary: string
  description: string[]
  lineup: string[]
  includes: string[]
}

const EVENT_SEEDS: EventSeed[] = [
  {
    slug: 'hidden-nights',
    title: 'Hidden Nights',
    category: 'Supper club',
    when: [6, 0],
    start: '19:00',
    end: '23:00',
    price: 65,
    capacity: 40,
    remaining: 0,
    photo: 'hiddenNights',
    summary: 'A candle-lit supper behind the bookcase, five courses and a trio in the corner.',
    description: [
      'Once a month we close the back room, light every candle we own and set one long table. Our kitchen cooks five small courses, and the bar matches each with a drink made for it.',
      'A piano trio plays from eight until late. Seats are shared, so come ready to meet the people beside you.',
    ],
    lineup: ['The Lantern Row Trio', 'Chef Ines Varga', 'Head bartender Theo Marsh'],
    includes: ['Welcome spritz', 'Five courses with paired drinks', 'Reserved seat at the long table'],
  },
  {
    slug: 'shining-sparkle',
    title: 'Shining Sparkle',
    category: 'DJ night',
    when: [6, 1],
    start: '21:00',
    end: '02:00',
    price: 20,
    capacity: 160,
    remaining: 46,
    photo: 'shiningSparkle',
    summary: 'Glitter, disco edits and the mirror ball turned up until two.',
    description: [
      'Our resident DJs dig out the disco, boogie and house records that made the lounge famous. Dress code is sparkle, and the door team is generous with the glitter.',
      'Entry includes a glass of something bright on arrival. Tables can be held for groups of six or more.',
    ],
    lineup: ['DJ Mira Sol', 'Faye & The Mirrorball', 'Resident: Odile'],
    includes: ['Entry from 9pm', 'Glass of crémant on arrival', 'Cloakroom'],
  },
  {
    slug: 'velvet-jazz-sessions',
    title: 'Velvet Jazz Sessions',
    category: 'Live music',
    when: [4, 1],
    start: '19:30',
    end: '23:00',
    price: 15,
    capacity: 80,
    remaining: 22,
    photo: 'jazz',
    summary: 'Two sets of standards and a late jam that anyone with a horn can join.',
    description: [
      'Every other Thursday a different quartet takes the stage for two sets of standards, ballads and the odd surprise. After eleven the stage opens to anyone who brought an instrument.',
      'Lounge seats are first come; booked tickets hold a spot at the bar or a low table.',
    ],
    lineup: ['Clara Holt Quartet', 'Open jam from 11pm'],
    includes: ['Two live sets', 'Reserved lounge seat', 'Bar snacks'],
  },
  {
    slug: 'negroni-masterclass',
    title: 'Negroni Masterclass',
    category: 'Tasting',
    when: [3, 2],
    start: '18:30',
    end: '20:30',
    price: 45,
    capacity: 16,
    remaining: 0,
    photo: 'negroni',
    summary: 'Stir three classics and three of ours with the bar team, then take the recipes home.',
    description: [
      'Gin, vermouth and bitters in equal measure sounds simple until you start changing one of them. Theo walks you through the classic, the Sbagliato and the Boulevardier, then three of our own twists.',
      'You make every drink yourself at the bar. Limited to sixteen guests so everyone gets a station.',
    ],
    lineup: ['Theo Marsh, head bartender'],
    includes: ['Six cocktails you make yourself', 'Bar snacks', 'Printed recipe cards'],
  },
  {
    slug: 'midnight-disco',
    title: 'Midnight Disco',
    category: 'DJ night',
    when: [5, 2],
    start: '22:00',
    end: '02:00',
    price: 12,
    capacity: 160,
    remaining: 88,
    photo: 'disco',
    summary: 'The lounge turns into a dance floor at ten. Lights low, records loud.',
    description: [
      'We push back the armchairs, drop the lights and let the record crate do the work. Expect Italo, soul and the songs you forgot you loved.',
    ],
    lineup: ['DJ Kasper Lune', 'Resident: Odile'],
    includes: ['Entry from 10pm', 'Cloakroom'],
  },
  {
    slug: 'smoke-and-oak',
    title: 'Smoke & Oak',
    category: 'Tasting',
    when: [2, 3],
    start: '19:00',
    end: '21:00',
    price: 55,
    capacity: 20,
    remaining: 9,
    photo: 'whisky',
    summary: 'Six whiskies from peat to sherry cask, with a cheese board built to match.',
    description: [
      'A guided tasting of six whiskies, from a light Lowland to a heavily peated Islay. Our cheesemonger pairs a small board with each pour.',
    ],
    lineup: ['Guest host: Rosa Achterberg'],
    includes: ['Six measured pours', 'Paired cheese board', 'Tasting notes to take home'],
  },
  {
    slug: 'vinyl-sundays',
    title: 'Vinyl Sundays',
    category: 'Live music',
    when: [0, 1],
    start: '16:00',
    end: '22:00',
    price: 0,
    capacity: 90,
    remaining: 90,
    photo: 'vinyl',
    summary: 'Bring a record, we play it. Free entry and slow Sunday cocktails.',
    description: [
      'The turntable lives on the bar on Sundays. Bring a record and we will put it on; the best one of the night wins a round for your table.',
      'Free entry. Booking holds you a table in the lounge.',
    ],
    lineup: ['Hosted by the bar team'],
    includes: ['Free entry', 'Reserved lounge table'],
  },
  {
    slug: 'champagne-supper',
    title: 'Champagne Supper',
    category: 'Supper club',
    when: [6, 3],
    start: '19:00',
    end: '23:30',
    price: 95,
    capacity: 36,
    remaining: 14,
    photo: 'champagne',
    summary: 'Four grower champagnes, four courses and a coupe tower at midnight.',
    description: [
      'A long table in the Atrium, four small-house champagnes poured by the grower who made them, and a menu written around the bubbles.',
    ],
    lineup: ['Chef Ines Varga', 'Guest grower: Maison Albrecht'],
    includes: ['Four courses', 'Four champagnes', 'The midnight coupe tower'],
  },
]

export type VenueEvent = Omit<EventSeed, 'when'> & { date: string }

/** YYYY-MM-DD in local time. */
export function isoDate(d: Date) {
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

function nextWeekday(from: Date, weekday: number, weeksAhead: number) {
  const d = new Date(from.getFullYear(), from.getMonth(), from.getDate())
  const diff = (weekday - d.getDay() + 7) % 7 || 7
  d.setDate(d.getDate() + diff + weeksAhead * 7)
  return d
}

export function buildEvents(today = new Date()): VenueEvent[] {
  return EVENT_SEEDS.map(({ when, ...e }) => ({ ...e, date: isoDate(nextWeekday(today, when[0], when[1])) })).sort(
    (a, b) => a.date.localeCompare(b.date) || a.start.localeCompare(b.start),
  )
}

export const EVENTS = buildEvents()

export const findEvent = (slug: string | undefined) => EVENTS.find((e) => e.slug === slug)

// ---------------------------------------------------------------------------
// Private and special event spaces.

export type Space = {
  slug: string
  name: string
  kind: string
  photo: PhotoKey
  summary: string
  seated: number
  standing: number
  minimumSpend: number
  features: string[]
}

export const SPACES: Space[] = [
  {
    slug: 'warm-welcome',
    name: 'A Warm Welcome',
    kind: 'Outdoor',
    photo: 'garden',
    summary:
      'A welcoming atmosphere where comfort, care and elegance come together. From the moment you arrive, your experience matters.',
    seated: 60,
    standing: 120,
    minimumSpend: 2500,
    features: ['Own garden bar', 'Heaters and canopy', 'Wifi access', 'Step-free access'],
  },
  {
    slug: 'moment-of-beauty',
    name: 'Your Moment of Beauty',
    kind: 'Indoor',
    photo: 'ballroom',
    summary:
      'A space dedicated to your personal style, where attention to detail and thoughtful care help bring your desired look to life.',
    seated: 90,
    standing: 180,
    minimumSpend: 4000,
    features: ['Free bites', 'Hair dryers', 'Wifi access', 'TV'],
  },
  {
    slug: 'velvet-room',
    name: 'The Velvet Room',
    kind: 'Private',
    photo: 'velvetRoom',
    summary:
      'Behind the bookcase: green velvet, low lamps and a record player. A hidden lounge for birthdays, tastings and nights that should stay between friends.',
    seated: 18,
    standing: 30,
    minimumSpend: 900,
    features: ['Hidden entrance', 'Dedicated host', 'Your own playlist', 'Tasting flights'],
  },
]

export const EVENT_TYPES = ['Birthday', 'Corporate', 'Wedding or engagement', 'Launch', 'Tasting', 'Something else']

export const PACKAGES = [
  { name: 'Aperitivo', price: 38, per: 'per guest', items: ['Two cocktails each', 'Three bar snacks', 'Two hours'] },
  { name: 'Golden Hour', price: 72, per: 'per guest', items: ['Welcome spritz', 'Bowl food, five kinds', 'Four drinks each', 'Four hours'] },
  { name: 'All Night', price: 120, per: 'per guest', items: ['Champagne on arrival', 'Seated dinner', 'Open bar until close', 'DJ or trio'] },
]

// ---------------------------------------------------------------------------
// Salon services.
// Service photo keys currently reuse template assets; replace these mappings
// with salon-specific photography before publishing the catalogue.

export type MenuTag = 'Popular' | 'Recommended' | 'Protective Style' | 'Trending'
export const MENU_TAGS: MenuTag[] = ['Popular', 'Recommended', 'Protective Style', 'Trending']

export type MenuItem = {
  name: string
  photo: PhotoKey
  description: string
  duration: string
  price: number | null
  tags: MenuTag[]
}
export type MenuSection = { id: string; label: string; photo: PhotoKey; items: MenuItem[] }

export const MENU: MenuSection[] = [
  {
    id: 'styling-cuts',
    label: 'Styling & Cuts',
    photo: 'hero',
    items: [
      { name: 'Blow Dry', photo: 'hero', description: 'Hair washed, dried and styled for a smooth, polished finish.', duration: '45–60 min', price: null, tags: [] },
      { name: 'Silk Press', photo: 'backbar', description: 'Natural hair straightened using heat techniques for a sleek, silky finish.', duration: '1.5–2 hrs', price: null, tags: ['Popular'] },
      { name: 'Flat Iron Styling', photo: 'velvetRoom', description: 'Hair straightened and finished with a flat iron for a smooth look.', duration: '45–60 min', price: null, tags: [] },
      { name: 'Curls & Waves', photo: 'shiningSparkle', description: 'Hair styled into defined curls or soft waves.', duration: '45–90 min', price: null, tags: ['Trending'] },
      { name: 'Updo Styling', photo: 'ballroom', description: 'Hair arranged into an elegant pinned or elevated hairstyle.', duration: '1–1.5 hrs', price: null, tags: ['Recommended'] },
      { name: "Women's Haircut", photo: 'vinyl', description: 'Hair cut and shaped to achieve the desired style.', duration: '30–60 min', price: null, tags: [] },
      { name: 'Hair Trim', photo: 'jazz', description: 'Ends trimmed to maintain hair shape and remove split ends.', duration: '15–30 min', price: null, tags: [] },
      { name: 'Fringe/Bangs', photo: 'coupe', description: 'Front sections cut and shaped into a fringe.', duration: '15–20 min', price: null, tags: [] },
      { name: 'Layered Cut', photo: 'velvetRoom', description: 'Hair cut into different lengths to create layers, movement and volume.', duration: '45–60 min', price: null, tags: ['Recommended'] },
    ],
  },
  {
    id: 'braiding',
    label: 'Braiding',
    photo: 'disco',
    items: [
      { name: 'Knotless Braids', photo: 'disco', description: 'Lightweight individual braids created using a feed-in technique for a natural-looking finish.', duration: '3–6 hrs', price: null, tags: ['Popular', 'Protective Style'] },
      { name: 'Box Braids', photo: 'vinyl', description: 'Classic individual three-strand braids sectioned into square-shaped parts.', duration: '3–6 hrs', price: null, tags: ['Protective Style'] },
      { name: 'Cornrows', photo: 'jazz', description: 'Hair braided close to the scalp in straight or patterned rows.', duration: '1–3 hrs', price: null, tags: ['Protective Style'] },
      { name: 'Ghana Braids', photo: 'shiningSparkle', description: 'Raised feed-in cornrows designed to create fuller, defined patterns.', duration: '1.5–3 hrs', price: null, tags: ['Popular', 'Protective Style'] },
      { name: 'Feed-in Braids', photo: 'disco', description: 'Braids created by gradually adding hair extensions for a natural-looking hairline.', duration: '1–3 hrs', price: null, tags: ['Protective Style'] },
    ],
  },
  {
    id: 'natural-hair',
    label: 'Natural Hair',
    photo: 'garden',
    items: [
      { name: 'Wash & Go', photo: 'garden', description: 'Natural curls cleansed, conditioned and styled to enhance their natural definition.', duration: '45–90 min', price: null, tags: [] },
      { name: 'Twist Out', photo: 'candles', description: 'Hair twisted into sections and released to create defined curls and texture.', duration: '1–2 hrs', price: null, tags: ['Popular'] },
      { name: 'Afro Styling', photo: 'velvetRoom', description: 'Natural hair shaped and styled to achieve a defined, voluminous afro.', duration: '30–60 min', price: null, tags: [] },
      { name: 'Two-Strand Twists', photo: 'garden', description: 'Natural hair divided into sections and twisted in pairs for a neat protective style.', duration: '1–2 hrs', price: null, tags: ['Protective Style'] },
    ],
  },
  {
    id: 'treatments',
    label: 'Treatments',
    photo: 'candles',
    items: [
      { name: 'Deep Conditioning', photo: 'candles', description: 'Intensive conditioning treatment to improve hair softness and manageability.', duration: '30–45 min', price: null, tags: ['Recommended'] },
      { name: 'Protein Treatment', photo: 'whisky', description: 'Treatment designed to strengthen hair and improve its resilience.', duration: '30–45 min', price: null, tags: [] },
      { name: 'Scalp Treatment', photo: 'backbar', description: 'Targeted scalp care to cleanse and refresh the scalp.', duration: '30–45 min', price: null, tags: [] },
      { name: 'Hair Repair Treatment', photo: 'ballroom', description: 'Restorative treatment for dry, damaged or weakened hair.', duration: '45–60 min', price: null, tags: ['Recommended'] },
    ],
  },
  {
    id: 'extensions-colour',
    label: 'Extensions & Colour',
    photo: 'ballroom',
    items: [
      { name: 'Weave Installation', photo: 'ballroom', description: 'Hair extensions installed using a suitable weaving technique.', duration: '2–4 hrs', price: null, tags: [] },
      { name: 'Wig Installation', photo: 'velvetRoom', description: 'Wig fitted, secured and styled for a natural-looking finish.', duration: '1–2 hrs', price: null, tags: ['Popular'] },
      { name: 'Hair Extensions', photo: 'shiningSparkle', description: 'Extensions added to enhance hair length, volume or fullness.', duration: '1–3 hrs', price: null, tags: [] },
      { name: 'Weave Maintenance', photo: 'backbar', description: 'Maintenance and adjustment of an existing weave installation.', duration: '1–2 hrs', price: null, tags: [] },
      { name: 'Full Hair Colour', photo: 'champagne', description: 'Hair coloured throughout to achieve a new or refreshed shade.', duration: '1.5–2.5 hrs', price: null, tags: [] },
      { name: 'Highlights', photo: 'shiningSparkle', description: 'Selected sections of hair lightened to create dimension and contrast.', duration: '2–3 hrs', price: null, tags: ['Trending'] },
      { name: 'Balayage', photo: 'disco', description: 'Hand-painted colour technique that creates a soft, graduated effect.', duration: '2–4 hrs', price: null, tags: ['Recommended'] },
      { name: 'Root Touch-up', photo: 'coupe', description: 'Regrowth recoloured to match or refresh the existing hair colour.', duration: '45–90 min', price: null, tags: [] },
    ],
  },
]

// Main salon categories, their sub-categories, and the individual services.
// A service may belong to more than one sub-category within its main category.
export type SubCategory = {
  id: string
  label: string
}

export type MainCategory = {
  id: string
  label: string
  photo: PhotoKey
  subCategories: SubCategory[]
}

export type ServiceItem = {
  id: string
  name: string
  categoryId: string
  subCategoryIds: string[]
  photo: PhotoKey
  description: string
  duration: string
  price: number | null
}

export const CATEGORIES: MainCategory[] = [
  {
    id: 'hair',
    label: 'Hair',
    photo: 'hero',
    subCategories: [
      { id: 'styling-cuts', label: 'Styling & Cuts' },
      { id: 'braiding', label: 'Braiding' },
      { id: 'natural-hair', label: 'Natural Hair' },
      { id: 'treatments', label: 'Treatments' },
      { id: 'extensions-colour', label: 'Extensions & Colour' },
    ],
  },
  {
    id: 'makeup',
    label: 'Makeup',
    photo: 'shiningSparkle',
    subCategories: [
      { id: 'soft-glam', label: 'Soft & Everyday Glam' },
      { id: 'full-glam', label: 'Full & Event Glam' },
      { id: 'bridal', label: 'Bridal' },
      { id: 'brows-lashes', label: 'Brows & Lashes' },
    ],
  },
  {
    id: 'nails',
    label: 'Nails & Spa',
    photo: 'champagne',
    subCategories: [
      { id: 'manicure', label: 'Manicure & Gel' },
      { id: 'extensions', label: 'Acrylic & Builder Gel' },
      { id: 'pedicure', label: 'Pedicure' },
    ],
  },
]

// Keep the existing service catalogue as the source for Hair's current entries.
// These links allow a service to appear in multiple sub-categories without
// duplicating its service record.
const HAIR_SERVICE_SUBCATEGORIES: Record<string, string[]> = {
  'Silk Press': ['styling-cuts', 'natural-hair'],
  'Knotless Braids': ['braiding', 'natural-hair', 'extensions-colour'],
  'Wig Installation': ['extensions-colour', 'styling-cuts'],
}

const serviceId = (name: string) =>
  name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

export const SERVICES: ServiceItem[] = [
  ...MENU.flatMap((section) =>
    section.items.map((item) => ({
      id: serviceId(item.name),
      name: item.name,
      categoryId: 'hair',
      subCategoryIds: HAIR_SERVICE_SUBCATEGORIES[item.name] ?? [section.id],
      photo: item.photo,
      description: item.description,
      duration: item.duration,
      price: item.price,
    })),
  ),
  {
    id: 'bridal-full-face-glam',
    name: 'Bridal Full Face Glam',
    categoryId: 'makeup',
    subCategoryIds: ['bridal', 'full-glam'],
    photo: 'ballroom',
    description: 'Long-wear, photo-ready wedding makeup application including luxury lashes.',
    duration: '1.5–2 hrs',
    price: null,
  },
]

// Gallery.

export type GalleryCategory = 'Bar' | 'Events' | 'Spaces' | 'Drinks'
export const GALLERY_CATEGORIES: GalleryCategory[] = ['Bar', 'Events', 'Spaces', 'Drinks']

export const GALLERY: { photo: PhotoKey; caption: string; category: GalleryCategory; tall?: boolean }[] = [
  { photo: 'hero', caption: 'Friday, nine o’clock', category: 'Bar', tall: true },
  { photo: 'coupe', caption: 'The Velvet Hour, our house cocktail', category: 'Drinks' },
  { photo: 'garden', caption: 'Riverside Garden at dusk', category: 'Spaces' },
  { photo: 'shiningSparkle', caption: 'Shining Sparkle', category: 'Events', tall: true },
  { photo: 'backbar', caption: 'The backbar', category: 'Bar' },
  { photo: 'negroni', caption: 'Negroni, stirred', category: 'Drinks', tall: true },
  { photo: 'ballroom', caption: 'The Atrium, set for a wedding', category: 'Spaces' },
  { photo: 'jazz', caption: 'Velvet Jazz Sessions', category: 'Events' },
  { photo: 'velvetRoom', caption: 'The Velvet Room', category: 'Spaces', tall: true },
  { photo: 'candles', caption: 'Last orders', category: 'Bar' },
  { photo: 'disco', caption: 'Midnight Disco', category: 'Events' },
  { photo: 'whisky', caption: 'Smoke & Oak tasting', category: 'Drinks' },
]

// ---------------------------------------------------------------------------
// Reservations.

export const RESERVATION = {
  minParty: 1,
  maxParty: 10,
  /** Days ahead a table can be booked. */
  windowDays: 60,
  areas: [
    { id: 'lounge', label: 'Lounge', note: 'Armchairs and low tables near the stage' },
    { id: 'bar', label: 'Bar counter', note: 'Watch the bartenders work' },
    { id: 'garden', label: 'Garden terrace', note: 'Heated, covered, by the water' },
  ],
  /** Seating times offered every open evening. */
  times: ['17:00', '17:30', '18:00', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00', '21:30', '22:00'],
  holdMinutes: 15,
  largeGroupNote: 'For eleven or more guests, send a private event enquiry and we will plan it with you.',
}

export const FAQ = [
  { q: 'Do I need to book?', a: 'Walk-ins are always welcome at the bar. Booking holds a table in the lounge or garden, which we recommend on Fridays and Saturdays.' },
  { q: 'Is there a dress code?', a: 'Smart casual. On DJ nights we love a little sparkle, but nobody is turned away for wearing trainers.' },
  { q: 'How long is a table held?', a: 'We hold booked tables for fifteen minutes. If you are running late, call us and we will do what we can.' },
  { q: 'Can I bring children?', a: 'Under 18s are welcome with an adult until 7pm in the garden. After 7pm the bar is 18+ and we check ID.' },
  { q: 'Do you cater for allergies?', a: 'Yes. Tell us when you book or when you order and the kitchen and bar will adapt. Our menu marks vegan and gluten-free dishes.' },
  { q: 'Is the venue accessible?', a: 'The ground floor, garden and accessible toilet are step-free. The Velvet Room is down a short flight of stairs.' },
]

export const GETTING_HERE = [
  { label: 'Tram', text: 'Riverside stop, two minutes on foot.' },
  { label: 'Parking', text: 'Lantern Row car park, free after 6pm.' },
  { label: 'Bikes', text: 'Racks outside the garden gate.' },
]


export const HOME_FAQ = [
  { q: 'What hair services does PERFECT offer?', a: 'not yet answered' },
  { q: 'How do I book an appointment?', a: 'not yet answered' },
  { q: 'Do I need to book before visiting?', a: 'not yet answered' },
  { q: 'Can I come with my own hairstyle inspiration?', a: 'not yet answered' },
  { q: 'Can I change or cancel my appointment?', a: 'not yet answered' },
]

export const HOME_QUESTIONS = {
  eyebrow: 'Questions, answered',
  heading: 'Everything you need to know before your visit.',
}

export const ABOUT = {
  heading: 'A lounge for every kind of evening',
  body: 'Velvet Hour opened in an old boathouse on Lantern Row. We pour classic and seasonal cocktails, host live music most nights and keep the lights low until late.',
}

export const HOME = {
  eyebrow: 'Welcome',
  title: ['Beauty', 'Perfected.'],
  intro: 'Discover a space where beauty meets elegance. From everyday styling to special occasions, every detail is shaped around you.',
  lineupEyebrow: 'Our Services',
  lineupTitle: 'The Art of Looking Your Best',
  spacesEyebrow: 'The Perfect Expeience',
  spacesTitle: 'A Space Designed Around You',
}

export const EVENTS_PAGE = {
  eyebrow: 'What’s on',
  title: 'Events at Velvet Hour',
  intro: 'Live music on Thursdays, DJs at the weekend, tastings and supper clubs in between. Book tickets here; walk-ins welcome while space lasts.',
}

export const MENU_PAGE = {
  eyebrow: 'Our Services',
  title: 'Hair, Styled Your Way',
  intro: "Explore women's hair services, from braiding and natural styling to treatments, colour and finishing touches.",
}

export const PRIVATE_PAGE = {
  eyebrow: 'Private events',
  title: 'Make the room yours',
  intro: 'Three spaces for ten to a hundred and eighty guests, a team that has hosted everything from proposals to product launches, and drinks written for your night.',
}

export const RESERVE_PAGE = {
  eyebrow: 'Reservations',
  title: 'Reserve a table',
  intro: 'Book a table for up to ten in the lounge, at the bar or on the garden terrace. Walk-ins are always welcome at the bar.',
}

export const BOOKINGS_PAGE = {
  eyebrow: 'My bookings',
  title: 'Your evenings',
  intro: 'Tables and tickets booked in this browser. Cancel here, or call us if your plans change on the night.',
}

export const GALLERY_PAGE = {
  eyebrow: 'Gallery',
  title: 'Inside Velvet Hour',
  intro: 'The bar, the spaces and a few of the nights we remember.',
}

export const VISIT_PAGE = {
  eyebrow: 'Visit',
  title: 'Find us on Lantern Row',
  intro: 'In the old boathouse by the river, two minutes from the Riverside tram stop.',
}

export const NOT_FOUND = {
  page: { title: 'This door leads nowhere', body: 'The page you were after has moved or never existed. The bar, happily, is still where it was.', cta: 'Back to the lounge' },
  event: { title: 'That night has passed', body: 'We could not find this event. It may have finished or changed date; the lineup has everything still to come.', cta: 'See the lineup' },
}

export const NAV = [
  { to: '/services', label: 'Services' },
  { to: '/offers', label: 'Offers' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/visit', label: 'Visit' },
]
