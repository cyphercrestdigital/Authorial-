import type { Metadata } from 'next'
import Image from 'next/image'
import { Headphones } from 'lucide-react'
import { PageHeader } from '@/components/page-header'
import { PodcastCard } from '@/components/cards/podcast-card'
import { FeaturedPodcastButton } from '@/components/featured-podcast-button'
import { podcasts } from '@/lib/data'

export const metadata: Metadata = {
  title: 'Podcasts — Authorial',
  description:
    'Listen to Authorial podcasts: author interviews, ideas, poetry readings and more. Play directly in your browser.',
}

export default function PodcastsPage() {
  const featured = podcasts[0]

  return (
    <>
      <PageHeader
        eyebrow="Podcasts"
        title="Conversations on books, ideas & language"
        description="Original shows from Authorial — author interviews, history from the margins, and poets reading their own work. Hit play and the audio follows you across the site."
      />

      {/* Featured episode */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid items-center gap-8 overflow-hidden rounded-2xl border border-border bg-card sm:grid-cols-[260px_1fr]">
          <div className="relative aspect-square w-full">
            <Image
              src={featured.cover || '/placeholder.svg'}
              alt={`${featured.show} cover art`}
              fill
              sizes="260px"
              className="object-cover"
            />
          </div>
          <div className="p-6 sm:pr-10">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-primary">
              <Headphones className="size-4" />
              Featured episode
            </span>
            <h2 className="mt-3 font-heading text-2xl font-semibold leading-tight text-foreground text-balance sm:text-3xl">
              {featured.title}
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {featured.show} · Episode {featured.episode} · {featured.duration}
            </p>
            <p className="mt-4 text-muted-foreground text-pretty">
              {featured.description}
            </p>
            <div className="mt-6">
              <FeaturedPodcastButton podcast={featured} />
            </div>
          </div>
        </div>
      </section>

      {/* All episodes */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6">
        <h2 className="font-heading text-2xl font-semibold tracking-tight text-foreground">
          Latest episodes
        </h2>
        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          {podcasts.map((p) => (
            <PodcastCard key={p.id} podcast={p} />
          ))}
        </div>
      </section>
    </>
  )
}
