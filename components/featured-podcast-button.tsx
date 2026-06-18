'use client'

import { Pause, Play } from 'lucide-react'
import type { Podcast } from '@/lib/data'
import { usePlayer } from '@/components/player/player-provider'

export function FeaturedPodcastButton({ podcast }: { podcast: Podcast }) {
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
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
    >
      {playingThis ? (
        <>
          <Pause className="size-4" />
          Pause episode
        </>
      ) : (
        <>
          <Play className="size-4 translate-x-px" />
          Play episode
        </>
      )}
    </button>
  )
}
