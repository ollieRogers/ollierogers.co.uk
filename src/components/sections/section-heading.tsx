import type { ReactNode } from "react"

export function SectionHeading({ id, title, intro }: { id: string; title: string; intro?: ReactNode }) {
  return (
    <div className="max-w-2xl">
      <h2 id={id} className="text-3xl font-semibold tracking-tighter text-balance sm:text-4xl">
        {title}
      </h2>
      {intro ? <p className="mt-3 text-lg text-muted-foreground">{intro}</p> : null}
    </div>
  )
}
