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
  // Temporary individual menu photography from Unsplash. Replace these with salon-owned images later.
  // Madeline Liu — https://unsplash.com/photos/espresso-martini-with-foam-and-garnish-on-table-o4JHisnKGRk
  menuVelvetHour: { src: 'https://images.unsplash.com/photo-1774921676768-d89b18e32c3c?auto=format&fit=crop&w=1400&q=82', alt: 'A dark espresso-style cocktail with a foamy finish' },
  // Tommaso Ubezio — https://unsplash.com/photos/a-negroni-cocktail-with-an-orange-slice-garnish-qpSoF5XcO9s
  menuLanternRow: { src: 'https://images.unsplash.com/photo-1752141930096-ac8292d6a15a?auto=format&fit=crop&w=1400&q=82', alt: 'A red cocktail with an orange garnish' },
  // juan saav — https://unsplash.com/photos/a-dark-cocktail-with-a-dried-orange-slice-and-stirrer-OmDRUN0Lemc
  menuMidnightGarden: { src: 'https://images.unsplash.com/photo-1773798795857-15c230fd2e43?auto=format&fit=crop&w=1400&q=82', alt: 'A dark cocktail with a dried citrus garnish' },
  // Ambitious Studio / Rick Barrett — https://unsplash.com/photos/a-martini-sitting-on-top-of-a-marble-counter-NcgBuJvY32Y
  menuGoldLeafSour: { src: 'https://images.unsplash.com/photo-1638884896143-f1b2501e9a61?auto=format&fit=crop&w=1400&q=82', alt: 'A martini-style cocktail on a marble counter' },
  // Hybrid Storytellers — https://unsplash.com/photos/a-martini-with-a-lemon-slice-and-bar-tools-FNyHYRKjWw4
  menuRiversideSpritz: { src: 'https://images.unsplash.com/photo-1770164491578-ed07d040fa0d?auto=format&fit=crop&w=1400&q=82', alt: 'A cocktail with lemon and bar tools' },
  // Timothé Durand — https://unsplash.com/photos/a-glass-with-a-liquid-in-it-0NG62UfKTu4
  menuNegroni: { src: 'https://images.unsplash.com/photo-1668431471601-9da38263dc24?auto=format&fit=crop&w=1400&q=82', alt: 'An Italian-style orange cocktail' },
  // David Valentine — https://unsplash.com/photos/a-black-and-white-photo-of-a-drink-on-a-bar-pHX7ZN2biNk
  menuOldFashioned: { src: 'https://images.unsplash.com/photo-1725834387320-ef89e9478abd?auto=format&fit=crop&w=1400&q=82', alt: 'A monochrome photograph of an Old Fashioned' },
  // Stanislav Ivanitskiy — https://unsplash.com/photos/martini-cocktail-VIYPN3KykEU
  menuMartini: { src: 'https://images.unsplash.com/photo-1575023782549-62ca0d244b39?auto=format&fit=crop&w=1400&q=82', alt: 'A classic martini cocktail' },
  // Klara Kulikova — https://unsplash.com/photos/clear-cocktail-glass-on-table-CrcW77QOH00
  menuDaiquiri: { src: 'https://images.unsplash.com/photo-1601673731978-9da3b00d6b54?auto=format&fit=crop&w=1400&q=82', alt: 'A clear cocktail in a glass' },
  // Kris Tian — https://unsplash.com/photos/espresso-martini-in-stemmed-glass-LZrMhnXR5KU
  menuEspressoMartini: { src: 'https://images.unsplash.com/photo-1790947167384-550d5f9e2e51?auto=format&fit=crop&w=1400&q=82', alt: 'An espresso martini in a stemmed glass' },
  // Milan Trninic — https://unsplash.com/photos/cocktail-with-orange-slice-on-bar-counter-R31OwFKbRdE
  menuQuietHour: { src: 'https://images.unsplash.com/photo-1778104960251-b1d82ac92ee9?auto=format&fit=crop&w=1400&q=82', alt: 'A cocktail with an orange slice on a bar counter' },
  // Chris Alvar — https://unsplash.com/photos/a-person-pouring-a-drink-into-a-metal-cup-AKoV-c6qyhQ
  menuGardenParty: { src: 'https://images.unsplash.com/photo-1739156618936-98c98c480b83?auto=format&fit=crop&w=1400&q=82', alt: 'A drink being poured into a metal cup' },
  // Edward Howell — https://unsplash.com/photos/red-liquid-in-clear-glass-jar-VXIpXxpZ5ms
  menuSmokedCherry: { src: 'https://images.unsplash.com/photo-1592483648228-b35146a4330c?auto=format&fit=crop&w=1400&q=82', alt: 'A deep red cocktail in a clear glass' },
  // Karol Chomka — https://unsplash.com/photos/two-glasses-of-champagne-on-a-table-YY-phoTAZjw
  menuCremant: { src: 'https://images.unsplash.com/photo-1669067166035-7e37abaecec8?auto=format&fit=crop&w=1400&q=82', alt: 'Two glasses of sparkling wine on a table' },
  // Eugenia Pan'kiv — https://unsplash.com/photos/a-bottle-of-champagne-in-a-glass-TTpBmO6JDqc
  menuGrowerChampagne: { src: 'https://images.unsplash.com/photo-1667853539601-b9d6efe2d8c2?auto=format&fit=crop&w=1400&q=82', alt: 'A bottle of champagne beside a glass' },
  // Raúl Mermans García — https://unsplash.com/photos/white-wine-being-poured-into-a-glass-d3jqyWCQqQk
  menuAlbarino: { src: 'https://images.unsplash.com/photo-1776191707344-851c3fc614ce?auto=format&fit=crop&w=1400&q=82', alt: 'White wine being poured into a glass' },
  // Sergei Tokarev — https://unsplash.com/photos/two-glasses-of-wine-0-ed27HFpcg
  menuPinotNoir: { src: 'https://images.unsplash.com/photo-1658386193986-fb1514c66ada?auto=format&fit=crop&w=1400&q=82', alt: 'Two glasses of wine on a table' },
  // Geoffrey Moffett — https://unsplash.com/photos/olives-bread-and-dips-make-a-delicious-appetizer-pRvbAfPNNNc
  menuGildas: { src: 'https://images.unsplash.com/photo-1750874695064-f851719d1858?auto=format&fit=crop&w=1400&q=82', alt: 'Olives, bread and dips arranged as an appetizer' },
  // Vera Cho — https://unsplash.com/photos/french-fries-in-fry-basket-lv7H9OKj_f4
  menuTruffleFries: { src: 'https://images.unsplash.com/photo-1534938665420-4193effeacc4?auto=format&fit=crop&w=1400&q=82', alt: 'French fries served in a fry basket' },
  // Felix Ramirez — https://unsplash.com/photos/burrata-cheese-with-cherry-tomatoes-and-basil-Yw6fO5vewuw
  menuBurrata: { src: 'https://images.unsplash.com/photo-1760023570385-ee484f7076b3?auto=format&fit=crop&w=1400&q=82', alt: 'Burrata with cherry tomatoes and basil' },
  // tom tang — https://unsplash.com/photos/a-plate-of-stir-fried-mushrooms-and-bamboo-shoots-p63ldT2aqow
  menuCrispyMushrooms: { src: 'https://images.unsplash.com/photo-1756139700718-b6c3c0d2b616?auto=format&fit=crop&w=1400&q=82', alt: 'A plate of stir-fried mushrooms' },
  // Fran Taylor — https://unsplash.com/photos/festive-wooden-board-with-assorted-cheese-ham-crackers-and-grapes-OUV0LdW55ec
  menuCheeseBoard: { src: 'https://images.unsplash.com/photo-1780480643131-f86e5c1facf5?auto=format&fit=crop&w=1400&q=82', alt: 'A wooden board with cheese, ham, crackers and grapes' },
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
// Menu.

