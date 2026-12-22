import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { faq } from "@/content/site"
import { SectionHeading } from "./section-heading"

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="mx-auto w-full max-w-5xl px-4">
      <SectionHeading id="faq-title" title={faq.title} />
      <Accordion className="mt-8 gap-3">
        {faq.items.map((item) => (
          <AccordionItem key={item.q} value={item.q} className="rounded-3xl border bg-card px-6 text-card-foreground not-last:border-b">
            <AccordionTrigger className="py-5 text-base font-semibold hover:no-underline">{item.q}</AccordionTrigger>
            <AccordionContent className="pb-5 text-base text-muted-foreground">{item.a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  )
}
