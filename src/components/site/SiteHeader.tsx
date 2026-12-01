import { useState } from 'react'
import { Link } from '@tanstack/react-router'
import { Menu } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'

const navItems = [
  { label: 'Scripts', href: '#scripts' },
  { label: 'About ', href: '#about' },
  { label: 'Expertise', href: '#expertise' },
  { label: 'Contact', href: '#contact' },
  
]

/** Sticky editorial header with the wordmark, section links, and a mobile sheet menu. */
export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ivory/90 backdrop-blur supports-[backdrop-filter]:bg-ivory/80">
      <div className="mx-auto flex h-20 w-full max-w-content items-center justify-between px-5 sm:px-8">
        <Link to="/" className="group flex flex-col leading-none">
          <span className="font-display text-2xl font-medium tracking-tight text-ink transition-colors group-hover:text-burgundy">
            Mouna Boussif
          </span>
          <span className="mt-1.5 text-[0.6rem] font-medium tracking-[0.3em] text-taupe uppercase">
            Creative Strategist | Copywriter
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-9 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm tracking-wide text-ink/80 underline-offset-8 transition-colors hover:text-burgundy hover:underline"
            >
              {item.label}
            </a>
          ))}
          <Button
  asChild
  size="sm"
  className="rounded-none px-5 tracking-wide"
>
  <a
    href="https://wa.me/55074753"
    target="_blank"
    rel="noopener noreferrer"
  >
    Get in touch
  </a>
</Button>
        </nav>

        <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              aria-label="Open menu"
            >
              <Menu />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="bg-ivory">
            <SheetHeader>
              <SheetTitle className="font-display text-3xl">Menu</SheetTitle>
              <SheetDescription>Browse the site sections.</SheetDescription>
            </SheetHeader>
            <nav aria-label="Mobile" className="flex flex-col px-4">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="border-b border-line py-4 font-display text-3xl text-ink transition-colors hover:text-burgundy"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  )
}
