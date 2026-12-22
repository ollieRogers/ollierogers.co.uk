import { cn } from "@/lib/utils"

/**
 * Soft magenta → pink → violet light, for the dark "ink" cards.
 * Decorative only; it drifts slowly unless the visitor prefers reduced motion.
 */
export function Glow({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      <div className="glow-blob absolute -bottom-1/3 left-1/2 h-[90%] w-[85%] -translate-x-1/2 rounded-full bg-glow-violet opacity-70 blur-3xl" />
      <div
        className="glow-blob absolute -bottom-1/4 left-1/2 h-[70%] w-[60%] -translate-x-1/2 rounded-full bg-glow-magenta opacity-80 blur-3xl"
        style={{ animationDelay: "-6s" }}
      />
      <div
        className="glow-blob absolute bottom-0 left-[55%] h-[35%] w-[35%] -translate-x-1/2 rounded-full bg-glow-pink opacity-90 blur-2xl"
        style={{ animationDelay: "-12s" }}
      />
    </div>
  )
}
