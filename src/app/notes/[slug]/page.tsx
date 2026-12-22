import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeftIcon } from "lucide-react"

import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { formatDate, getAllSlugs, getNote } from "@/lib/notes"

export async function generateStaticParams() {
  return (await getAllSlugs()).map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: PageProps<"/notes/[slug]">): Promise<Metadata> {
  const note = await getNote((await params).slug)
  if (!note) return {}
  return { title: `${note.title} · Ollie Rogers`, description: note.summary }
}

export default async function NotePage({ params }: PageProps<"/notes/[slug]">) {
  const note = await getNote((await params).slug)
  if (!note) notFound()

  return (
    <>
      <SiteHeader />
      <main className="mx-auto w-full max-w-2xl px-4 py-16">
        <Link href="/notes" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeftIcon className="size-4" />
          All notes
        </Link>
        <p className="mt-8 text-sm text-muted-foreground">
          {formatDate(note.date)}
          {note.published ? null : " · Draft, not visible in production"}
        </p>
        <h1 className="mt-2 text-4xl font-semibold tracking-tighter text-balance sm:text-5xl">{note.title}</h1>
        <article
          className="prose-note mt-10"
          // Content is our own Markdown from the repo, not user input.
          dangerouslySetInnerHTML={{ __html: note.html }}
        />
      </main>
      <SiteFooter />
    </>
  )
}
