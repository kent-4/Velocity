import { useId } from 'react'
import { KeyRound, Orbit, Plus, Radio, Wrench } from 'lucide-react'

const ORDER = ['signal', 'glitch', 'cipher', 'fixer']

const ICONS = { signal: Radio, glitch: Orbit, cipher: KeyRound, fixer: Wrench }

const CLASSES = {
  signal: 'Loud / Maximalist',
  glitch: 'Overall Hobbyist',
  cipher: 'Silent Robot / Focused Nerd',
  fixer: 'DIY Scrappy',
}

const SECTIONS = [
  { key: 'atWork', label: 'At work' },
  { key: 'outOfWork', label: 'Out of work' },
  { key: 'shadow', label: 'Shadow side' },
  { key: 'need', label: 'What you need', highlight: true },
]

export function ArchetypeIcon({ id, className = '' }) {
  const Icon = ICONS[id] ?? Radio
  return <Icon aria-hidden="true" className={className} />
}

export function ArchetypeClass({ id }) {
  return CLASSES[id] ?? 'Unclassified'
}

export function Crosshairs({ inset = '0.375rem' }) {
  const positions = [
    { top: inset, left: inset },
    { top: inset, right: inset },
    { bottom: inset, left: inset },
    { bottom: inset, right: inset },
  ]
  return positions.map((style, i) => <span key={i} aria-hidden="true" className="xhair" style={style} />)
}

/* The glitch pseudo-elements duplicate the text, so the visual copy is hidden from assistive tech. */
export function GlitchText({ text, className = '', still = false }) {
  return (
    <>
      <span aria-hidden="true" data-text={text} className={`glitch ${still ? 'glitch-still' : ''} ${className}`}>
        <span className="chrome-text">{text}</span>
      </span>
      <span className="sr-only">{text}</span>
    </>
  )
}

export function Sparkle({ className = '' }) {
  return (
    <span aria-hidden="true" className={`sparkle ${className}`}>
      ✦
    </span>
  )
}

function DataRow({ label, children }) {
  return (
    <div className="contents">
      <dt className="data-key pt-px text-[10px]">{label}</dt>
      <dd className="min-w-0 break-words font-mono text-[11px] uppercase tracking-[0.08em] text-white/90">{children}</dd>
    </div>
  )
}

function MatchBar({ archetype, n, total, isPrimary }) {
  const shortName = archetype.name.replace(/^The\s+/i, '')
  return (
    <li style={{ '--accent': archetype.accent }} className={isPrimary ? 'is-primary' : ''}>
      <div className="flex items-baseline justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.16em]">
        <span className={isPrimary ? 'font-bold text-(--accent)' : 'text-white/60'}>
          [{shortName}/{archetype.code}]:
          {isPrimary && <Sparkle className="ml-1.5 animate-twinkle" />}
        </span>
        <span className={isPrimary ? 'text-white' : 'text-white/45'}>
          {n}/{total}
        </span>
      </div>
      <div
        role="meter"
        aria-label={`${archetype.name} match`}
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={n}
        aria-valuetext={`${n} of ${total} answers`}
        className="skill-track mt-1.5"
        style={{ '--segments': total }}
      >
        <div
          className={`skill-fill animate-fill ${isPrimary ? '' : 'opacity-60'}`}
          style={{ width: `${(n / total) * 100}%` }}
        />
      </div>
    </li>
  )
}

function ProfileDetails({ index, label, highlight, children }) {
  return (
    <details className={`file-box file-details group ${highlight ? 'file-box-accent' : ''}`}>
      <summary className="flex items-center justify-between gap-3 pr-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--accent)">
        <span className={`file-tab ${highlight ? 'file-tab-accent' : ''}`}>
          <span className="opacity-60">{String(index).padStart(2, '0')}</span>
          {label}
        </span>
        <Plus aria-hidden="true" className="toggle-icon size-3.5 shrink-0 text-white/60 group-hover:text-(--accent)" />
      </summary>
      <p className="px-4 pb-4 pt-3 text-sm leading-relaxed text-white/75">{children}</p>
    </details>
  )
}

