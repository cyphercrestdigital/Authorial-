import Link from 'next/link'
import { navLinks } from '@/lib/data'

const groups = [
  {
    title: 'Discover',
    links: navLinks,
  },
  {
    title: 'Company',
    links: [
      { href: '/', label: 'About Authorial' },
      { href: '/', label: 'Careers' },
      { href: '/', label: 'Press' },
      { href: '/', label: 'Contact' },
    ],
  },
  {
    title: 'For Creators',
    links: [
      { href: '/', label: 'Publish with us' },
      { href: '/', label: 'Submit a manuscript' },
      { href: '/', label: 'Go live' },
      { href: '/', label: 'Start a podcast' },
    ],
  },
]

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <span className="font-heading text-2xl font-semibold tracking-tight text-foreground">
              Authorial
            </span>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">
              A global home for stories in every form — books, podcasts, live
              radio, a daily paper, and live readings from creators on every
              continent.
            </p>
            <form className="mt-5 flex max-w-sm gap-2">
              <input
                type="email"
                required
                placeholder="Your email"
                aria-label="Email address"
                className="min-w-0 flex-1 rounded-full border border-border bg-background px-4 py-2.5 text-sm outline-none placeholder:text-muted-foreground focus:border-primary"
              />
              <button
                type="submit"
                className="rounded-full bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Subscribe
              </button>
            </form>
          </div>

          {groups.map((group) => (
            <div key={group.title}>
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-foreground">
                {group.title}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {group.links.map((link, i) => (
                  <li key={`${link.label}-${i}`}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Authorial Literary House. All rights reserved.</p>
          <div className="flex gap-5">
            <Link href="/" className="hover:text-foreground">Privacy</Link>
            <Link href="/" className="hover:text-foreground">Terms</Link>
            <Link href="/" className="hover:text-foreground">Accessibility</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
