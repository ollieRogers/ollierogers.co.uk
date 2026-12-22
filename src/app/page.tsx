import { Background } from "@/components/sections/background"
import { Contact } from "@/components/sections/contact"
import { Faq } from "@/components/sections/faq"
import { Hero } from "@/components/sections/hero"
import { HowIHelp } from "@/components/sections/how-i-help"
import { Principles } from "@/components/sections/principles"
import { Problem } from "@/components/sections/problem"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="flex flex-col gap-24 pb-8 sm:gap-32">
        <Hero />
        <Problem />
        <HowIHelp />
        <Principles />
        <Background />
        <Faq />
        <Contact />
      </main>
      <SiteFooter />
    </>
  )
}
