import { Fragment, useEffect, useId, useRef } from 'react'
import { ArrowRight, Swords } from 'lucide-react'
import { ArchetypeClass, ArchetypeIcon, Crosshairs, GlitchText, Sparkle } from './Dossier'

const KEY_MAP = { 1: 0, a: 0, 2: 1, b: 1 }

function firstSentence(text = '') {
  const match = text.match(/^.*?[.!?](?=\s|$)/)
  return match ? match[0] : text
}

function shortName(name = '') {
  return name.replace(/^The\s+/i, '')
}

function OptionCard({ option, index, onChoose }) {
  const descId = useId()
  const keys = index === 0 ? ['1', 'A'] : ['2', 'B']

  return (
    <button
      type="button"
      onClick={() => onChoose(option.id)}
      aria-keyshortcuts={keys.join(' ')}
      aria-label={`Lock in ${option.name}`}
      aria-describedby={descId}
      style={{ '--accent': option.accent }}
      className="conflict-card file-box file-box-accent group relative flex h-full cursor-pointer flex-col overflow-hidden text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--accent)"
    >
      <span aria-hidden="true" className="pointer-events-none absolute inset-0 cyber-grid opacity-25 transition-opacity duration-300 group-hover:opacity-50 group-focus-visible:opacity-50" />
      <span aria-hidden="true" className="pointer-events-none absolute inset-0 data-lines" />
      <Crosshairs />

      <span className="relative flex items-start justify-between gap-3">
        <span className="file-tab file-tab-accent">
          Option {String(index + 1).padStart(2, '0')} // {option.code}
        </span>
        <span className="mr-7 mt-1.5 flex gap-1" aria-hidden="true">
          {keys.map((k) => (
            <kbd key={k} className="border border-white/20 bg-void/60 px-1.5 font-mono text-[10px] leading-4 text-white/60">
              {k}
            </kbd>
          ))}
        </span>
      </span>

      <span className="relative flex flex-1 flex-col px-5 pb-5 pt-5 sm:px-6">
        <span className="flex items-center gap-4">
          <span className="file-box file-box-accent relative grid size-14 shrink-0 place-items-center">
            <ArchetypeIcon id={option.id} className="size-7 text-(--accent) drop-shadow-[0_0_8px_var(--accent)]" />
          </span>
          <span className="min-w-0">
            <span className="block font-mono text-[10px] uppercase tracking-[0.25em] text-white/45">
              File {option.number}
            </span>
            <span className="conflict-title mt-1 block text-[1.75rem] font-black italic leading-none tracking-tight sm:text-3xl">
              <GlitchText text={shortName(option.name).toUpperCase()} />
            </span>
          </span>
        </span>

        <span id={descId} className="mt-4 flex flex-1 flex-col">
          <span className="block border-l-2 border-(--accent) pl-3 text-sm font-medium italic leading-snug text-(--accent)">
            “{option.motto}”
          </span>
          <span className="mt-3 block font-mono text-[10px] uppercase tracking-[0.14em] text-white/80">
            <span className="data-key">Class</span> <ArchetypeClass id={option.id} />
          </span>
          <span className="mt-3 block flex-1 text-sm leading-relaxed text-white/70">
            {firstSentence(option.profile?.core)}
          </span>
        </span>

        <span className="conflict-cta mt-6 flex items-center justify-between gap-3 border border-(--accent)/60 bg-(--accent)/10 px-4 py-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-(--accent)">
          Lock in {shortName(option.name)}
          <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" />
        </span>
      </span>
    </button>
  )
}

export default function TieBreaker({ name, options, onChoose }) {
  const onChooseRef = useRef(onChoose)
  const optionsRef = useRef(options)

  useEffect(() => {
    onChooseRef.current = onChoose
    optionsRef.current = options
  })

  useEffect(() => {
    function handleKey(event) {
      if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey || event.repeat) return
      const target = event.target
      if (target instanceof HTMLElement && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName))) return
      const index = KEY_MAP[event.key.toLowerCase()]
      const option = index === undefined ? null : optionsRef.current?.[index]
      if (!option) return
      event.preventDefault()
      onChooseRef.current?.(option.id)
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [])

  const headingId = useId()
  const displayName = name?.trim() || 'Agent'

  return (
    <section aria-labelledby={headingId} className="mx-auto w-full max-w-4xl animate-enter">
      <div className="flex flex-wrap items-center gap-3">
        <span className="file-tab m-0 bg-holo-pink text-void">
          <Swords aria-hidden="true" className="size-3 animate-flicker" />
          Signal conflict
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/50">
          {'// 2–2 deadlock detected'}
          <span aria-hidden="true" className="animate-blink">_</span>
        </span>
      </div>

      <h2 id={headingId} className="mt-4 text-[2.5rem] font-black italic leading-[0.95] tracking-tight sm:text-6xl">
        <GlitchText text="SIGNAL CONFLICT" />
      </h2>
      <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/65 sm:text-base">
        <strong className="font-semibold text-white">{displayName}</strong>, your signal is split. Two archetypes are
        locked in a 2–2 standoff. Pick the one that feels more like future you — the other becomes your streak.
      </p>

      <div className="mt-8 grid items-stretch gap-3 sm:grid-cols-[1fr_auto_1fr] sm:gap-4">
        {options.map((option, index) => (
          <Fragment key={option.id}>
            {index === 1 && (
              <div aria-hidden="true" className="flex items-center gap-3 sm:flex-col">
                <span className="h-px flex-1 bg-volt/60 sm:h-auto sm:w-px" />
                <span className="flex items-center gap-1 font-mono text-xs font-black italic tracking-[0.2em] text-white">
                  <Sparkle className="animate-twinkle" />
                  <span className="holo-text animate-holo">VS</span>
                </span>
                <span className="h-px flex-1 bg-volt/60 sm:h-auto sm:w-px" />
              </div>
            )}
            <OptionCard option={option} index={index} onChoose={onChoose} />
          </Fragment>
        ))}
      </div>

      <p className="mt-5 hidden font-mono text-[10px] uppercase tracking-[0.25em] text-white/40 sm:block">
        Press 1 / A or 2 / B to choose
      </p>
    </section>
  )
}
