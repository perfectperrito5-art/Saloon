import { ButtonLink } from './Button'
import { Reveal } from './Reveal'
import { SectionHeading } from './Typography'

/** Homepage appointment call to action. */
export function ReservationBand({ className }: { className?: string }) {
  return (
    <section
      aria-labelledby="appointment-title"
      className={`relative overflow-hidden bg-[linear-gradient(115deg,#ffffff_0%,var(--color-cream)_45%,var(--color-cream-2)_100%)] py-20 lg:py-28 ${className ?? ''}`}
    >
      <div className="container-page">
        <Reveal>
          <SectionHeading
            id="appointment-title"
            eyebrow="BOOK AN APPOINTMENT"
            title="Take a moment for yourself. Let our team help you bring your desired look to life."
            align="center"
            size="lg"
            className="[&_h2]:mx-auto [&_h2]:max-w-4xl [&_h2]:text-[2rem] [&_h2]:leading-[1.35] sm:[&_h2]:text-4xl lg:[&_h2]:text-[3.25rem]"
          />
        </Reveal>
        <Reveal delay={0.1} className="mt-9 flex justify-center">
          <ButtonLink to="/appointments" size="lg">
            Book Now
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  )
}
