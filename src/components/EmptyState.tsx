import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'

import { cx } from '../lib/cx'

export function EmptyState({ icon: Icon, title, children, action, className }: { icon: LucideIcon; title: string; children?: ReactNode; action?: ReactNode; className?: string }) {
  return (
    <div className={cx('flex flex-col items-center border border-dashed border-line-strong px-6 py-14 text-center', className)}>
      <span className="mb-5 inline-flex size-14 items-center justify-center rounded-full border border-gold/60 text-gold-ink">
        <Icon className="size-6" strokeWidth={1.4} aria-hidden />
      </span>
      <h3 className="font-display text-2xl">{title}</h3>
      {children && <p className="mt-2 max-w-md text-pretty text-muted">{children}</p>}
      {action && <div className="mt-6">{action}</div>}
    </div>
  )
}

export function Skeleton({ className }: { className?: string }) {
  return <span aria-hidden className={cx('skeleton block', className)} />
}
