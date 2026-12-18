import { Cookie, Fingerprint, Sparkles } from 'lucide-react'
import { STATS, WRAPPER_MESSAGE } from '../../data/archetypes'
import { Barcode, MarkerStrike, Portrait, QrGlyph, Sparkle4, StatBar } from './parts'
import { shortName } from './utils'

function DataRow({ label, value, accent = false }) {
  return (
    <div className="flex min-w-0 gap-2">
      <dt className="w-[4.5rem] shrink-0 text-white/40">{label}:</dt>
      <dd className={`min-w-0 truncate ${accent ? 'text-(--accent)' : 'text-white/90'}`}>{value}</dd>
    </div>
  )
}

export default function OverdriveBadge({ name, archetype, streak, serial, fortune, stats, issuedAt, photo, exporting, barsReady, toggle }) {
  const title = shortName(archetype).toUpperCase()

  return (
    // Clear PVC holder: translucent shell with punched slots, like the badge-holder reference.
    <div className="relative w-full max-w-[400px] rounded-[30px] border border-white/15 bg-gradient-to-b from-white/[0.08] to-white/[0.02] p-2 shadow-[0_30px_80px_-30px_rgb(0_0_0/0.9),inset_0_1px_0_rgb(255_255_255/0.2)]">
      <div aria-hidden="true" className="mx-auto mb-2 mt-1 flex w-40 justify-between">
        <span className="h-2.5 w-12 rounded-full bg-black/70 ring-1 ring-white/15" />
        <span className="h-2.5 w-12 rounded-full bg-black/70 ring-1 ring-white/15" />
      </div>

      <article
        aria-label={`Cyber Make ID for ${name}`}
        className="neon-border scanlines relative overflow-hidden rounded-[22px] bg-ink font-mono text-white"
      >
        <div aria-hidden="true" className="data-lines absolute inset-0 opacity-70" />
        <div
          aria-hidden="true"
          className="absolute -right-16 -top-20 size-56 rounded-full opacity-30 blur-3xl"
          style={{ background: 'var(--accent)' }}
        />

        <header className="relative flex items-center justify-between gap-2 px-4 pt-4">
          <div className="flex min-w-0 items-center gap-1.5 text-[9px] font-bold uppercase tracking-[0.2em] text-white/60">
            <span className="text-(--accent)">MAKE/10</span>
            <Sparkle4 className="size-2.5 text-white/70" />
            <Sparkle4 className="size-2.5 text-white/40" />
            <span className="hidden truncate min-[400px]:inline">Velocity Town Hall</span>
          </div>
          {toggle}
        </header>

        {/* Magazine-cover masthead */}
        <div className="relative px-4 pt-2">
          <div className="flex items-end justify-between gap-2">
            <h3
              data-text={title}
              className={`glitch chrome-text min-w-0 truncate font-sans text-[3.4rem] font-black uppercase leading-[0.85] tracking-[-0.04em] sm:text-[4rem] ${exporting ? 'glitch-still' : ''}`}
            >
              {title}
            </h3>
            <div className="mb-1 shrink-0 text-right text-[9px] font-bold uppercase leading-tight tracking-[0.2em] text-white/50">
              <div className="text-2xl font-black leading-none tracking-tight text-(--accent) neon-text">{archetype.number}</div>
              {archetype.code}
            </div>
          </div>
          <div className="mt-2 flex items-center justify-between border-y border-white/10 py-1 text-[8.5px] font-bold uppercase tracking-[0.25em] text-white/45">
            <span>Agent file // 2017→2027</span>
            <span className="text-(--accent)">Staff access</span>
          </div>
        </div>

        {/* Photo window with vertical "confidential" strip */}
        <section className="relative mt-3 flex gap-2 px-4">
          <div className="flex w-6 shrink-0 flex-col items-center justify-between gap-2 py-1 text-white/45">
            <span className="whitespace-nowrap text-[8px] font-bold uppercase tracking-[0.3em] [writing-mode:vertical-rl] rotate-180">
              Confidential · {serial}
            </span>
            <Barcode seed={serial} vertical bars={18} className="w-4 text-white/50" />
          </div>

          <div className="relative aspect-[5/4] min-w-0 flex-1">
            {/* Fill the wrapper: on narrow cards the vertical strip can stretch it past 5:4 */}
            <div className="absolute inset-0">
              <Portrait
                photo={photo}
                name={name}
                od
                className="size-full rounded-md ring-1 ring-(--accent)/60"
              />
            </div>
            {/* Viewfinder crosshair corners */}
            {['left-1.5 top-1.5 border-l border-t', 'right-1.5 top-1.5 border-r border-t', 'bottom-1.5 left-1.5 border-b border-l', 'bottom-1.5 right-1.5 border-b border-r'].map((pos) => (
              <span key={pos} aria-hidden="true" className={`pointer-events-none absolute size-3 border-(--accent) ${pos}`} />
            ))}
            <div className="absolute bottom-2 left-2 rounded-sm bg-(--accent) px-1.5 py-0.5 text-[8px] font-black uppercase tracking-[0.2em] text-black">
              LVL-10
            </div>
            <div className="absolute right-2 top-2 flex items-center gap-1 rounded-sm bg-black/60 px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-[0.2em] text-white/80 backdrop-blur-sm">
              <span className="size-1.5 rounded-full bg-[#ff2bd6] shadow-[0_0_6px_#ff2bd6]" />
              Rec
            </div>
          </div>
        </section>

        {/* Name + identity */}
        <section className="relative px-4 pt-4">
          <div className="relative inline-block text-[9px] font-bold uppercase tracking-[0.25em] text-white/40">
            Case file: classified
            <MarkerStrike className="absolute -inset-x-1 top-1/2 h-3 -translate-y-1/2 text-marker/80" />
          </div>
          <h2
            className={`mt-1 break-words font-sans font-black uppercase leading-[0.95] tracking-tight hyphens-auto ${
              name.length > 16 ? 'text-2xl' : 'text-[1.9rem]'
            }`}
          >
            {name}
          </h2>
          <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] font-bold">
            <span className="text-(--accent) neon-text">{archetype.name}</span>
            {streak && (
              <span className="inline-flex items-center gap-1 text-[9px] uppercase tracking-[0.15em] text-white/55">
                <span className="size-1.5 rounded-full" style={{ background: streak.accent, boxShadow: `0 0 6px ${streak.accent}` }} />
                + streak of <span style={{ color: streak.accent }}>{shortName(streak)}</span>
              </span>
            )}
          </div>
          <p className="mt-1 text-[10.5px] leading-snug text-white/55">{archetype.subroutine}</p>

          <dl className="mt-3 grid grid-cols-1 gap-x-4 gap-y-1 border-t border-white/10 pt-3 text-[10px] font-semibold uppercase tracking-[0.08em] min-[400px]:grid-cols-2">
            <DataRow label="Agent No" value={serial} accent />
            <DataRow label="Code" value={archetype.code} />
            <DataRow label="Unit" value="Velocity" />
            <DataRow label="Issued" value={issuedAt} />
          </dl>
        </section>

        <section className="relative mt-4 space-y-2 px-4">
          {STATS.map((stat, index) => (
            <StatBar key={stat.key} label={stat.label} value={stats[stat.key]} od index={index} ready={barsReady} />
          ))}
        </section>

        <section className="relative mx-4 mt-4 border border-(--accent)/40 bg-(--accent)/[0.06]">
          <div className="flex items-center justify-between gap-2 bg-(--accent) px-2.5 py-1 text-[9px] font-black uppercase tracking-[0.22em] text-black">
            <span className="flex items-center gap-1.5">
              <Sparkles className="size-3" strokeWidth={2.5} />
              2027 Prophecy
            </span>
            <span>
              {archetype.number} · {shortName(archetype)}
            </span>
          </div>
          <p className="px-3 py-2.5 text-[12px] leading-relaxed text-white/90">
            <span className="text-(--accent)">&gt; </span>
            {fortune}
            <span className={`ml-0.5 inline-block h-3 w-1.5 translate-y-0.5 bg-(--accent) ${exporting ? '' : 'animate-blink'}`} />
          </p>
        </section>

        <div className="relative mx-4 mt-2.5 flex items-center justify-center gap-2 text-center text-[8.5px] font-semibold uppercase leading-snug tracking-[0.16em] text-white/50">
          <Cookie className="size-3 shrink-0 text-(--accent)" strokeWidth={2.5} />
          <span>{WRAPPER_MESSAGE}</span>
        </div>

        <footer className="relative mt-4 flex items-end justify-between gap-3 border-t border-white/10 px-4 pb-5 pt-3">
          <div className="relative shrink-0">
            <QrGlyph seed={`${serial}:${name}`} className="size-12 rounded-sm bg-white p-1 text-black" />
            <MarkerStrike variant="x" className="absolute -inset-1.5 text-marker/90" />
          </div>
          <div className="min-w-0 flex-1">
            <Barcode seed={`${serial}:${name}`} className="h-6 text-white/70" />
            <div className="mt-1 truncate text-[8px] tracking-[0.3em] text-white/40">{serial.replaceAll('-', ' ')}</div>
          </div>
          <div className="flex shrink-0 items-center gap-1.5 text-right text-white/45">
            <div className="text-[7.5px] font-semibold uppercase leading-tight tracking-[0.16em]">
              Property
              <br />
              of Make
              <br />
              Thru 2037
            </div>
            <Fingerprint className="size-6 text-(--accent)" strokeWidth={1.5} />
          </div>
        </footer>
      </article>
    </div>
  )
}
