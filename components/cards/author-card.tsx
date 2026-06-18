import Image from 'next/image'
import { MapPin } from 'lucide-react'
import type { Author } from '@/lib/data'

export function AuthorCard({ author }: { author: Author }) {
  return (
    <article className="group overflow-hidden rounded-xl border border-border bg-card">
      <div className="relative aspect-[4/5] overflow-hidden bg-muted">
        <Image
          src={author.photo || '/placeholder.svg'}
          alt={`Portrait of ${author.name}`}
          fill
          sizes="(max-width: 640px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="p-4">
        <p className="text-[11px] font-medium uppercase tracking-wide text-primary">
          {author.genre}
        </p>
        <h3 className="mt-1 font-heading text-lg font-semibold text-foreground">
          {author.name}
        </h3>
        <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
          <MapPin className="size-3.5" />
          {author.country}
        </p>
        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
          {author.bio}
        </p>
        <p className="mt-3 text-xs font-medium text-foreground">
          {author.works} published works
        </p>
      </div>
    </article>
  )
}
