import { background } from "@/content/site"
import { SectionHeading } from "./section-heading"

export function Background() {
  return (
    <section id="background" aria-labelledby="background-title" className="mx-auto w-full max-w-5xl px-4">
      <SectionHeading id="background-title" title={background.title} intro={background.intro} />

      <ol className="mt-8 overflow-hidden rounded-[2rem] border bg-card text-card-foreground">
        {background.roles.map((role) => (
          <li key={`${role.org}-${role.title}`} className="grid gap-2 border-b p-6 last:border-b-0 sm:grid-cols-[9rem_1fr] sm:gap-6 sm:p-8">
            <p className="text-sm font-medium text-muted-foreground tabular-nums">{role.period}</p>
            <div>
              <h3 className="text-lg font-semibold tracking-tight">
                {role.title}
                <span className="font-normal text-muted-foreground"> · {role.org}</span>
              </h3>
              <p className="mt-2 text-muted-foreground">{role.body}</p>
            </div>
          </li>
        ))}
      </ol>

      <p className="mt-4 rounded-3xl bg-accent px-5 py-4 text-accent-foreground">{background.independence}</p>
    </section>
  )
}
