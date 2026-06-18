import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, MapPin } from 'lucide-react'
import { PageHeader } from '@/components/page-header'
import { AuthorCard } from '@/components/cards/author-card'
import { authors } from '@/lib/data'

export const metadata: Metadata = {
  title: 'Authors — Authorial',
  description:
    'Meet the writers behind Authorial — our featured author spotlight and voices from around the world.',
}

export default function AuthorsPage() {
  const featured = authors.find((a) => a.featured) ?? authors[0]
  const rest = authors.filter((a) => a.id !== featured.id)

  return (
    <>
      <PageHeader
        eyebrow="Voices"
        title="The authors behind the stories"
        description="From debut poets to longlisted novelists — meet the writers shaping Authorial, and dive into our monthly author spotlight."
      />

      {/* Featured spotlight */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid items-center gap-10 rounded-2xl border border-border bg-card p-6 sm:p-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-xl ring-1 ring-border">
            <Image
              src={featured.photo || '/placeholder.svg'}
              alt={`Portrait of ${featured.name}`}
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
            />
          </div>
          <div>
            <span className="inline-block rounded-full bg-accent px-3 py-1 text-xs font-semibold uppercase tracking-wide text-accent-foreground">
              Author Spotlight
            </span>
            <h2 className="mt-4 font-heading text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              {featured.name}
            </h2>
            <p className="mt-2 flex items-center gap-1.5 text-sm text-muted-foreground">
              <MapPin className="size-4" />
              {featured.country} · {featured.genre}
            </p>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground text-pretty">
              {featured.bio}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <Link
                href="/books"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Browse their books
                <ArrowRight className="size-4" />
              </Link>
              <span className="text-sm text-muted-foreground">
                {featured.works} published works
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6">
        <h2 className="font-heading text-2xl font-semibold tracking-tight text-foreground">
          All authors
        </h2>
        <div className="mt-8 grid grid-cols-2 gap-5 lg:grid-cols-4">
          {rest.map((a) => (
            <AuthorCard key={a.id} author={a} />
          ))}
        </div>
      </section>
    </>
  )
}
