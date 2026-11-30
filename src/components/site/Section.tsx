import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'

/** Full-width page band with consistent editorial padding and a centred content column. */
export function Section({
  className,
  children,
  ...props
}: ComponentProps<'section'>) {
  return (
    <section
      className={cn('scroll-mt-24 px-5 py-20 sm:px-8 md:py-28', className)}
      {...props}
    >
      <div className="mx-auto w-full max-w-content">{children}</div>
    </section>
  )
}
