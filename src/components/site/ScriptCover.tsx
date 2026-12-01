import { cn } from "@/lib/utils";
import { cdnImage } from "@/lib/images";
import type { ScriptTone } from "@/data/scripts";

const toneStyles: Record<
  ScriptTone,
  { surface: string; text: string; frame: string; meta: string }
> = {
  burgundy: {
    surface: "bg-burgundy",
    text: "text-ivory",
    frame: "border-champagne/70",
    meta: "text-ivory/80",
  },
  deep: {
    surface: "bg-burgundy-deep",
    text: "text-ivory",
    frame: "border-rose/60",
    meta: "text-ivory/75",
  },
  rose: {
    surface: "bg-rose",
    text: "text-burgundy-deep",
    frame: "border-burgundy-deep/50",
    meta: "text-burgundy-deep/85",
  },
  champagne: {
    surface: "bg-champagne",
    text: "text-ink",
    frame: "border-ink/35",
    meta: "text-ink/75",
  },
  cream: {
    surface: "bg-cream",
    text: "text-burgundy-deep",
    frame: "border-burgundy/45",
    meta: "text-burgundy/85",
  },
};

export type ScriptCoverProps = {
  title: string;
  category: string;
  tone?: ScriptTone;
  /** Optional cover image path in /public; rendered through the Image CDN. */
  coverImage?: string;
  /** Optional edition marker shown in the top-right corner, e.g. "No. 01". */
  index?: string;
  /** True when the surrounding card links to a Google Drive document. */
  interactive?: boolean;
  className?: string;
};

/** Official Google Drive triangle emblem. */
function GoogleDriveIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 87.3 78"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M6.6 66.85l3.85 6.65c.8 1.4 1.95 2.5 3.3 3.3l13.75-23.8H0c0 1.55.4 3.1 1.2 4.5l5.4 9.35z"
        fill="#0066DA"
      />
      <path
        d="M43.65 25L29.9 1.2c-1.35.8-2.5 1.9-3.3 3.3l-25.4 44A9.06 9.06 0 0 0 0 53h27.5l16.15-28z"
        fill="#00AC47"
      />
      <path
        d="M73.55 76.8c1.35-.8 2.5-1.9 3.3-3.3l1.6-2.75 7.65-13.25c.8-1.4 1.2-2.95 1.2-4.5H59.798l5.852 11.5 7.9 12.3z"
        fill="#EA4335"
      />
      <path
        d="M43.65 25L57.4 1.2C56.05.4 54.5 0 52.9 0H34.4c-1.6 0-3.15.45-4.5 1.2l13.75 23.8z"
        fill="#00832D"
      />
      <path
        d="M59.8 53H27.5L13.75 76.8c1.35.8 2.9 1.2 4.5 1.2h50.8c1.6 0 3.15-.45 4.5-1.2L59.8 53z"
        fill="#2684FC"
      />
      <path
        d="M73.4 26.5l-12.7-22c-.8-1.4-1.95-2.5-3.3-3.3L43.65 25 59.8 53h27.45c0-1.55-.4-3.1-1.2-4.5l-12.65-22z"
        fill="#FFBA00"
      />
    </svg>
  );
}

/**
 * Typographic book-style cover for a script. It is decorative: the surrounding
 * link or heading supplies the accessible name.
 */
export function ScriptCover({
  title,
  category,
  tone = "burgundy",
  coverImage,
  index,
  interactive = false,
  className,
}: ScriptCoverProps) {
  const styles = toneStyles[tone];

  return (
    <div
      aria-hidden="true"
      className={cn(
        "relative isolate flex aspect-[3/4] w-full flex-col overflow-hidden rounded-[2px] shadow-[0_22px_40px_-28px_rgba(84,26,42,0.6)] transition-[transform,box-shadow] duration-500 ease-out motion-reduce:transition-none",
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
          "pointer-events-none absolute inset-3 border",
          styles.frame,
        )}
      />
      <div className="relative flex h-full flex-col justify-between gap-6 p-7 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <span
            className={cn(
              "text-[0.62rem] leading-[1.45] font-semibold tracking-[0.24em] uppercase text-pretty",
              styles.meta,
            )}
          >
            {category}
          </span>
          {index && (
            <span className="shrink-0 whitespace-nowrap font-display text-sm italic opacity-85">
              {index}
            </span>
          )}
        </div>
        <div className="flex flex-1 items-center justify-center">
          <GoogleDriveIcon
            className={cn(
              "h-9 w-10 transition-transform duration-300 ease-out motion-reduce:transition-none",
              interactive
                ? "opacity-95 group-hover:scale-110 group-hover:opacity-100 group-focus-visible:scale-110 motion-reduce:group-hover:scale-100"
                : "opacity-85",
            )}
          />
        </div>
        <p className="font-display text-3xl leading-[1.04] text-pretty sm:text-4xl">
          {title}
        </p>
      </div>
    </div>
  );
}
