import { CheckIcon } from "lucide-react"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { help } from "@/content/site"
import { SectionHeading } from "./section-heading"

export function HowIHelp() {
  return (
    <section id="help" aria-labelledby="help-title" className="mx-auto w-full max-w-5xl px-4">
      <SectionHeading id="help-title" title={help.title} intro={help.intro} />

      <Tabs defaultValue={help.tabs[0].value} className="mt-8 gap-4">
        {/* Pill chips, like the filter row in the reference app. */}
        <TabsList variant="line" className="h-auto flex-wrap justify-start gap-2 p-0">
          {help.tabs.map((tab) => (
            <TabsTrigger
              key={tab.value}
              value={tab.value}
              className="h-10 flex-none rounded-full border bg-card px-5 text-sm border-border! bg-card! text-muted-foreground after:hidden data-active:border-transparent! data-active:bg-primary! data-active:text-primary-foreground!"
            >
              {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>

        {help.tabs.map((tab) => (
          <TabsContent key={tab.value} value={tab.value}>
            <div className="grid gap-6 rounded-[2rem] border bg-card p-6 text-card-foreground sm:p-10 md:grid-cols-2">
              <div>
                <h3 className="text-2xl font-semibold tracking-tight">{tab.heading}</h3>
                <p className="mt-3 text-base text-muted-foreground">{tab.body}</p>
              </div>
              <ul className="space-y-3 text-base">
                {tab.points.map((point) => (
                  <li key={point} className="flex gap-3">
                    <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground">
                      <CheckIcon className="size-3.5" />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </TabsContent>
        ))}
      </Tabs>

      <p className="mt-4 text-sm text-muted-foreground">{help.footnote}</p>
    </section>
  )
}
