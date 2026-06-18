import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, BookOpen, Headphones, Radio, Newspaper, Video, Globe } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'
import { BookCard } from '@/components/cards/book-card'
import { PodcastCard } from '@/components/cards/podcast-card'
import { AuthorCard } from '@/components/cards/author-card'
import { LiveCard } from '@/components/cards/live-card'
import { RadioPlayButton } from '@/components/radio-play-button'
import { books, podcasts, authors, articles, liveStreams, stations } from '@/lib/data'

const features = [
  { icon: BookOpen, label: 'Books', href: '/books' },
  { icon: Headphones, label: 'Podcasts', href: '/podcasts' },
  { icon: Radio, label: 'Live Radio', href: '/radio' },
  { icon: Newspaper, label: 'The Paper', href: '/news' },
  { icon: Globe, label: 'Authors', href: '/authors' },
  { icon: Video, label: 'Live', href: '/live' },
]

export default function HomePage() {
  const featuredAuthor = authors[0]
  const leadArticle = articles[0]

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:items-center lg:py-20">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground">
              <span className="size-1.5 rounded-full bg-primary" />
              Stories from every corner of the world
            </p>
            <h1 className="mt-5 font-heading text-4xl font-semibold leading-[1.05] tracking-tight text-foreground text-balance sm:text-5xl lg:text-6xl">
              The world&apos;s stories, in every form.
            </h1>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-muted-foreground text-pretty">
              Authorial brings together books, podcasts, live radio, a daily paper,
              author spotlights, and live readings — one global house for
              everyone who loves to read and listen.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/books"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Explore the library
                <ArrowRight className="size-4" />
              </Link>
              <Link
                href="/radio"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-3 text-sm font-medium text-foreground transition-colors hover:border-primary"
              >
                <Radio className="size-4" />
                Listen live
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-xl ring-1 ring-border">
              <Image
                src="/images/hero-library.png"
                alt="A grand library reading room bathed in warm afternoon light"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-5 -left-3 hidden rounded-xl border border-border bg-card p-4 shadow-lg sm:block">
              <p className="text-2xl font-semibold text-foreground">2,400+</p>
              <p className="text-xs text-muted-foreground">titles & growing</p>
            </div>
          </div>
        </div>

        {/* Feature nav strip */}
        <div className="border-t border-border bg-card/50">
          <div className="mx-auto grid max-w-7xl grid-cols-3 divide-x divide-border px-4 sm:px-6 lg:grid-cols-6">
            {features.map((f) => (
              <Link
                key={f.label}
                href={f.href}
                className="flex flex-col items-center gap-2 py-5 text-center transition-colors hover:bg-muted"
              >
                <f.icon className="size-5 text-primary" />
                <span className="text-xs font-medium text-foreground">{f.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured books */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <SectionHeading
          eyebrow="The Library"
          title="Featured & bestselling books"
          href="/books"
        />
        <div className="mt-8 grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-3 lg:grid-cols-5">
          {books.slice(0, 5).map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      </section>

      {/* Radio band */}
      <section className="border-y border-border bg-card">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2">
          <div className="relative aspect-[16/10] overflow-hidden rounded-2xl ring-1 ring-border">
            <Image
              src="/images/radio-studio.png"
              alt="A warm vintage radio broadcast studio"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <span className="absolute left-4 top-4 flex items-center gap-2 rounded-full bg-live px-3 py-1 text-xs font-bold uppercase tracking-wide text-primary-foreground">
              <span className="size-1.5 animate-pulse rounded-full bg-primary-foreground" />
              On air
            </span>
          </div>
          <div>
            <SectionHeading eyebrow="Live Radio" title="Always something to listen to" />
            <p className="mt-4 text-muted-foreground text-pretty">
              Three round-the-clock stations of readings, interviews, slow
              fiction and poetry — streaming from studios around the world.
            </p>
            <ul className="mt-6 space-y-3">
              {stations.map((s) => (
                <li
                  key={s.id}
                  className="flex items-center justify-between gap-4 rounded-xl border border-border bg-background p-4"
                >
                  <div className="min-w-0">
                    <p className="font-heading text-base font-semibold text-foreground">
                      {s.name}
                    </p>
                    <p className="truncate text-sm text-muted-foreground">
                      Now: {s.nowPlaying}
                    </p>
                  </div>
                  <RadioPlayButton station={s} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Podcasts */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <SectionHeading
          eyebrow="Podcasts"
          title="Conversations worth your commute"
          href="/podcasts"
        />
        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          {podcasts.map((p) => (
            <PodcastCard key={p.id} podcast={p} />
          ))}
        </div>
      </section>

      {/* Author spotlight */}
      <section className="border-y border-border bg-card">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_1.2fr]">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-2xl ring-1 ring-border">
            <Image
              src={featuredAuthor.photo || '/placeholder.svg'}
              alt={`Portrait of ${featuredAuthor.name}`}
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
            />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              Author Spotlight
            </p>
            <h2 className="mt-2 font-heading text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              {featuredAuthor.name}
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {featuredAuthor.genre} · {featuredAuthor.country}
            </p>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground text-pretty">
              {featuredAuthor.bio}
            </p>
            <Link
              href="/authors"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Meet our authors
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* News + Live grid */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <SectionHeading eyebrow="The Paper" title="Today in publishing" href="/news" />
            <Link
              href="/news"
              className="group mt-8 block overflow-hidden rounded-2xl border border-border bg-card"
            >
              <div className="p-6">
                <span className="text-xs font-semibold uppercase tracking-wide text-primary">
                  {leadArticle.category}
                </span>
                <h3 className="mt-2 font-heading text-2xl font-semibold leading-tight text-foreground text-balance group-hover:text-primary">
                  {leadArticle.title}
                </h3>
                <p className="mt-3 text-muted-foreground text-pretty">
                  {leadArticle.excerpt}
                </p>
                <p className="mt-4 text-xs text-muted-foreground">
                  {leadArticle.author} · {leadArticle.date} · {leadArticle.readTime}
                </p>
              </div>
            </Link>
            <ul className="mt-4 divide-y divide-border">
              {articles.slice(1, 4).map((a) => (
                <li key={a.id}>
                  <Link href="/news" className="group flex flex-col gap-1 py-4">
                    <span className="text-[11px] font-semibold uppercase tracking-wide text-primary">
                      {a.category}
                    </span>
                    <span className="font-heading text-lg font-medium text-foreground group-hover:text-primary">
                      {a.title}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {a.author} · {a.readTime}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <SectionHeading eyebrow="Live Now" title="Readings & rooms" href="/live" />
            <div className="mt-8 grid grid-cols-2 gap-4">
              {liveStreams.slice(0, 2).map((s) => (
                <LiveCard key={s.id} stream={s} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Authors row */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6">
        <SectionHeading eyebrow="Voices" title="More authors to discover" href="/authors" />
        <div className="mt-8 grid grid-cols-2 gap-5 lg:grid-cols-4">
          {authors.map((a) => (
            <AuthorCard key={a.id} author={a} />
          ))}
        </div>
      </section>
    </>
  )
}
