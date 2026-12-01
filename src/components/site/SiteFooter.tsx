import { Link } from '@tanstack/react-router'

const footerLinks = [
  { label: 'Scripts', href: '#scripts' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

/** Quiet editorial footer shared by every page. */
export function SiteFooter() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-line bg-cream/60">
      <div className="mx-auto flex w-full max-w-content flex-col gap-10 px-5 py-14 sm:px-8 md:flex-row md:items-end md:justify-between">
        <div className="space-y-2">
          <Link
            to="/"
            className="font-display text-3xl text-ink transition-colors hover:text-burgundy"
          >
            Mouna Boussif
          </Link>
          <p className="text-[0.7rem] font-medium tracking-[0.3em] text-taupe uppercase">
            Creative Strategist | Copywriter
          </p>
        </div>

        <nav aria-label="Footer" className="flex flex-wrap gap-x-8 gap-y-3">
          {footerLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm tracking-wide text-ink/80 underline-offset-8 transition-colors hover:text-burgundy hover:underline"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <p className="text-xs tracking-wide text-taupe">
          © {year} Mouna Boussif. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
