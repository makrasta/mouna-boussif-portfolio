import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { Eyebrow } from '@/components/site/Eyebrow'

type SectionHeadingProps = {
  eyebrow?: string
  title: ReactNode
  description?: ReactNode
  align?: 'left' | 'center'
  className?: string
}

/** Editorial heading block: eyebrow, serif title, and optional supporting copy. */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  className,
}: SectionHeadingProps) {
  const centred = align === 'center'

  return (
    <header
      className={cn(
        'max-w-reading space-y-6',
        centred && 'mx-auto text-center',
        className,
      )}
    >
      {eyebrow && (
        <Eyebrow className={cn(centred && 'justify-center')}>{eyebrow}</Eyebrow>
      )}
      <h2 className="font-display text-4xl leading-[1.05] sm:text-5xl md:text-6xl">
        {title}
      </h2>
      {description && (
        <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
          {description}
        </p>
      )}
    </header>
  )
}
