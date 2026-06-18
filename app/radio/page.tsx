import type { Metadata } from 'next'
import Image from 'next/image'
import { Users } from 'lucide-react'
import { PageHeader } from '@/components/page-header'
import { RadioPlayButton } from '@/components/radio-play-button'
import { stations } from '@/lib/data'

export const metadata: Metadata = {
  title: 'Live Radio — Authorial',
  description:
    'Tune in to Authorial live radio stations: literary talk, audiobooks and world poetry, streaming 24/7.',
}

const schedule = [
  { time: '06:00', show: 'Morning Pages — slow fiction to start the day' },
  { time: '09:00', show: 'The Authorial Hour — live author interviews' },
  { time: '12:00', show: 'World Verse — poetry from every continent' },
  { time: '15:00', show: 'In Translation — global voices, read aloud' },
  { time: '18:00', show: 'The Paper, On Air — today’s headlines discussed' },
  { time: '21:00', show: 'Night Pages — bedtime stories & ambient reading' },
]

export default function RadioPage() {
  return (
    <>
      <PageHeader
        eyebrow="Live Radio"
        title="The sound of reading, around the clock"
        description="Three live stations streaming readings, interviews and poetry from studios worldwide. Press play on any station and it keeps going while you browse."
      />

      {/* Stations */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-3">
          {stations.map((s) => (
            <article
              key={s.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card"
            >
              <div className="relative aspect-[16/10]">
                <Image
                  src="/images/radio-studio.png"
                  alt={`${s.name} studio`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover"
                />
                <span className="absolute left-3 top-3 flex items-center gap-2 rounded-full bg-live px-3 py-1 text-xs font-bold uppercase tracking-wide text-primary-foreground">
                  <span className="size-1.5 animate-pulse rounded-full bg-primary-foreground" />
                  On air
                </span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <p className="text-[11px] font-medium uppercase tracking-wide text-primary">
                  {s.genre}
                </p>
                <h2 className="mt-1 font-heading text-xl font-semibold text-foreground">
                  {s.name}
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">{s.tagline}</p>
                <div className="mt-4 rounded-lg bg-muted px-3 py-2">
                  <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
                    Now playing
                  </p>
                  <p className="text-sm font-medium text-foreground">{s.nowPlaying}</p>
                </div>
                <div className="mt-auto flex items-center justify-between pt-5">
                  <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
                    <Users className="size-4" />
                    {s.listeners.toLocaleString()} listening
                  </span>
                  <RadioPlayButton station={s} large />
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Schedule */}
      <section className="border-t border-border bg-card">
        <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
          <h2 className="font-heading text-2xl font-semibold tracking-tight text-foreground">
            Today&apos;s schedule
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            All times shown in your local timezone · Authorial Live
          </p>
          <ul className="mt-6 divide-y divide-border">
            {schedule.map((slot) => (
              <li key={slot.time} className="flex items-center gap-5 py-4">
                <span className="w-16 shrink-0 font-mono text-sm font-medium text-primary">
                  {slot.time}
                </span>
                <span className="text-foreground">{slot.show}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
