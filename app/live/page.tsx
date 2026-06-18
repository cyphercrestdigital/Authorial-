import type { Metadata } from 'next'
import Image from 'next/image'
import { Eye, Heart, Share2, ExternalLink } from 'lucide-react'
import { PageHeader } from '@/components/page-header'
import { LiveCard } from '@/components/cards/live-card'
import { LiveChat } from '@/components/live-chat'
import { liveStreams } from '@/lib/data'

export const metadata: Metadata = {
  title: 'Live — Authorial',
  description:
    'Watch authors and readers go live: TikTok-style live readings, poetry hours, book clubs and writing sprints.',
}

export default function LivePage() {
  const featured = liveStreams[0]
  const rest = liveStreams.slice(1)

  return (
    <>
      <PageHeader
        eyebrow="Live"
        title="Authors, live and unscripted"
        description="Readings, poetry hours, book clubs and writing sprints — streamed vertically, TikTok style, with a live chat. Tap any room to watch on TikTok."
      />

      {/* Featured live room */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,420px)_1fr]">
          {/* Vertical player */}
          <div className="relative mx-auto aspect-[9/16] w-full max-w-[420px] overflow-hidden rounded-2xl bg-foreground ring-1 ring-border">
            <Image
              src={featured.thumbnail || '/placeholder.svg'}
              alt={`${featured.creator} live`}
              fill
              sizes="420px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/85 via-transparent to-foreground/30" />

            {/* Top bar */}
            <div className="absolute inset-x-0 top-0 flex items-center justify-between p-4">
              <div className="flex items-center gap-2">
                <span className="flex items-center gap-1.5 rounded-full bg-live px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-primary-foreground">
                  <span className="size-1.5 animate-pulse rounded-full bg-primary-foreground" />
                  Live
                </span>
                <span className="flex items-center gap-1 rounded-full bg-background/20 px-2.5 py-1 text-[11px] font-medium text-background backdrop-blur">
                  <Eye className="size-3.5" />
                  {(featured.viewers / 1000).toFixed(1)}K
                </span>
              </div>
            </div>

            {/* Right action rail */}
            <div className="absolute bottom-24 right-3 flex flex-col items-center gap-5 text-background">
              <button type="button" aria-label="Like" className="flex flex-col items-center gap-1">
                <span className="flex size-11 items-center justify-center rounded-full bg-background/20 backdrop-blur">
                  <Heart className="size-5 fill-background" />
                </span>
                <span className="text-xs font-medium">9.2K</span>
              </button>
              <button type="button" aria-label="Share" className="flex flex-col items-center gap-1">
                <span className="flex size-11 items-center justify-center rounded-full bg-background/20 backdrop-blur">
                  <Share2 className="size-5" />
                </span>
                <span className="text-xs font-medium">Share</span>
              </button>
            </div>

            {/* Bottom info */}
            <div className="absolute inset-x-0 bottom-0 p-4 text-background">
              <p className="text-sm font-semibold">{featured.handle}</p>
              <p className="mt-1 text-sm text-background/90 text-pretty">
                {featured.title}
              </p>
              <a
                href={featured.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-background px-4 py-2 text-xs font-semibold text-foreground"
              >
                Watch on TikTok
                <ExternalLink className="size-3.5" />
              </a>
            </div>
          </div>

          {/* Live chat */}
          <div className="h-[520px] lg:h-auto">
            <LiveChat />
          </div>
        </div>
      </section>

      {/* Other live rooms */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6">
        <h2 className="font-heading text-2xl font-semibold tracking-tight text-foreground">
          More rooms live now
        </h2>
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {rest.map((s) => (
            <LiveCard key={s.id} stream={s} />
          ))}
        </div>
      </section>
    </>
  )
}