export default function Dossier({ primary, streak, counts, blendLabel, archetypes }) {
  const headingId = useId()
  const total = ORDER.reduce((sum, id) => sum + (counts?.[id] ?? 0), 0) || 5
  const { profile = {} } = primary
  const title = primary.name.toUpperCase()

  return (
    <section
      aria-labelledby={headingId}
      style={{ '--accent': primary.accent }}
      className="file-box relative w-full overflow-hidden px-4 pb-5 pt-0 animate-enter sm:px-5"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 data-lines opacity-60" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-24 h-10 pixel-noise opacity-50 mix-blend-screen"
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-px holo animate-holo opacity-70" />
      <Crosshairs />

      <div className="relative">
        <header>
          <div className="-mx-4 flex items-start justify-between gap-3 sm:-mx-5">
            <span className="file-tab">
              <span className="size-1.5 bg-marker" aria-hidden="true" />
              Archetype file // {primary.number}
            </span>
            <span className="mr-7 mt-1 flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.25em] text-white/40">
              <span className="hidden min-[380px]:inline">Make // Velocity</span>
              <Sparkle className="animate-twinkle text-sm" />
            </span>
          </div>

          <h2 id={headingId} className="mt-5 text-[2.5rem] font-black italic leading-[0.95] tracking-tight sm:text-5xl">
            <GlitchText text={title} />
          </h2>
          <p className="mt-3 border-l-2 border-(--accent) pl-3 text-sm font-medium italic leading-snug text-(--accent) neon-text">
            “{primary.motto}”
          </p>
        </header>

        <div className="mt-5 flex gap-3">
          <div className="flex shrink-0 flex-col items-center gap-1.5">
            <div className="file-box file-box-accent relative grid size-20 place-items-center overflow-hidden">
              <span aria-hidden="true" className="absolute inset-0 cyber-grid opacity-70" />
              <span aria-hidden="true" className="absolute inset-0 holo animate-holo opacity-15 mix-blend-screen" />
              <ArchetypeIcon id={primary.id} className="relative size-9 text-(--accent) drop-shadow-[0_0_10px_var(--accent)]" />
            </div>
            <span className="font-mono text-[9px] font-bold uppercase tracking-[0.25em] text-white/50">
              ID {primary.number}
            </span>
          </div>

          <dl className="grid min-w-0 flex-1 grid-cols-[auto_minmax(0,1fr)] content-start gap-x-2 gap-y-1.5 border-l border-volt/50 pl-3">
            <DataRow label="Code">{primary.code}</DataRow>
            <DataRow label="Class">
              <ArchetypeClass id={primary.id} />
            </DataRow>
            <DataRow label="Blend">{blendLabel}</DataRow>
            {streak && (
              <DataRow label="Streak">
                <span style={{ color: streak.accent }}>{streak.name}</span>
              </DataRow>
            )}
            <DataRow label="Status">
              <span className="inline-flex items-center gap-1.5 text-marker">
                <span aria-hidden="true" className="size-1.5 animate-blink bg-marker" />
                Active
              </span>
            </DataRow>
          </dl>
        </div>

        <div aria-hidden="true" className="connector" />

        <div className="file-box">
          <div className="flex items-start justify-between">
            <span className="file-tab">Signal match</span>
            <span className="mr-3 mt-1 font-mono text-[9px] uppercase tracking-[0.25em] text-white/40">n/{total}</span>
          </div>
          <ul className="space-y-3 px-4 pb-4 pt-3">
            {ORDER.map((id) => {
              const archetype = archetypes?.[id]
              if (!archetype) return null
              return (
                <MatchBar
                  key={id}
                  archetype={archetype}
                  n={counts?.[id] ?? 0}
                  total={total}
                  isPrimary={id === primary.id}
                />
              )
            })}
          </ul>
        </div>

        <div aria-hidden="true" className="connector" />

        <div className="file-box file-box-accent">
          <div className="flex justify-end">
            <span className="file-tab file-tab-end file-tab-accent">About you // Core</span>
          </div>
          <p className="px-4 pb-4 pt-3 text-sm leading-relaxed text-white/85">{profile.core}</p>
        </div>

        <div className="mt-3 space-y-2.5">
          {SECTIONS.filter(({ key }) => profile[key]).map(({ key, label, highlight }, i) => (
            <ProfileDetails key={key} index={i + 1} label={label} highlight={highlight}>
              {profile[key]}
            </ProfileDetails>
          ))}
        </div>

        <p className="mt-5 flex items-center justify-between gap-3 font-mono text-[9px] uppercase tracking-[0.3em] text-white/35">
          <span>{primary.subroutine?.split(' // ')[0] ?? 'SYS.FILE'}</span>
          <span aria-hidden="true" className="h-px flex-1 bg-volt/40" />
          <span>EOF</span>
        </p>
      </div>
    </section>
  )
}
