import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

/** Small uppercase label with a champagne rule, used above headings. */
export function Eyebrow({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <p className={cn('eyebrow flex items-center gap-3', className)}>
      <span aria-hidden="true" className="h-px w-8 bg-champagne" />
      {children}
    </p>
  )
}
