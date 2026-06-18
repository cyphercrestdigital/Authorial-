'use client'

import { Pause, Play } from 'lucide-react'
import type { RadioStation } from '@/lib/data'
import { usePlayer } from '@/components/player/player-provider'
import { cn } from '@/lib/utils'

export function RadioPlayButton({
  station,
  large = false,
}: {
  station: RadioStation
  large?: boolean
}) {
  const { current, isPlaying, play, toggle } = usePlayer()
  const isCurrent = current?.id === station.id
  const playingThis = isCurrent && isPlaying

  const onClick = () => {
    if (isCurrent) {
      toggle()
      return
    }
    play({
      id: station.id,
      title: station.name,
      subtitle: station.nowPlaying,
      src: station.audio,
      live: true,
    })
  }

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={playingThis ? `Pause ${station.name}` : `Play ${station.name}`}
      className={cn(
        'flex shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform hover:scale-105',
        large ? 'size-14' : 'size-11',
      )}
    >
      {playingThis ? (
        <Pause className={large ? 'size-6' : 'size-5'} />
      ) : (
        <Play className={cn('translate-x-px', large ? 'size-6' : 'size-5')} />
      )}
    </button>
  )
}
