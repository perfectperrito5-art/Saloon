import { Minus, Plus } from 'lucide-react'

import { IconButton } from './Button'

/** − n + counter for guests or tickets. */
export function Stepper({ value, onChange, min = 1, max = 10, label, unit }: { value: number; onChange: (n: number) => void; min?: number; max?: number; label: string; unit: [string, string] }) {
  return (
    <div role="group" aria-label={label} className="inline-flex items-center gap-1">
      <IconButton aria-label={`Fewer ${unit[1]}`} onClick={() => onChange(Math.max(min, value - 1))} disabled={value <= min}>
        <Minus className="size-4" />
      </IconButton>
      <output aria-live="polite" className="min-w-28 text-center font-display text-xl">
        {value} {value === 1 ? unit[0] : unit[1]}
      </output>
      <IconButton aria-label={`More ${unit[1]}`} onClick={() => onChange(Math.min(max, value + 1))} disabled={value >= max}>
        <Plus className="size-4" />
      </IconButton>
    </div>
  )
}
