'use client'

import Image from 'next/image'
import { Pause, Play, Clock } from 'lucide-react'
import type { Podcast } from '@/lib/data'
import { usePlayer } from '@/components/player/player-provider'

export function PodcastCard({ podcast }: { podcast: Podcast }) {
  const { current, isPlaying, play, toggle } = usePlayer()
  const isCurrent = current?.id === podcast.id
  const playingThis = isCurrent && isPlaying

  const onClick = () => {
    if (isCurrent) {
      toggle()
      return
    }
    play({
      id: podcast.id,
      title: podcast.title,
      subtitle: `${podcast.show} · ${podcast.host}`,
      cover: podcast.cover,
      src: podcast.audio,
    })
  }

  return (
    <article className="group flex gap-4 rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary/40">
      <div className="relative size-24 shrink-0 overflow-hidden rounded-lg bg-muted sm:size-28">
        <Image
          src={podcast.cover || '/placeholder.svg'}
          alt={`${podcast.show} cover art`}
          fill
          sizes="112px"
          className="object-cover"
        />
        <button
          type="button"
          onClick={onClick}
          aria-label={playingThis ? `Pause ${podcast.title}` : `Play ${podcast.title}`}
          className="absolute inset-0 flex items-center justify-center bg-foreground/30 opacity-0 transition-opacity group-hover:opacity-100 focus-visible:opacity-100 data-[active=true]:opacity-100"
          data-active={isCurrent}
        >
          <span className="flex size-11 items-center justify-center rounded-full bg-primary text-primary-foreground">
            {playingThis ? (
              <Pause className="size-5" />
            ) : (
              <Play className="size-5 translate-x-px" />
            )}
          </span>
        </button>
      </div>
      <div className="flex min-w-0 flex-col">
        <p className="text-[11px] font-medium uppercase tracking-wide text-primary">
          {podcast.show} · Ep. {podcast.episode}
        </p>
        <h3 className="mt-1 font-heading text-lg font-semibold leading-snug text-foreground text-balance">
          {podcast.title}
        </h3>
        <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
          {podcast.description}
        </p>
        <div className="mt-auto flex items-center gap-1.5 pt-2 text-xs text-muted-foreground">
          <Clock className="size-3.5" />
          {podcast.duration} · {podcast.host}
        </div>
      </div>
    </article>
  )
}
