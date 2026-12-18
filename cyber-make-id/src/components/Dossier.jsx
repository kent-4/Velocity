import { useId } from 'react'
import { ChevronDown, FileText, Target } from 'lucide-react'

const ORDER = ['signal', 'glitch', 'cipher', 'fixer']

const SECTIONS = [
  { key: 'atWork', label: 'At work' },
  { key: 'outOfWork', label: 'Out of work' },
  { key: 'shadow', label: 'Shadow side' },
]

function MicroLabel({ children, className = '' }) {
  return (
    <p className={`font-mono text-[10px] uppercase tracking-[0.25em] text-white/50 ${className}`}>{children}</p>
  )
}

function Collapsible({ label, children, highlight = false }) {
  return (
    <details
      className={`group rounded-xl ring-1 transition-colors ${
        highlight ? 'bg-(--accent)/[0.07] ring-(--accent)/40' : 'bg-white/[0.03] ring-white/10 open:bg-white/[0.05]'
      }`}
    >
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 rounded-xl px-4 py-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--accent) [&::-webkit-details-marker]:hidden">
        <span
          className={`flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] ${
            highlight ? 'text-(--accent)' : 'text-white/75'
          }`}
        >
          {highlight && <Target aria-hidden="true" className="size-3.5" />}
          {label}
        </span>
        <ChevronDown
          aria-hidden="true"
          className="size-4 shrink-0 text-white/50 transition-transform duration-300 group-open:rotate-180"
        />
      </summary>
      <p className="px-4 pb-4 text-sm leading-relaxed text-white/75">{children}</p>
    </details>
  )
}

export default function Dossier({ primary, streak, counts, blendLabel, archetypes }) {
  const headingId = useId()
  const total = ORDER.reduce((sum, id) => sum + (counts?.[id] ?? 0), 0) || 5
  const { profile = {} } = primary

  return (
    <section
      aria-labelledby={headingId}
      style={{ '--accent': primary.accent }}
      className="relative w-full overflow-hidden rounded-2xl bg-white/[0.04] p-5 ring-1 ring-white/10 backdrop-blur-sm animate-enter sm:p-6"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-px bg-(--accent)/60" />

      <header>
        <div className="flex items-center gap-2">
          <FileText aria-hidden="true" className="size-3.5 text-(--accent)" />
          <MicroLabel>
            {`Dossier // ${primary.number} · ${primary.name}`}
          </MicroLabel>
          {null && (
            <MicroLabel>{primary.number} · {primary.name}
          </MicroLabel>
        </div>
        <h2 id={headingId} className="mt-3 text-xl font-semibold italic leading-snug text-(--accent) neon-text sm:text-2xl">
          {primary.motto}
        </h2>
        <p className="mt-3 inline-flex max-w-full items-center gap-2 rounded-full bg-(--accent)/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-white/85 ring-1 ring-(--accent)/40">
          <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-(--accent) neon-glow" />
          <span className="truncate">{blendLabel}</span>
          {streak && (
            <span
              aria-hidden="true"
              title={`Streak: ${streak.name}`}
              className="size-1.5 shrink-0 rounded-full"
              style={{ backgroundColor: streak.accent, boxShadow: `0 0 8px ${streak.accent}` }}
            />
          )}
        </p>
      </header>

      <div className="mt-6">
        <MicroLabel>Signal match</MicroLabel>
        <ul className="mt-3 space-y-2.5">
          {ORDER.map((id) => {
            const archetype = archetypes?.[id]
            if (!archetype) return null
            const n = counts?.[id] ?? 0
            const isPrimary = id === primary.id
            return (
              <li key={id} style={{ '--accent': archetype.accent }}>
                <div className="flex items-baseline justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.15em]">
                  <span className={isPrimary ? 'font-semibold text-(--accent)' : 'text-white/60'}>
                    {archetype.name}
                  </span>
                  <span className={isPrimary ? 'text-white' : 'text-white/50'}>
                    {n}/{total}
                  </span>
                </div>
                <div
                  role="meter"
                  aria-label={`${archetype.name} match`}
                  aria-valuemin={0}
                  aria-valuemax={total}
                  aria-valuenow={n}
                  className={`mt-1 overflow-hidden rounded-full bg-white/[0.06] ${isPrimary ? 'h-1.5' : 'h-1'}`}
                >
                  <div
                    className={`h-full origin-left rounded-full bg-(--accent) animate-fill ${isPrimary ? 'neon-glow' : 'opacity-70'}`}
                    style={{ width: `${(n / total) * 100}%` }}
                  />
                </div>
              </li>
            )
          })}
        </ul>
      </div>

      <div className="mt-6">
        <h3 className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/50">Core personality</h3>
        <p className="mt-2 text-sm leading-relaxed text-white/85">{profile.core}</p>
      </div>

      <div className="mt-5 space-y-2">
        {SECTIONS.map(({ key, label }) =>
          profile[key] ? (
            <Collapsible key={key} label={label}>
              {profile[key]}
            </Collapsible>
          ) : null,
        )}
        {profile.need && (
          <Collapsible label="What you need" highlight>
            {profile.need}
          </Collapsible>
        )}
      </div>
    </section>
  )
}
