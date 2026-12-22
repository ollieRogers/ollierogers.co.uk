import { MailIcon } from "lucide-react"

import { Glow } from "@/components/glow"
import { LinkedInIcon } from "@/components/icons"
import { buttonVariants } from "@/components/ui/button"
import { contact, links } from "@/content/site"
import { cn } from "@/lib/utils"

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="px-4">
      <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[2.5rem] bg-ink px-6 py-16 text-ink-foreground sm:px-12 sm:py-20">
        <Glow className="opacity-80" />
        <div className="relative max-w-xl">
          <h2 id="contact-title" className="text-4xl font-semibold tracking-tighter sm:text-5xl">
            {contact.title}
          </h2>
          <p className="mt-4 text-lg text-ink-foreground/85">{contact.body}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={links.linkedin}
              className={cn(buttonVariants({ size: "lg" }), "h-12 rounded-full bg-white px-6 text-base text-ink hover:bg-white/90")}
            >
              <LinkedInIcon className="size-4" />
              Message me on LinkedIn
            </a>
            <a
              href={links.email}
              className={cn(
                buttonVariants({ variant: "ghost", size: "lg" }),
                "h-12 rounded-full px-5 text-base text-ink-foreground hover:bg-white/10 hover:text-ink-foreground",
              )}
            >
              <MailIcon className="size-4" />
              {links.emailAddress}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
