import type { ScriptSummary } from "@/data/scripts";
import { ScriptCover } from "@/components/site/ScriptCover";
import { cn, getSafeExternalUrl } from "@/lib/utils";

type ScriptCardProps = {
  script: ScriptSummary;
  index: number;
};

/**
 * Editorial script card combining the book-style cover with category, title,
 * and description. Links directly to the script's Google Drive document when
 * `driveUrl` is provided; otherwise remains static and non-clickable.
 */
export function ScriptCard({ script, index }: ScriptCardProps) {
  const driveHref = getSafeExternalUrl(script.driveUrl);
  const edition = `No. ${String(index + 1).padStart(2, "0")}`;

  const content = (
    <>
      <ScriptCover
        title={script.title}
        category={script.category}
        tone={script.tone}
        coverImage={script.coverImage}
        index={edition}
        interactive={Boolean(driveHref)}
        className={cn(
          driveHref &&
            "group-hover:-translate-y-1.5 group-hover:shadow-[0_28px_48px_-24px_rgba(84,26,42,0.55)] group-focus-visible:-translate-y-1.5 motion-reduce:group-hover:translate-y-0 motion-reduce:group-focus-visible:translate-y-0",
        )}
      />
      <div className="mt-5 flex flex-1 flex-col text-left">
        <p className="text-[0.68rem] leading-[1.45] font-semibold tracking-[0.24em] text-taupe uppercase text-pretty">
          {script.category}
        </p>
        <h3
          className={cn(
            "mt-2 font-display text-2xl leading-[1.18] text-ink text-pretty",
            driveHref &&
              "transition-colors duration-300 group-hover:text-burgundy group-focus-visible:text-burgundy motion-reduce:transition-none",
          )}
        >
          {script.title}
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground text-pretty">
          {script.description}
        </p>
        {driveHref && (
          <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-[0.68rem] font-semibold tracking-[0.24em] text-burgundy uppercase opacity-0 translate-y-0.5 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 [@media(hover:none)]:translate-y-0 [@media(hover:none)]:opacity-85 motion-reduce:translate-y-0 motion-reduce:transition-none">
            <span>VIEW SCRIPT</span>
            <span
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0"
            >
              ↗
            </span>
          </span>
        )}
      </div>
    </>
  );

  if (!driveHref) {
    return <div className="flex h-full flex-col">{content}</div>;
  }

  return (
    <a
      href={driveHref}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex h-full flex-col rounded-[2px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background"
    >
      {content}
    </a>
  );
}
