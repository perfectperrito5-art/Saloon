import type { VenueEvent } from '../data'
import { Modal } from './Modal'
import { TicketForm } from './TicketForm'

export function TicketDialog({ event, onClose }: { event: VenueEvent | null; onClose: () => void }) {
  return (
    <Modal open={!!event} onClose={onClose} title={event ? event.title : ''} description={event?.summary}>
      {event && <TicketForm key={event.slug} event={event} onDone={onClose} />}
    </Modal>
  )
}
