import { cn } from '@/lib/utils'
import { cdnImage } from '@/lib/images'
import type { ScriptTone } from '@/data/scripts'

const toneStyles: Record<
  ScriptTone,
  { surface: string; text: string; frame: string; meta: string }
> = {
  burgundy: {
    surface: 'bg-burgundy',
    text: 'text-ivory',
    frame: 'border-champagne/70',
    meta: 'text-ivory/80',
  },
  deep: {
    surface: 'bg-burgundy-deep',
    text: 'text-ivory',
    frame: 'border-rose/60',
    meta: 'text-ivory/75',
  },
  rose: {
    surface: 'bg-rose',
    text: 'text-burgundy-deep',
    frame: 'border-burgundy-deep/50',
    meta: 'text-burgundy-deep/85',
  },
  champagne: {
    surface: 'bg-champagne',
    text: 'text-ink',
    frame: 'border-ink/35',
    meta: 'text-ink/75',
  },
  cream: {
    surface: 'bg-cream',
    text: 'text-burgundy-deep',
    frame: 'border-burgundy/45',
    meta: 'text-burgundy/85',
  },
}

export type ScriptCoverProps = {
  title: string
  category: string
  tone?: ScriptTone
  /** Optional cover image path in /public; rendered through the Image CDN. */
  coverImage?: string
  /** Optional edition marker shown in the top-right corner, e.g. "No. 01". */
  index?: string
  className?: string
}

/**
 * Typographic book-style cover for a script. It is decorative: the surrounding
 * link or heading supplies the accessible name.
 */
export function ScriptCover({
  title,
  category,
  tone = 'burgundy',
  coverImage,
  index,
  className,
}: ScriptCoverProps) {
  const styles = toneStyles[tone]

  return (
    <div
      aria-hidden="true"
      className={cn(
        'relative isolate flex aspect-[3/4] w-full flex-col overflow-hidden rounded-[2px] shadow-[0_22px_40px_-28px_rgba(84,26,42,0.6)] transition-transform duration-500 ease-out motion-reduce:transition-none',
        styles.surface,
        styles.text,
        className,
      )}
    >
      {coverImage && (
        <>
          <img
            src={cdnImage(coverImage, { width: 720, height: 960 })}
            alt=""
            loading="lazy"
            className="absolute inset-0 -z-10 h-full w-full object-cover"
          />
          <span className="absolute inset-0 -z-10 bg-burgundy-deep/35" />
        </>
      )}
      <span
        className={cn(
          'pointer-events-none absolute inset-3 border',
          styles.frame,
        )}
      />
      <div className="relative flex h-full flex-col justify-between p-7 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <span
            className={cn(
              'text-[0.62rem] font-semibold tracking-[0.28em] uppercase',
              styles.meta,
            )}
          >
            {category}
          </span>
          {index && (
            <span className="font-display text-sm italic opacity-85">
              {index}
            </span>
          )}
        </div>
        <p className="font-display text-3xl leading-[1.02] sm:text-4xl">
          {title}
        </p>
      </div>
    </div>
  )
}
