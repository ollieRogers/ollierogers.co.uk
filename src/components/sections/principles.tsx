import { MessageCircleIcon, ShieldCheckIcon, SproutIcon, UsersIcon } from "lucide-react"

import { principles } from "@/content/site"
import { SectionHeading } from "./section-heading"

const icons = [UsersIcon, SproutIcon, ShieldCheckIcon, MessageCircleIcon]

export function Principles() {
  return (
    <section aria-labelledby="principles-title" className="mx-auto w-full max-w-5xl px-4">
      <SectionHeading id="principles-title" title={principles.title} />
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {principles.items.map((item, i) => {
          const Icon = icons[i]
          return (
            <article key={item.title} className="rounded-[2rem] border bg-card p-6 text-card-foreground sm:p-8">
              <span className="flex size-11 items-center justify-center rounded-full bg-accent text-accent-foreground">
                <Icon className="size-5" />
              </span>
              <h3 className="mt-5 text-xl font-semibold tracking-tight">{item.title}</h3>
              <p className="mt-2 text-muted-foreground">{item.body}</p>
            </article>
          )
        })}
      </div>
    </section>
  )
}
