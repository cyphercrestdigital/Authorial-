import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { articles } from '@/lib/data'

export const metadata: Metadata = {
  title: 'The Paper — Authorial',
  description:
    'The Authorial Paper: daily reporting and essays on books, publishing, audio and literary culture from around the world.',
}

const sections = ['Publishing', 'Awards', 'Audio', 'Culture', 'Business', 'Reviews']

export default function NewsPage() {
  const lead = articles.find((a) => a.lead) ?? articles[0]
  const secondary = articles.filter((a) => a.id !== lead.id)
  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  return (
    <>
      {/* Masthead */}
      <header className="border-b-2 border-foreground bg-background">
        <div className="mx-auto max-w-6xl px-4 py-8 text-center sm:px-6">
          <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
            {today} · World Edition
          </p>
          <h1 className="mt-3 font-heading text-5xl font-semibold tracking-tight text-foreground sm:text-7xl">
            The Authorial Paper
          </h1>
          <p className="mt-3 text-sm italic text-muted-foreground">
            Reporting on books, ideas and the business of stories — since 1998
          </p>
        </div>
        <nav className="border-t border-border">
          <ul className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-6 gap-y-2 px-4 py-3 sm:px-6">
            {sections.map((s) => (
              <li key={s}>
                <Link
                  href="/news"
                  className="text-xs font-semibold uppercase tracking-[0.15em] text-muted-foreground transition-colors hover:text-primary"
                >
                  {s}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      {/* Front page */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[1.6fr_1fr] lg:divide-x lg:divide-border">
          {/* Lead */}
          <article className="lg:pr-10">
            <span className="text-xs font-semibold uppercase tracking-[0.15em] text-primary">
              {lead.category}
            </span>
            <h2 className="mt-2 font-heading text-3xl font-semibold leading-tight text-foreground text-balance sm:text-4xl">
              {lead.title}
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              By {lead.author} · {lead.date} · {lead.readTime}
            </p>
            <div className="mt-5 columns-1 gap-8 text-[15px] leading-relaxed text-foreground/90 sm:columns-2 [&>p]:mb-4">
              <p className="float-left mr-3 font-heading text-6xl font-semibold leading-[0.8] text-primary">
                {lead.excerpt.charAt(0)}
              </p>
              <p>{lead.excerpt.slice(1)}</p>
              <p>
                Across the industry, editors describe a readership that is more
                curious and more global than ever before — willing to follow a
                story across borders, languages and formats.
              </p>
              <p>
                &ldquo;Readers have stopped thinking in categories,&rdquo; one
                publisher told The Paper. &ldquo;They want the book, the
                podcast, the live reading — the whole world of a story.&rdquo;
              </p>
              <p>
                Whether that appetite holds is the question now facing houses
                large and small, from Lagos to Stockholm to Mexico City.
              </p>
            </div>
            <Link
              href="/news"
              className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
            >
              Continue reading
              <ArrowRight className="size-4" />
            </Link>
          </article>

          {/* Sidebar column */}
          <div className="lg:pl-2">
            <h3 className="border-b border-foreground pb-2 font-heading text-lg font-semibold text-foreground">
              More from today
            </h3>
            <ul className="mt-4 divide-y divide-border">
              {secondary.map((a) => (
                <li key={a.id}>
                  <Link href="/news" className="group block py-4">
                    <span className="text-[11px] font-semibold uppercase tracking-wide text-primary">
                      {a.category}
                    </span>
                    <h4 className="mt-1 font-heading text-lg font-medium leading-snug text-foreground group-hover:text-primary text-balance">
                      {a.title}
                    </h4>
                    <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
                      {a.excerpt}
                    </p>
                    <p className="mt-1.5 text-xs text-muted-foreground">
                      {a.author} · {a.readTime}
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Publish CTA */}
      <section className="border-t border-border bg-card">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 py-12 sm:flex-row sm:items-center sm:px-6">
          <div>
            <h2 className="font-heading text-2xl font-semibold tracking-tight text-foreground">
              Publish with The Authorial Paper
            </h2>
            <p className="mt-2 max-w-xl text-muted-foreground text-pretty">
              Pitch essays, reviews and reporting on literary culture to our
              editors. We commission writers from every corner of the world.
            </p>
          </div>
          <Link
            href="/news"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Submit a pitch
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>
    </>
  )
}
