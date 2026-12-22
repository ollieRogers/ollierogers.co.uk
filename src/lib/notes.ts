import { readdir, readFile } from "node:fs/promises"
import path from "node:path"

import matter from "gray-matter"
import { marked } from "marked"

/**
 * Notes are Markdown files in /content/notes with frontmatter:
 *   title, summary, date (YYYY-MM-DD), published (true | false)
 *
 * Unpublished notes are visible in `pnpm dev` (for previewing) but 404 in production
 * and don't appear in the list or the header.
 */

const NOTES_DIR = path.join(process.cwd(), "content", "notes")

export type Note = {
  slug: string
  title: string
  summary: string
  date: string
  published: boolean
}

const showDrafts = process.env.NODE_ENV === "development"

async function readAll(): Promise<(Note & { body: string })[]> {
  "use cache"
  const files = (await readdir(NOTES_DIR)).filter((f) => f.endsWith(".md"))
  const notes = await Promise.all(
    files.map(async (file) => {
      const raw = await readFile(path.join(NOTES_DIR, file), "utf8")
      const { data, content } = matter(raw)
      return {
        slug: file.replace(/\.md$/, ""),
        title: String(data.title ?? "Untitled"),
        summary: String(data.summary ?? ""),
        date: String(data.date ?? ""),
        published: data.published === true,
        body: content,
      }
    }),
  )
  return notes.sort((a, b) => b.date.localeCompare(a.date))
}

/** Every slug, drafts included. Used for generateStaticParams, which needs at least one. */
export async function getAllSlugs() {
  return (await readAll()).map((n) => n.slug)
}

export async function getVisibleNotes(): Promise<Note[]> {
  return (await readAll())
    .filter((n) => n.published || showDrafts)
    .map(({ slug, title, summary, date, published }) => ({ slug, title, summary, date, published }))
}

export async function hasPublishedNotes() {
  return (await readAll()).some((n) => n.published)
}

export async function getNote(slug: string) {
  const note = (await readAll()).find((n) => n.slug === slug)
  if (!note || (!note.published && !showDrafts)) return null
  return { ...note, html: await marked.parse(note.body) }
}

export function formatDate(date: string) {
  if (!date) return ""
  return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric" }).format(
    new Date(`${date}T00:00:00Z`),
  )
}
