import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"

import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { formatDate, getVisibleNotes } from "@/lib/notes"

export const metadata: Metadata = {
  title: "Notes · Ollie Rogers",
  description: "Notes on AI adoption, governance and leading teams through change.",
}

export default async function NotesPage() {
  const notes = await getVisibleNotes()
  if (notes.length === 0) notFound()

  return (
    <>
      <SiteHeader />
      <main className="mx-auto w-full max-w-3xl px-4 py-16">
        <h1 className="text-4xl font-semibold tracking-tighter sm:text-5xl">Notes</h1>
        <p className="mt-3 text-lg text-muted-foreground">
          Things I’ve learned about AI adoption, governance and leading teams through change.
        </p>
        <ul className="mt-10 space-y-3">
          {notes.map((note) => (
            <li key={note.slug}>
              <Link
                href={`/notes/${note.slug}`}
                className="block rounded-3xl border bg-card p-6 text-card-foreground transition-colors hover:bg-accent"
              >
                <p className="text-sm text-muted-foreground">
                  {formatDate(note.date)}
                  {note.published ? null : " · Draft"}
                </p>
                <h2 className="mt-1 text-xl font-semibold tracking-tight">{note.title}</h2>
                <p className="mt-2 text-muted-foreground">{note.summary}</p>
              </Link>
            </li>
          ))}
        </ul>
      </main>
      <SiteFooter />
    </>
  )
}
