import { Compass } from 'lucide-react'

import { ButtonLink } from '../components/Button'
import { PageHero } from '../components/PageHero'
import { NOT_FOUND } from '../data'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function NotFound({ what = 'page' }: { what?: 'page' | 'event' }) {
  useDocumentTitle('Not found')
  const copy = NOT_FOUND[what]
  return (
    <PageHero photo="candles" eyebrow="404" icon={Compass} title={copy.title}>
      <p>{copy.body}</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <ButtonLink to={what === 'event' ? '/events' : '/'} size="lg">
          {copy.cta}
        </ButtonLink>
        <ButtonLink to="/reservations" variant="light" size="lg">
          Reserve a table
        </ButtonLink>
      </div>
    </PageHero>
  )
}
