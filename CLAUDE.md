@AGENTS.md

# ollierogers.co.uk

Ollie Rogers's personal site. It positions him as offering **fractional, CTO-level advice on AI adoption** to UK organisations (mainly London and the South East, 50–500 people) whose teams are each using AI in their own way.

## Stack

- Next.js 16 (App Router, Cache Components on), React 19, TypeScript
- Tailwind CSS v4 and shadcn/ui (`base-nova` style, built on Base UI, not Radix)
- next-themes for light, dark and system themes; Vercel Analytics (cookie-free)
- pnpm; hosted on Vercel

## Commands

```sh
pnpm dev     # local dev server (draft notes are visible here)
pnpm build   # production build: run before committing
pnpm lint
```

## Where things live

- `src/content/site.ts`: **all homepage copy**. Edit words here, not in components.
- `src/components/sections/*`: one component per homepage section.
- `src/components/ui/*`: shadcn components. Add new ones with `pnpm dlx shadcn@latest add <name>` (or the shadcn MCP server). Don't hand-edit them unless you have to.
- `src/app/globals.css`: colour tokens (`:root` and `.dark`), the glow animation and note typography.
- `content/notes/*.md`: notes (blog posts). Frontmatter: `title`, `summary`, `date`, `published`.
  - `published: false` keeps a note out of production (404) and hides the Notes link. Drafts show in `pnpm dev`.
  - Keep at least one `.md` file in the folder: Cache Components needs `generateStaticParams` to return a slug.

## Design rules

- Palette: soft lavender background, near-white cards, deep aubergine "ink", with magenta → pink → violet glow. Use the tokens (`bg-card`, `bg-ink`, `text-muted-foreground`, `bg-glow-magenta` and so on); never hard-code colours.
- The glow (`<Glow />`) is for hero moments only: the hero and contact cards. Don't scatter it.
- Shapes are very rounded (`rounded-3xl` / `rounded-[2rem]`), with pill buttons and chips. Headings are tight (`tracking-tighter`).
- Every change must work in light and dark, at phone width (390px), and with reduced motion.

## Voice guide (read before writing any copy)

Ollie is people-focused, big-picture and driven by inspiration, with a streak of getting things done. The site should sound like him: warm, calm, plain-spoken, confident without bravado.

- **British English**: organisation, prioritise, programme, licence (noun), favour, centre, "upfront", "whilst" only sparingly. Dates as "22 December 2026". £, not $.
- **First person**, short sentences, one idea per paragraph.
- **People before technology.** AI adoption fails because of people and process more often than models.
- **Honest and defensible.** Only claim what Ollie can explain in detail. He leads AI adoption at Octopus Electroverse and built its internal agents. He is *not* a data scientist, has no clients yet, and customer-facing AI there isn't live. Never invent clients, case studies, testimonials, figures or availability.
- **Public facts only.** Don't publish internal Octopus figures (revenue, ARR, headcount), system names, or the details of internal agents. Describe them generically.
- **No American corporate jargon or hype.** Avoid: leverage, unlock, supercharge, empower, 10x, game-changer, cutting-edge, best-in-class, synergy, solutions (as a noun for services), "reach out", "circle back", "deep dive", "move the needle", "the adult in the room".
- **No prices** on the site for now. Contact is via LinkedIn, with email as the fallback.
- Ollie doesn't work with competitors in energy or EV charging; keep that line.
