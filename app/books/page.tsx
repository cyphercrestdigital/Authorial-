import type { Metadata } from 'next'
import { PageHeader } from '@/components/page-header'
import { BooksGrid } from '@/components/books-grid'

export const metadata: Metadata = {
  title: 'Books — Authorial',
  description:
    'Browse the Authorial library: literary fiction, history, poetry and more in hardcover, ebook and audiobook.',
}

export default function BooksPage() {
  return (
    <>
      <PageHeader
        eyebrow="The Library"
        title="Every story, beautifully published"
        description="Hardcovers, ebooks and audiobooks from authors on every continent. Curated by our editors, loved by readers worldwide."
      />
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <BooksGrid />
      </section>
    </>
  )
}
