'use client'

import { useMemo, useState } from 'react'
import { BookCard } from '@/components/cards/book-card'
import { books } from '@/lib/data'
import { cn } from '@/lib/utils'

export function BooksGrid() {
  const genres = useMemo(
    () => ['All', ...Array.from(new Set(books.map((b) => b.genre)))],
    [],
  )
  const [active, setActive] = useState('All')

  const filtered = useMemo(
    () => (active === 'All' ? books : books.filter((b) => b.genre === active)),
    [active],
  )

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {genres.map((g) => (
          <button
            key={g}
            type="button"
            onClick={() => setActive(g)}
            className={cn(
              'rounded-full border px-4 py-2 text-sm font-medium transition-colors',
              active === g
                ? 'border-primary bg-primary text-primary-foreground'
                : 'border-border bg-card text-foreground hover:border-primary',
            )}
          >
            {g}
          </button>
        ))}
      </div>

      <div className="mt-8 grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-3 lg:grid-cols-4">
        {filtered.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>
    </div>
  )
}
