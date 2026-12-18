import { Cookie } from 'lucide-react'
import { STATS, WRAPPER_MESSAGE } from '../../data/archetypes'
import { Barcode, Portrait, StatBar } from './parts'
import { shortName } from './utils'

function splitName(name) {
  const parts = name.trim().split(/\s+/)
  if (parts.length < 2) return [name, '']
  return [parts[0], parts.slice(1).join(' ')]
}

function MetaField({ label, value }) {
  return (
    <div className="min-w-0">
      <div className="text-[8.5px] font-semibold uppercase tracking-[0.2em] text-slate-400">{label}</div>
      <div className="mt-0.5 truncate font-mono text-[11px] font-bold text-slate-900">{value}</div>
    </div>
  )
}

export default function OfficeBadge({ name, archetype, streak, serial, fortune, stats, issuedAt, photo, barsReady, toggle }) {
  const [first, rest] = splitName(name)

  return (
    <div className="relative w-full max-w-[380px]">
      {/* Branded back card peeking out, like the minimalist lanyard references. */}
      <div
        aria-hidden="true"
        className="absolute inset-y-6 -right-3 left-10 flex rotate-[7deg] items-center justify-end overflow-hidden rounded-2xl bg-gradient-to-br from-[#4f46e5] via-[#6d28d9] to-[#a855f7] shadow-xl shadow-indigo-900/20 sm:-right-8"
      >
        <span className="mr-1 whitespace-nowrap text-6xl font-black tracking-tight text-white/90 [writing-mode:vertical-rl]">
          make/10
        </span>
      </div>

      <article
        aria-label={`Cyber Make ID for ${name}`}
        className="relative overflow-hidden rounded-2xl bg-white font-sans text-slate-900 shadow-[0_24px_60px_-20px_rgb(49_46_129/0.35)] ring-1 ring-slate-200/80"
      >
        <header className="flex items-center justify-between gap-2 px-5 pt-5">
          <div className="flex items-center gap-1.5 text-sm font-black tracking-tight">
            <span className="grid size-5 place-items-center rounded-md bg-(--accent) text-[10px] text-white">M</span>
            make<span className="font-medium text-slate-400">/10</span>
          </div>
          {toggle}
        </header>

        <section className="flex items-start gap-4 px-5 pt-6">
          <Portrait photo={photo} name={name} className="size-16 shrink-0 rounded-xl ring-1 ring-slate-200" />
          <div className="min-w-0 flex-1 pt-0.5">
            <div className="text-[9px] font-semibold uppercase tracking-[0.2em] text-slate-400">Velocity Town Hall</div>
            <div className="mt-0.5 text-[11px] font-semibold text-slate-500">
              {archetype.code} · Agent
            </div>
          </div>
        </section>

        <section className="px-5 pt-4">
          <h2
            className={`break-words leading-[1.02] tracking-tight text-(--accent) hyphens-auto ${name.length > 16 ? 'text-[1.6rem]' : 'text-[2rem]'}`}
          >
            <span className="block font-bold">{first}</span>
            {rest && <span className="block font-light">{rest}</span>}
          </h2>
          <div aria-hidden="true" className="mt-3 h-[3px] w-8 rounded-full bg-gradient-to-r from-(--accent) to-amber-400" />
          <div className="mt-3 text-sm font-semibold text-slate-800">{archetype.name}</div>
          <p className="mt-0.5 text-[12px] leading-snug text-slate-500">{archetype.motto}</p>
          {streak && (
            <div className="mt-1.5 inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-500">
              <span className="size-1.5 rounded-full" style={{ background: streak.officeAccent }} />
              + streak of <span style={{ color: streak.officeAccent }}>{shortName(streak)}</span>
            </div>
          )}
        </section>

        <section className="mx-5 mt-4 grid grid-cols-[1.4fr_1fr_1fr] gap-3 border-y border-slate-100 py-3">
          <MetaField label="Agent No." value={serial} />
          <MetaField label="Class" value={archetype.number} />
          <MetaField label="Issued" value={issuedAt} />
        </section>

        <section className="space-y-2.5 px-5 pt-4">
          {STATS.map((stat, index) => (
            <StatBar key={stat.key} label={stat.label} value={stats[stat.key]} od={false} index={index} ready={barsReady} />
          ))}
        </section>

        <section className="mx-5 mt-5">
          <div className="flex items-center justify-between text-[9px] font-bold uppercase tracking-[0.22em] text-(--accent)">
            <span>2027 Prophecy</span>
            <span className="text-slate-400">
              {archetype.number} · {shortName(archetype)}
            </span>
          </div>
          <p className="mt-1.5 text-[13px] font-medium italic leading-relaxed text-slate-700">&ldquo;{fortune}&rdquo;</p>
        </section>

        <div className="mx-5 mt-3 flex items-center gap-1.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-slate-400">
          <Cookie className="size-3 shrink-0" strokeWidth={2.5} />
          <span>{WRAPPER_MESSAGE}</span>
        </div>

        <footer className="mt-5 flex items-end justify-between gap-4 px-5 pb-4">
          <div className="text-[9px] font-medium text-slate-400">make.com · Valid thru 2037</div>
          <Barcode seed={`${serial}:${name}`} bars={22} className="h-5 text-slate-700" />
        </footer>
        <div aria-hidden="true" className="h-1.5 w-full bg-gradient-to-r from-[#4f46e5] via-(--accent) to-amber-400" />
      </article>
    </div>
  )
}
