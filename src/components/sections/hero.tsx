import Image from "next/image"
import { ArrowDownIcon } from "lucide-react"

import { Glow } from "@/components/glow"
import { LinkedInIcon } from "@/components/icons"
import { buttonVariants } from "@/components/ui/button"
import { hero, links, site } from "@/content/site"
import { cn } from "@/lib/utils"

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="px-4 pt-6">
      <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[2.5rem] bg-ink px-6 pt-14 pb-40 text-ink-foreground sm:px-12 sm:pt-20 sm:pb-48">
        <Glow />
        <div className="rise-in relative mx-auto max-w-3xl text-center">
          <p className="mx-auto inline-flex rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium tracking-wide text-ink-foreground/80 backdrop-blur">
            {hero.eyebrow}
          </p>
          <h1
            id="hero-title"
            className="mt-6 text-4xl leading-[1.02] font-semibold tracking-tighter text-balance sm:text-6xl md:text-7xl"
          >
            {hero.headline}
          </h1>
          <p className="mt-6 text-lg text-balance text-ink-foreground/85 sm:text-xl">{hero.subheading}</p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={links.linkedin}
              className={cn(
                buttonVariants({ size: "lg" }),
                "h-12 rounded-full bg-white px-6 text-base text-ink hover:bg-white/90",
              )}
            >
              <LinkedInIcon className="size-4" />
              Get in touch on LinkedIn
            </a>
            <a
              href="#help"
              className={cn(
                buttonVariants({ variant: "ghost", size: "lg" }),
                "h-12 rounded-full px-5 text-base text-ink-foreground hover:bg-white/10 hover:text-ink-foreground",
              )}
            >
              How I help
              <ArrowDownIcon className="size-4" />
            </a>
          </div>
        </div>
      </div>

      {/* "Hi, I'm Ollie" card overlapping the bottom of the hero, like the greeting in an app. */}
      <div className="relative mx-auto -mt-24 max-w-3xl px-2 sm:-mt-28">
        <div className="rise-in flex flex-col gap-5 rounded-[2rem] border bg-card p-6 shadow-xl shadow-ink/10 sm:flex-row sm:items-center sm:p-8" style={{ animationDelay: "0.15s" }}>
          <span className="relative block size-20 shrink-0 overflow-hidden rounded-full ring-4 ring-glow-magenta/25">
            <Image src="/ollie-rogers.jpg" alt="Ollie Rogers" width={160} height={160} className="size-full object-cover" priority />
          </span>
          <div>
            <p className="text-xl font-semibold tracking-tight">Hi, I’m Ollie.</p>
            <p className="mt-2 text-muted-foreground">{hero.body}</p>
            <p className="mt-3 text-sm text-muted-foreground">
              {site.role} {site.location}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
