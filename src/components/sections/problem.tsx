import { problem } from "@/content/site"
import { SectionHeading } from "./section-heading"

export function Problem() {
  return (
    <section aria-labelledby="problem-title" className="mx-auto w-full max-w-5xl px-4">
      <SectionHeading id="problem-title" title={problem.title} intro={problem.intro} />
      <ul className="mt-8 grid gap-3 sm:grid-cols-2">
        {problem.points.map((point) => (
          <li key={point} className="rounded-3xl border bg-card px-5 py-4 text-card-foreground">
            {point}
          </li>
        ))}
        <li className="rounded-3xl bg-primary px-5 py-4 font-medium text-primary-foreground sm:col-span-2 lg:col-span-1">
          {problem.close}
        </li>
      </ul>
    </section>
  )
}
