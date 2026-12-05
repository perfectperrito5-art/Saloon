# Bar & lounge

A site for a cocktail bar and lounge, "Velvet Hour". The home page opens on a
dark photo hero with a large serif title, then the events lineup (Book Now
opens a ticket dialog), the private event spaces with framed photos and cut
corners, and a cream "Make a reservation" band. Behind it is a complete site:

- **Events:** the full lineup grouped by month, with kind filters, a free-entry
  toggle and search (all kept in the URL). Each event has its own page with
  details, lineup and a ticket form. Sold-out nights cannot be booked.
- **Reservations:** guests, date, seating area, live time slots from the
  Worker (with a loading state), details and a confirmation with a reference.
- **My bookings:** tables and tickets booked in this browser, kept in
  localStorage. Cancel (with a confirm dialog) or clear past ones.
- **Other pages:** menu with section tabs and dietary filters, private events
  (spaces, packages and an enquiry form), a gallery with filters and a
  lightbox, Visit (hours with an open-now badge, map, FAQ, contact form), a 404
  page and a live style guide at `/styleguide`.

## Run it

```sh
bun install
bun run dev        # http://localhost:5310 (Vite + the Worker in workerd)
bun run build      # dist/client (assets) + dist/bar_lounge/index.js (Worker)
bun run typecheck
```

## Edit it

- **`src/data.ts` holds every string, price, date and photo.** Start there.
  - `SITE`, `HOURS`: name, address, phone, email and opening hours.
  - `EVENTS`: the lineup. Dates are relative (`when: [weekday, weeksAhead]`)
    so the demo never shows past nights; switch to fixed ISO dates when you
    publish a real programme. `remaining: 0` marks a night sold out.
  - `SPACES`, `PACKAGES`, `EVENT_TYPES`: private event spaces and packages.
  - `MENU`, `GALLERY`, `FAQ`, `RESERVATION` (party size, seating areas, times).
  - Page copy: `HOME`, `EVENTS_PAGE`, `MENU_PAGE`, `PRIVATE_PAGE` and the rest.
- **Photos all sit behind one constant, `PHOTOS`, in `src/data.ts`.** The
  placeholders are generated images in `public/images/` (no real venue,
  people or brands). To use your own photography, change each entry's `src`
  (a file in `public/images/` or any URL) and its `alt` text. Every image on
  the site goes through `<Photo>` and `PHOTOS`.
- **Pages** are in `src/pages/`; routes are declared in `src/App.tsx` with
  react-router.
- **The design system** (tokens and components) is documented live at
  [`/styleguide`](http://localhost:5310/styleguide), drawn with the real
  components; it is also linked in the footer.
- **`src/worker/index.ts`** is the Cloudflare Worker:
  - `GET /api/availability?date=&party=` returns seating times. The demo
    pattern lives in `src/shared/availability.ts`; replace `slotsFor` with your
    booking system.
  - `POST /api/reservations`, `POST /api/event-bookings`,
    `POST /api/private-enquiries`, `POST /api/contact` and `POST /api/subscribe`
    check their input and return `201` with a reference. They return `422` with
    `fieldErrors` for bad fields, `400` when the body is not JSON, and `409`
    when a time is full, a night is sold out or too few tickets are left.
  - `GET /api/events`, `GET /api/health`; any other `/api/*` is a JSON `404`.

  The checks live in `src/shared/validation.ts`, which the forms and the Worker
  share. Nothing is stored server-side yet: connect these routes to email, a
  booking tool or a D1 table to keep bookings.

### Tokens (`src/styles.css`)

| Group | Tokens |
| --- | --- |
| Colour | `paper`, `cream`, `cream-2`, `line`, `line-strong`, `ink`, `ink-2`, `muted`, `faint` (decoration only), `gold` (frames, rules, display), `gold-ink` (small gold text), `gold-deep` (button fill), `gold-light` (gold on dark), `gold-soft`, `night`, `night-2`, `night-3`, `smoke`, `success`, `danger`, `scrim` |
| Type | `--font-display` Playfair Display (titles, buttons, wordmark), `--font-serif` Crimson Pro (body); utilities `font-display`, `eyebrow` |
| Shape | Square corners; the brand cut corner via `notch-tl`, `notch-br`, `notch-tl-br` and `--notch-sm/md/lg` (8, 14, 34px) |
| Shadow | `card`, `float`, `focus` |
| Motion | `--duration-fast/base/slow/drift`, `--ease-out-soft`; keyframes `drift` (hero), `rule-grow`, `fade-up`, `shimmer`, `flicker` |

The site is light, with dark hero, nav and footer bands. With
`prefers-reduced-motion`, the hero drift, rule growth and scroll reveals stop.

### Components (`src/components/`)

| Group | Components |
| --- | --- |
| Primitives | `Button` / `ButtonLink` (solid, outline, light, dark, ghost; sm/md/lg; loading), `IconButton`, `Field` + `Input` / `Select` / `Textarea`, `FormMessage`, `Badge`, `Chip`, `Tabs`, `Stepper`, `Accordion` |
| Layout | `Nav` (transparent over the hero, solid after scrolling, full-screen menu on mobile), `Footer`, `PageHero`, `SectionHeading`, `Eyebrow`, `GoldRule`, `Logo`, `Reveal`, `EmptyState`, `Skeleton`, `Toast` |
| Overlays | `Modal` and `useFocusTrap` (Tab is trapped, Esc closes, focus is restored), `Lightbox`, `TicketDialog` |
| Venue | `Photo`, `FramedPhoto`, `EventRow`, `TicketForm`, `SpaceFeature`, `ReservationBand`, `SlotPicker`, `EnquiryForm`, `ContactForm`, `NewsletterForm`, `AreaMap` |

## Deploy with Freebuff Sites

`deploy.json` already points at the build output. After `bun run build`, deploy
it with the `sites_deploy` tool (or the Sites API) from this directory.
