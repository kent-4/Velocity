import { useId, useState } from 'react'
import { ARCHETYPE_ORDER } from '../data/archetypes'
import { ArchetypeClass, ArchetypeIcon, Crosshairs, Sparkle } from './Dossier'

function SquadTile({ archetype, isYou, isStreak, isOpen, panelId, onToggle }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={isOpen}
      aria-controls={panelId}
      style={{ '--accent': archetype.accent }}
      className={`squad-tile file-box group relative flex h-full cursor-pointer flex-col p-3 pt-4 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--accent) sm:p-4 sm:pt-5 ${
        isYou ? 'file-box-accent is-you' : ''
      }`}
    >
      {isYou && (
        <span className="marker-label absolute -top-3 left-2 z-10">
          You
        </span>
      )}
      {isStreak && (
        <span className="absolute -top-2 right-2 z-10 border border-(--accent) bg-void px-1.5 font-mono text-[9px] font-bold uppercase leading-4 tracking-[0.2em] text-(--accent)">
          Streak
        </span>
      )}

      <span className="flex items-start justify-between gap-2">
        <span
          aria-hidden="true"
          className={`text-4xl font-black italic leading-none tracking-tighter sm:text-5xl ${isYou ? 'chrome-text' : 'text-white/20 transition-colors group-hover:text-white/40'}`}
        >
          {archetype.number}
        </span>
        <span
          className={`relative grid size-10 shrink-0 place-items-center overflow-hidden border sm:size-11 ${
            isYou || isOpen ? 'border-(--accent) bg-(--accent)/15' : 'border-white/15 bg-white/[0.03]'
          }`}
        >
          <span aria-hidden="true" className="absolute inset-0 cyber-grid opacity-60" />
          <ArchetypeIcon id={archetype.id} className="relative size-5 text-(--accent)" />
        </span>
      </span>

      <span className="mt-4 block text-base font-bold leading-tight text-white sm:text-lg">{archetype.name}</span>
      <span className="mt-1 block flex-1 text-xs italic leading-snug text-(--accent)/90">{archetype.motto}</span>
      <span className="mt-3 block border-t border-white/10 pt-2 font-mono text-[9px] uppercase leading-relaxed tracking-[0.14em] text-white/70">
        <span className="data-key">Class</span> <ArchetypeClass id={archetype.id} />
      </span>
    </button>
  )
}

function DetailPanel({ id, archetype, isYou }) {
  return (
    <div
      id={id}
      role="region"
      aria-label={`${archetype.name} file`}
      style={{ '--accent': archetype.accent }}
      className="file-box file-box-accent relative mt-4 animate-enter overflow-hidden"
    >
      <span aria-hidden="true" className="pointer-events-none absolute inset-0 data-lines" />
      <Crosshairs />
      <div className="relative flex items-start justify-between gap-3">
        <span className="file-tab file-tab-accent">
          File {archetype.number} // {archetype.name}
        </span>
        {isYou && <span className="mr-4 mt-1 font-mono text-[9px] uppercase tracking-[0.25em] text-marker">◆ Your file</span>}
      </div>
      <div className="relative grid gap-4 p-4 sm:grid-cols-[3fr_2fr] sm:gap-6 sm:p-6">
        <div>
          <p className="data-key text-[10px]">Core</p>
          <p className="mt-2 text-sm leading-relaxed text-white/85">{archetype.profile?.core}</p>
        </div>
        <div className="holo-border relative self-start p-4 [--holo-fill:#070818]">
          <p className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.25em] text-white/60">
            <Sparkle className="animate-twinkle" />
            Fortune.exe
          </p>
          <p className="mt-2 text-sm italic leading-relaxed text-white/90">{archetype.fortune}</p>
        </div>
      </div>
    </div>
  )
}

export default function ArchetypeLineup({ archetypes, primaryId, streakId }) {
  const [openId, setOpenId] = useState(null)
  const headingId = useId()
  const panelId = useId()
  const squad = ARCHETYPE_ORDER.map((id) => archetypes?.[id]).filter(Boolean)
  const open = squad.find((a) => a.id === openId)

  return (
    <section aria-labelledby={headingId} className="relative w-full">
      <div className="flex items-center gap-3">
        <span className="file-tab m-0">Lineup</span>
        <span aria-hidden="true" className="h-px flex-1 bg-gradient-to-r from-volt/70 to-transparent" />
        <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-white/40">04 files</span>
      </div>

      <ul className="mt-6 grid grid-cols-2 gap-x-3 gap-y-5 lg:grid-cols-4 lg:gap-4">
        {squad.map((archetype) => (
          <li key={archetype.id}>
            <SquadTile
              archetype={archetype}
              isYou={archetype.id === primaryId}
              isStreak={archetype.id === streakId}
              isOpen={archetype.id === openId}
              panelId={panelId}
              onToggle={() => setOpenId((current) => (current === archetype.id ? null : archetype.id))}
            />
          </li>
        ))}
      </ul>

      {open ? (
        <DetailPanel key={open.id} id={panelId} archetype={open} isYou={open.id === primaryId} />
      ) : (
        <p id={panelId} className="mt-4 text-center font-mono text-[10px] uppercase tracking-[0.25em] text-white/35">
          Tap a file to decrypt it
        </p>
      )}

      <h2 id={headingId} className="mt-8 flex flex-wrap items-baseline justify-center gap-x-3 gap-y-1 text-center">
        <Sparkle className="hidden text-lg sm:inline-block" />
        <span className="chrome-text text-3xl font-black italic tracking-tight sm:text-5xl">THE SQUAD</span>
        <span className="font-mono text-[11px] font-bold uppercase tracking-[0.3em] text-[#7d8fff] sm:text-xs">
          {'// All four archetypes'}
        </span>
        <Sparkle className="hidden text-lg sm:inline-block" />
      </h2>
    </section>
  )
}
