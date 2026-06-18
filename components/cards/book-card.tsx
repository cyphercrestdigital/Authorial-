import Image from 'next/image'
import { Star } from 'lucide-react'
import type { Book } from '@/lib/data'

export function BookCard({ book }: { book: Book }) {
  return (
    <article className="group flex flex-col">
      <div className="relative aspect-[2/3] overflow-hidden rounded-lg bg-muted shadow-sm ring-1 ring-border transition-shadow group-hover:shadow-lg">
        <Image
          src={book.cover || '/placeholder.svg'}
          alt={`Cover of ${book.title}`}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {book.bestseller && (
          <span className="absolute left-2 top-2 rounded-full bg-accent px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-accent-foreground">
            Bestseller
          </span>
        )}
      </div>
      <div className="mt-3 flex flex-1 flex-col">
        <p className="text-[11px] font-medium uppercase tracking-wide text-primary">
          {book.genre}
        </p>
        <h3 className="mt-1 font-heading text-base font-semibold leading-snug text-foreground text-balance">
          {book.title}
        </h3>
        <p className="text-sm text-muted-foreground">{book.author}</p>
        <div className="mt-2 flex items-center gap-1 text-xs text-muted-foreground">
          <Star className="size-3.5 fill-accent text-accent" />
          <span className="font-medium text-foreground">{book.rating}</span>
        </div>
        <div className="mt-auto flex items-center justify-between pt-3">
          <span className="font-medium text-foreground">${book.price}</span>
          <button
            type="button"
            className="rounded-full border border-border px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground"
          >
            Add to cart
          </button>
        </div>
      </div>
    </article>
  )
}
