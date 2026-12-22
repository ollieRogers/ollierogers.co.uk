import Image from "next/image"
import Link from "next/link"

import { LinkedInIcon } from "@/components/icons"
import { ThemeToggle } from "@/components/theme-toggle"
import { buttonVariants } from "@/components/ui/button"
import { links } from "@/content/site"
import { hasPublishedNotes } from "@/lib/notes"
import { cn } from "@/lib/utils"

const baseNav = [
  { href: "/#help", label: "How I help" },
  { href: "/#background", label: "Background" },
  { href: "/#faq", label: "Questions" },
]

export async function SiteHeader() {
  // The Notes link only appears once at least one note is published.
  const nav = (await hasPublishedNotes()) ? [...baseNav, { href: "/notes", label: "Notes" }] : baseNav

  return (
    <header className="sticky top-0 z-40 px-4 pt-4">
      <div className="mx-auto flex max-w-5xl items-center gap-3 rounded-full border bg-card/80 py-2 pr-2 pl-2 shadow-sm backdrop-blur-md">
        <Link href="/" className="flex items-center gap-3 rounded-full pr-2 outline-none focus-visible:ring-3 focus-visible:ring-ring/50">
          <span className="relative block size-9 overflow-hidden rounded-full ring-2 ring-glow-magenta/30">
            <Image src="/ollie-rogers.jpg" alt="" width={72} height={72} className="size-full object-cover" priority />
          </span>
          <span className="font-semibold tracking-tight">Ollie Rogers</span>
        </Link>

        <nav aria-label="Main" className="ml-auto hidden items-center gap-1 md:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-1 md:ml-2">
          <ThemeToggle />
          <a
            href={links.linkedin}
            className={cn(buttonVariants({ size: "lg" }), "h-10 rounded-full px-4")}
          >
            <LinkedInIcon className="size-4" />
            <span>Get in touch</span>
          </a>
        </div>
      </div>
    </header>
  )
}
