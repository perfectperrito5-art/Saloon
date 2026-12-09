import { ArrowUpRight, Flower2, Hand, Scissors, Sparkles } from 'lucide-react'

import { ButtonLink } from '../components/Button'
import { PageHero } from '../components/PageHero'
import { ReservationBand } from '../components/ReservationBand'
import { Reveal } from '../components/Reveal'
import { SpaceFeature } from '../components/SpaceFeature'
import { SectionHeading } from '../components/Typography'
import { HOME, SPACES } from '../data'
import { useDocumentTitle } from '../lib/useDocumentTitle'

const serviceIcons = [Scissors, Hand, Sparkles, Flower2]

export function Home() {
  useDocumentTitle()

  return (
    <>
      <PageHero
        photo="hero"
        eyebrow={HOME.eyebrow}
        title={HOME.title.map((line, index) => (
          <span key={line} className={index === 0 ? 'block italic' : 'block'}>
            {line}
          </span>
        ))}
        size="lg"
      >
        <p>{HOME.intro}</p>
        <ButtonLink to="/services" variant="light" size="lg" className="mt-7">
          Explore Services
          <ArrowUpRight className="size-4" aria-hidden />
        </ButtonLink>
      </PageHero>

      <section aria-labelledby="services-title" className="py-20 lg:py-28">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              id="services-title"
              eyebrow={HOME.servicesEyebrow}
              title={HOME.servicesTitle}
              align="center"
              size="xl"
              className="[&_h2]:max-w-3xl"
            />
          </Reveal>
          <div className="mt-12 grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
            {HOME.services.map((service, index) => {
              const Icon = serviceIcons[index]
              return (
                <Reveal key={service.name} delay={index * 0.06}>
                  <article className="group flex h-full min-h-56 flex-col bg-paper px-7 py-8 transition-colors duration-300 hover:bg-cream/70 lg:min-h-64 lg:px-8 lg:py-10">
                    <Icon className="size-6 text-gold-ink" strokeWidth={1.4} aria-hidden />
                    <h3 className="mt-8 font-display text-[1.8rem] leading-tight text-ink lg:text-[2rem]">
                      {service.name}
                    </h3>
                    <p className="mt-3 max-w-[17rem] text-[1rem] leading-relaxed text-muted">
                      {service.summary}
                    </p>
                    <ButtonLink
                      to="/services"
                      variant="ghost"
                      size="sm"
                      className="mt-auto self-start pt-7"
                      aria-label={`Explore ${service.name} services`}
                    >
                      Explore
                      <ArrowUpRight className="size-4" aria-hidden />
                    </ButtonLink>
                  </article>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      <section aria-labelledby="experience-title" className="bg-[linear-gradient(180deg,#ffffff_0%,#f7f5f2_60%,#ffffff_100%)] pt-12 pb-24 lg:pb-32">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              id="experience-title"
              eyebrow={HOME.experienceEyebrow}
              title={HOME.experienceTitle}
              align="center"
              size="xl"
              className="[&_h2]:max-w-3xl"
            />
          </Reveal>
          <div className="mt-16 flex flex-col gap-24 lg:mt-20 lg:gap-32">
            {HOME.experience.map((copy, index) => (
              <SpaceFeature
                key={copy.eyebrow}
                space={SPACES[index]}
                flip={index % 2 === 1}
                eyebrow={copy.eyebrow}
                title={copy.title}
                summary={copy.summary}
                ctaLabel=""
              />
            ))}
          </div>
        </div>
      </section>

      <ReservationBand />
    </>
  )
}
