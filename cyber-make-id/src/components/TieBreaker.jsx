import { useEffect, useRef } from 'react'
import { ArrowRight, Swords } from 'lucide-react'

const KEY_MAP = { 1: 0, a: 0, 2: 1, b: 1 }

function firstSentence(text = '') {
  const match = text.match(/^.*?[.!?](?=\s|$)/)
  return match ? match[0] : text
}

function shortName(name = '') {
  return name.replace(/^The\s+/i, '')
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

  const displayName = name?.trim() || 'Agent'

  return (
    <section aria-labelledby="tiebreaker-heading" className="mx-auto w-full max-w-3xl animate-enter">
      <div className="flex items-center gap-2 text-fuchsia-400">
        <Swords aria-hidden="true" className="size-3.5 animate-flicker" />
        <p className="font-mono text-[10px] uppercase tracking-[0.25em]">
          {'// Signal conflict detected'}<span aria-hidden="true" className="animate-blink">_</span>
        </p>
      </div>
      <h2 id="tiebreaker-heading" className="mt-3 text-2xl font-semibold leading-tight text-white sm:text-3xl">
        {displayName}, your signal is split.
      </h2>
      <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/65 sm:text-base">
        Two archetypes are locked in a 2–2 standoff. Pick the one that feels more like future you — the other becomes
        your streak.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {options.map((option, index) => (
          <button
            key={option.id}
            type="button"
            onClick={() => onChoose(option.id)}
            aria-keyshortcuts={index === 0 ? '1 A' : '2 B'}
            style={{ '--accent': option.accent }}
            className="group relative flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-5 text-left transition-all duration-300 hover:-translate-y-0.5 hover:border-(--accent)/75 hover:shadow-[0_0_28px_-4px_var(--accent),inset_0_0_30px_-14px_var(--accent)] focus-visible:border-(--accent)/75 focus-visible:shadow-[0_0_28px_-4px_var(--accent),inset_0_0_30px_-14px_var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--accent) sm:p-6"
          >
            <span aria-hidden="true" className="pointer-events-none absolute inset-0 cyber-grid opacity-0 transition-opacity duration-300 group-hover:opacity-40 group-focus-visible:opacity-40" />
            <span className="relative flex items-center justify-between gap-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-(--accent)">
                {option.number} · {option.code}
              </span>
              <kbd className="rounded-md bg-white/5 px-1.5 py-0.5 font-mono text-[10px] text-white/50 ring-1 ring-white/10">
                {index + 1}
              </kbd>
            </span>
            <span className="relative mt-3 block text-xl font-semibold text-white transition-colors group-hover:text-(--accent) group-focus-visible:text-(--accent) sm:text-2xl">
              {option.name}
            </span>
            <span className="relative mt-1 block text-sm italic text-(--accent)">{option.motto}</span>
            <span className="relative mt-4 block flex-1 text-sm leading-relaxed text-white/70">
              {firstSentence(option.profile?.core)}
            </span>
            <span className="relative mt-6 inline-flex items-center gap-2 self-start rounded-full bg-(--accent)/10 px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-(--accent) ring-1 ring-(--accent)/40 transition-colors group-hover:bg-(--accent) group-hover:text-black group-focus-visible:bg-(--accent) group-focus-visible:text-black">
              Lock in {shortName(option.name)}
              <ArrowRight aria-hidden="true" className="size-3.5 transition-transform group-hover:translate-x-0.5" />
            </span>
          </button>
        ))}
      </div>

      <p className="mt-5 hidden font-mono text-[10px] uppercase tracking-[0.25em] text-white/40 sm:block">
        Press 1 / A or 2 / B to choose
      </p>
    </section>
  )
}
