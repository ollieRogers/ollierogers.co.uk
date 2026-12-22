import { MailIcon } from "lucide-react"

import { GitHubIcon, LinkedInIcon } from "@/components/icons"
import { links, site } from "@/content/site"

const socials = [
  { href: links.linkedin, label: "LinkedIn", Icon: LinkedInIcon },
  { href: links.github, label: "GitHub", Icon: GitHubIcon },
  { href: links.email, label: "Email", Icon: MailIcon },
]

export function SiteFooter() {
  return (
    <footer className="mx-auto flex w-full max-w-5xl flex-col items-center justify-between gap-4 px-4 py-10 text-sm text-muted-foreground sm:flex-row">
      <p>
        {site.name} · {site.location}
      </p>
      <ul className="flex items-center gap-1">
        {socials.map(({ href, label, Icon }) => (
          <li key={label}>
            <a
              href={href}
              aria-label={label}
              className="flex size-10 items-center justify-center rounded-full transition-colors hover:bg-muted hover:text-foreground"
            >
              <Icon className="size-4" />
            </a>
          </li>
        ))}
      </ul>
    </footer>
  )
}