export type MenuTag = 'House favourite' | 'Zero proof' | 'Vegan' | 'Gluten free'
export const MENU_TAGS: MenuTag[] = ['House favourite', 'Zero proof', 'Vegan', 'Gluten free']

export type MenuItem = { name: string; photo: PhotoKey; description: string; price: number; tags: MenuTag[]; abv?: string }
export type MenuSection = { id: string; label: string; intro: string; photo: PhotoKey; items: MenuItem[] }

export const MENU: MenuSection[] = [
  {
    id: 'signatures',
    label: 'Signatures',
    intro: 'Our own drinks, written each season by the bar team.',
    photo: 'coupe',
    items: [
      { name: 'Velvet Hour', photo: 'menuVelvetHour', description: 'Cognac, black fig, Amontillado, a drop of cacao. Stirred, served on a large cube.', price: 16, tags: ['House favourite', 'Vegan', 'Gluten free'], abv: '24%' },
      { name: 'Lantern Row', photo: 'menuLanternRow', description: 'Gin, white peach, chamomile, sparkling wine.', price: 15, tags: ['Vegan', 'Gluten free'], abv: '12%' },
      { name: 'Midnight Garden', photo: 'menuMidnightGarden', description: 'Mezcal, green chartreuse, cucumber, lime, sea salt.', price: 16, tags: ['Vegan', 'Gluten free'], abv: '18%' },
      { name: 'Gold Leaf Sour', photo: 'menuGoldLeafSour', description: 'Bourbon, honey, lemon, egg white, edible gold.', price: 17, tags: ['House favourite', 'Gluten free'], abv: '16%' },
      { name: 'Riverside Spritz', photo: 'menuRiversideSpritz', description: 'Rhubarb aperitivo, verjus, soda, orange.', price: 13, tags: ['Vegan', 'Gluten free'], abv: '8%' },
    ],
  },
  {
    id: 'classics',
    label: 'Classics',
    intro: 'The drinks that built the bar, made the way they were first written.',
    photo: 'negroni',
    items: [
      { name: 'Negroni', photo: 'menuNegroni', description: 'Gin, Campari, sweet vermouth. Stirred, orange zest.', price: 14, tags: ['House favourite', 'Vegan', 'Gluten free'], abv: '26%' },
      { name: 'Old Fashioned', photo: 'menuOldFashioned', description: 'Rye, demerara, Angostura and orange bitters.', price: 15, tags: ['Vegan', 'Gluten free'], abv: '32%' },
      { name: 'Martini', photo: 'menuMartini', description: 'Gin or vodka, dry vermouth, olive or twist. As cold as we can make it.', price: 15, tags: ['Vegan', 'Gluten free'], abv: '30%' },
      { name: 'Daiquiri', photo: 'menuDaiquiri', description: 'White rum, lime, sugar. Nothing else.', price: 13, tags: ['Vegan', 'Gluten free'], abv: '20%' },
      { name: 'Espresso Martini', photo: 'menuEspressoMartini', description: 'Vodka, coffee liqueur, fresh espresso.', price: 14, tags: ['Vegan', 'Gluten free'], abv: '18%' },
    ],
  },
  {
    id: 'zero',
    label: 'Zero proof',
    intro: 'Made with the same care, the same ice and the same glassware.',
    photo: 'champagne',
    items: [
      { name: 'Quiet Hour', photo: 'menuQuietHour', description: 'Non-alcoholic aperitivo, pink grapefruit, tonic.', price: 9, tags: ['Zero proof', 'Vegan', 'Gluten free'] },
      { name: 'Garden Party', photo: 'menuGardenParty', description: 'Cucumber, elderflower, lime, soda, mint.', price: 9, tags: ['Zero proof', 'House favourite', 'Vegan', 'Gluten free'] },
      { name: 'Smoked Cherry', photo: 'menuSmokedCherry', description: 'Cherry, lapsang tea, lemon, a wisp of smoke.', price: 10, tags: ['Zero proof', 'Vegan', 'Gluten free'] },
    ],
  },
  {
    id: 'wine',
    label: 'Wine & bubbles',
    intro: 'A short list from small growers, most by the glass.',
    photo: 'champagne',
    items: [
      { name: 'Crémant de Loire, brut', photo: 'menuCremant', description: 'Fine bubbles, green apple, brioche.', price: 12, tags: ['Vegan', 'Gluten free'] },
      { name: 'Grower Champagne, extra brut', photo: 'menuGrowerChampagne', description: 'Chalky, lemon, almond. By the glass or bottle.', price: 19, tags: ['House favourite', 'Gluten free'] },
      { name: 'Albariño', photo: 'menuAlbarino', description: 'Salty, peach, bright. From Rías Baixas.', price: 11, tags: ['Vegan', 'Gluten free'] },
      { name: 'Pinot Noir', photo: 'menuPinotNoir', description: 'Light, red cherry, a little earth.', price: 13, tags: ['Gluten free'] },
    ],
  },
  {
    id: 'plates',
    label: 'Small plates',
    intro: 'From the kitchen until an hour before close.',
    photo: 'candles',
    items: [
      { name: 'Gildas', photo: 'menuGildas', description: 'Anchovy, olive and guindilla pepper on a stick.', price: 7, tags: ['Gluten free'] },
      { name: 'Truffle fries', photo: 'menuTruffleFries', description: 'Parmesan, rosemary salt, aioli.', price: 9, tags: ['House favourite'] },
      { name: 'Burrata', photo: 'menuBurrata', description: 'Blood orange, pistachio, basil oil.', price: 14, tags: ['Gluten free'] },
      { name: 'Crispy mushrooms', photo: 'menuCrispyMushrooms', description: 'Oyster mushrooms, chilli honey, sesame.', price: 11, tags: ['Vegan'] },
      { name: 'Cheese board', photo: 'menuCheeseBoard', description: 'Three cheeses, quince, crackers.', price: 18, tags: [] },
    ],
  },
]

// ---------------------------------------------------------------------------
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
  eyebrow: 'Menu',
  title: 'Drinks & small plates',
  intro: 'Seasonal signatures, the classics done properly, zero-proof drinks with the same care, and small plates until an hour before close.',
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
  { to: '/packages', label: 'Packages' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/visit', label: 'Visit' },
]
