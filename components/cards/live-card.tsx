import Image from 'next/image'
import { Eye } from 'lucide-react'
import type { LiveStream } from '@/lib/data'

function formatViewers(n: number) {
  if (n >= 1000) return `${(n / 1000).toFixed(1)}K`
  return `${n}`
}

export function LiveCard({ stream }: { stream: LiveStream }) {
  return (
    <a
      href={stream.tiktokUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative block overflow-hidden rounded-xl bg-muted"
    >
      <div className="relative aspect-[9/16]">
        <Image
          src={stream.thumbnail || '/placeholder.svg'}
          alt={`${stream.creator} live: ${stream.title}`}
          fill
          sizes="(max-width: 640px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/10 to-transparent" />

        <div className="absolute left-3 top-3 flex items-center gap-2">
          <span className="flex items-center gap-1.5 rounded-full bg-live px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-primary-foreground">
            <span className="size-1.5 rounded-full bg-primary-foreground" />
            Live
          </span>
        </div>
        <span className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-foreground/60 px-2.5 py-1 text-[11px] font-medium text-background backdrop-blur">
          <Eye className="size-3.5" />
          {formatViewers(stream.viewers)}
        </span>

        <div className="absolute inset-x-0 bottom-0 p-4 text-background">
          <p className="text-[11px] font-medium uppercase tracking-wide text-background/80">
            {stream.category}
          </p>
          <h3 className="mt-1 line-clamp-2 font-heading text-base font-semibold leading-snug text-balance">
            {stream.title}
          </h3>
          <p className="mt-1.5 text-sm text-background/85">{stream.handle}</p>
        </div>
      </div>
    </a>
  )
}
