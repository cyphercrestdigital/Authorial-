'use client'

import Image from 'next/image'
import { Pause, Play, X, Radio } from 'lucide-react'
import { usePlayer } from './player-provider'

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds) || seconds <= 0) return '0:00'
  const m = Math.floor(seconds / 60)
  const s = Math.floor(seconds % 60)
  return `${m}:${s.toString().padStart(2, '0')}`
}

export function PlayerBar() {
  const { current, isPlaying, progress, duration, toggle, seek, close } = usePlayer()

  if (!current) return null

  const pct = duration > 0 ? (progress / duration) * 100 : 0

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/80">
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3 sm:px-6">
        <div className="flex min-w-0 flex-1 items-center gap-3">
          <div className="relative size-12 shrink-0 overflow-hidden rounded-md bg-muted">
            {current.cover ? (
              <Image
                src={current.cover || '/placeholder.svg'}
                alt=""
                fill
                className="object-cover"
                sizes="48px"
              />
            ) : (
              <div className="flex size-full items-center justify-center text-primary">
                <Radio className="size-5" />
              </div>
            )}
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-foreground">
              {current.title}
            </p>
            <p className="truncate text-xs text-muted-foreground">
              {current.subtitle}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={toggle}
          aria-label={isPlaying ? 'Pause' : 'Play'}
          className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform hover:scale-105"
        >
          {isPlaying ? (
            <Pause className="size-5" />
          ) : (
            <Play className="size-5 translate-x-px" />
          )}
        </button>

        <div className="hidden flex-[2] items-center gap-3 sm:flex">
          {current.live ? (
            <span className="flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-live">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-live opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-live" />
              </span>
              Live
            </span>
          ) : (
            <span className="w-10 text-right text-xs tabular-nums text-muted-foreground">
              {formatTime(progress)}
            </span>
          )}
          <input
            type="range"
            min={0}
            max={duration || 0}
            value={progress}
            onChange={(e) => seek(Number(e.target.value))}
            disabled={current.live}
            aria-label="Seek"
            className="h-1 flex-1 cursor-pointer appearance-none rounded-full bg-border accent-primary disabled:opacity-50"
            style={{
              background: `linear-gradient(to right, var(--primary) ${current.live ? 100 : pct}%, var(--border) ${current.live ? 100 : pct}%)`,
            }}
          />
          {!current.live && (
            <span className="w-10 text-xs tabular-nums text-muted-foreground">
              {formatTime(duration)}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={close}
          aria-label="Close player"
          className="flex size-9 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <X className="size-4" />
        </button>
      </div>
    </div>
  )
}
