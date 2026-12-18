import { useEffect, useMemo, useRef, useState } from 'react'
import { toPng } from 'html-to-image'
import {
  Activity,
  Briefcase,
  Cookie,
  Download,
  Fingerprint,
  Loader2,
  Radio,
  Orbit,
  KeyRound,
  ShieldCheck,
  Sparkles,
  Wrench,
  Zap,
} from 'lucide-react'
import { STATS, WRAPPER_MESSAGE, hashString } from '../data/archetypes'

const ARCHETYPE_ICONS = {
  signal: Radio,
  glitch: Orbit,
  cipher: KeyRound,
  fixer: Wrench,
}

const MODES = [
  { id: 'office', label: 'Office', Icon: Briefcase },
  { id: 'overdrive', label: 'Overdrive', Icon: Zap },
]

function getInitials(name) {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return '??'
  const first = parts[0][0] ?? ''
  const last = parts.length > 1 ? parts[parts.length - 1][0] : (parts[0][1] ?? '')
  return `${first}${last}`.toUpperCase()
}

function slugify(value) {
  return value
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[^\w\s-]/g, '')
    .trim()
    .replace(/[\s_]+/g, '-')
    .slice(0, 32) || 'agent'
}

function nextFrame() {
  return new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))
}

function ModeToggle({ mode, onChange }) {
  const od = mode === 'overdrive'
  return (
    <div
      role="radiogroup"
      aria-label="Card style"
      className={`relative inline-flex shrink-0 rounded-full p-0.5 text-[10px] font-semibold uppercase tracking-wider transition-colors duration-500 ${
        od ? 'bg-white/5 ring-1 ring-(--accent)/40' : 'bg-slate-100 ring-1 ring-slate-200'
      }`}
    >
      <span
        aria-hidden="true"
        className={`absolute inset-y-0.5 left-0.5 w-[calc(50%-2px)] rounded-full transition-all duration-300 ease-out ${
          od ? 'translate-x-full bg-(--accent) neon-glow' : 'translate-x-0 bg-white shadow-sm ring-1 ring-slate-200'
        }`}
      />
      {MODES.map(({ id, label, Icon }) => {
        const active = mode === id
        return (
          <button
            key={id}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(id)}
            className={`relative z-10 flex w-[4.25rem] cursor-pointer sm:w-[5.25rem] items-center justify-center gap-1 rounded-full py-1.5 transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--accent) ${
              active
                ? od
                  ? 'text-black'
                  : 'text-slate-900'
                : od
                  ? 'text-white/55 hover:text-white'
                  : 'text-slate-400 hover:text-slate-700'
            }`}
          >
            <Icon className="hidden size-3 sm:block" strokeWidth={2.5} />
            {label}
          </button>
        )
      })}
    </div>
  )
}

function StatBar({ label, value, od, index, ready }) {
  return (
    <div>
      <div className="mb-1 flex items-baseline justify-between text-[10px] font-semibold uppercase tracking-[0.18em]">
        <span className={od ? 'text-white/70' : 'text-slate-500'}>{label}</span>
        <span className={`font-mono tabular-nums ${od ? 'text-(--accent) neon-text' : 'text-slate-900'}`}>
          {od ? String(value).padStart(3, '0') : value}
        </span>
      </div>
      <div
        className={`relative overflow-hidden rounded-full ${od ? 'h-2 bg-white/[0.06] ring-1 ring-white/5' : 'h-1.5 bg-slate-100'}`}
        role="meter"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={value}
      >
        <div
          className={`h-full rounded-full transition-[width] duration-1000 ease-out ${od ? 'neon-bar' : 'bg-(--accent)'}`}
          style={{ width: ready ? `${value}%` : '0%', transitionDelay: `${index * 120}ms` }}
        />
      </div>
    </div>
  )
}

function Barcode({ seed, od }) {
  const bars = useMemo(() => {
    let h = hashString(seed)
    return Array.from({ length: 34 }, () => {
      h = Math.imul(h ^ (h >>> 13), 1274126177) >>> 0
      return { width: (h % 3) + 1, gap: ((h >>> 4) % 2) + 1 }
    })
  }, [seed])

  return (
    <div aria-hidden="true" className={`flex h-7 items-stretch ${od ? 'text-(--accent) opacity-80' : 'text-slate-800'}`}>
      {bars.map((bar, i) => (
        <span key={i} className="bg-current" style={{ width: bar.width, marginRight: bar.gap }} />
      ))}
    </div>
  )
}

function CornerBrackets() {
  const base = 'pointer-events-none absolute z-10 size-4 border-(--accent)'
  return (
    <>
      <span aria-hidden="true" className={`${base} left-2.5 top-2.5 border-l-2 border-t-2 rounded-tl-md`} />
      <span aria-hidden="true" className={`${base} right-2.5 top-2.5 border-r-2 border-t-2 rounded-tr-md`} />
      <span aria-hidden="true" className={`${base} bottom-2.5 left-2.5 border-b-2 border-l-2 rounded-bl-md`} />
      <span aria-hidden="true" className={`${base} bottom-2.5 right-2.5 border-b-2 border-r-2 rounded-br-md`} />
    </>
  )
}

function Field({ label, value, od, className = '' }) {
  return (
    <div
      className={`min-w-0 rounded-lg px-2.5 py-2 transition-colors duration-500 ${
        od ? 'bg-white/[0.03] ring-1 ring-white/10' : 'bg-slate-50 ring-1 ring-slate-100'
      } ${className}`}
    >
      <div className={`text-[9px] font-semibold uppercase tracking-[0.2em] ${od ? 'text-white/45' : 'text-slate-400'}`}>
        {label}
      </div>
      <div className={`mt-0.5 truncate font-mono text-xs font-bold ${od ? 'text-white' : 'text-slate-900'}`}>{value}</div>
    </div>
  )
}

export default function IdCard({ name, archetype, serial, fortune, stats, issuedAt, onToast, children }) {
  const [mode, setMode] = useState('overdrive')
  const [saving, setSaving] = useState(false)
  const [exporting, setExporting] = useState(false)
  const [barsReady, setBarsReady] = useState(false)
  const frameRef = useRef(null)

  const od = mode === 'overdrive'
  const ArchetypeIcon = ARCHETYPE_ICONS[archetype.id] ?? Sparkles
  const accent = od ? archetype.accent : archetype.officeAccent

  useEffect(() => {
    const id = requestAnimationFrame(() => setBarsReady(true))
    return () => cancelAnimationFrame(id)
  }, [])

  async function handleSave() {
    if (!frameRef.current || saving) return
    setSaving(true)
    setExporting(true)
    try {
      await nextFrame()
      if (document.fonts?.ready) await document.fonts.ready
      const dataUrl = await toPng(frameRef.current, {
        pixelRatio: Math.max(2, window.devicePixelRatio || 1),
        cacheBust: true,
      })
      const link = document.createElement('a')
      link.download = `cyber-make-id-${slugify(name)}-${serial}-${mode}.png`
      link.href = dataUrl
      link.click()
      onToast?.('Card saved. Go flex it.')
    } catch (error) {
      console.error('Card export failed', error)
      onToast?.('Export glitched. Try again.', 'error')
    } finally {
      setExporting(false)
      setSaving(false)
    }
  }

  const muted = od ? 'text-white/50' : 'text-slate-400'

  return (
    <div className="flex w-full flex-col items-center gap-5">
      <div
        ref={frameRef}
        style={{ '--accent': accent }}
        className={`relative flex w-full max-w-[480px] justify-center overflow-hidden rounded-3xl p-3 transition-colors duration-500 sm:p-8 ${
          od ? 'bg-[#05050a]' : 'bg-slate-100'
        }`}
      >
        {od && <div aria-hidden="true" className="cyber-grid absolute inset-0 opacity-40" />}
        {od && (
          <div
            aria-hidden="true"
            className="absolute -top-24 left-1/2 size-72 -translate-x-1/2 rounded-full opacity-25 blur-3xl"
            style={{ background: 'var(--accent)' }}
          />
        )}

        <article
          aria-label={`Cyber Make ID for ${name}`}
          className={`relative w-full max-w-[420px] overflow-hidden rounded-[22px] transition-all duration-500 ${
            od
              ? 'neon-border scanlines bg-[#0a0a13] font-mono text-white'
              : 'border border-slate-200 bg-white font-sans text-slate-900 shadow-xl shadow-slate-900/10'
          }`}
        >
          {od && <CornerBrackets />}

          <div
            aria-hidden="true"
            className="h-1.5 w-full"
            style={{
              background: od
                ? 'linear-gradient(90deg, var(--accent), #ff2bd6 55%, transparent)'
                : 'var(--accent)',
            }}
          />
          <div
            aria-hidden="true"
            className={`mx-auto mt-3 h-1.5 w-14 rounded-full ${od ? 'bg-white/10 ring-1 ring-white/10' : 'bg-slate-200'}`}
          />

          <header className="flex items-start justify-between gap-3 px-5 sm:px-6 pt-4">
            <div className="min-w-0">
              <div
                className={`text-lg font-black leading-none tracking-tight ${od ? 'text-(--accent) neon-text animate-flicker' : 'text-slate-900'}`}
              >
                MAKE<span className={od ? 'text-white/40' : 'text-(--accent)'}>/</span>10
              </div>
              <div className={`mt-1 truncate text-[9px] font-semibold uppercase tracking-[0.1em] sm:tracking-[0.22em] ${muted}`}>
                Velocity Town Hall
              </div>
            </div>
            {exporting ? (
              <div
                className={`flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-wider ${
                  od ? 'bg-(--accent) text-black neon-glow' : 'bg-slate-900 text-white'
                }`}
              >
                <ShieldCheck className="size-3" strokeWidth={2.5} />
                Clearance LVL-10
              </div>
            ) : (
              <ModeToggle mode={mode} onChange={setMode} />
            )}
          </header>

          <div
            className={`mx-5 sm:mx-6 mt-4 flex items-center justify-between border-y py-2 text-[9px] font-semibold uppercase tracking-[0.3em] ${
              od ? 'border-white/10 text-white/45' : 'border-slate-100 text-slate-400'
            }`}
          >
            <span>Cyber Make ID</span>
            <span>2017 → 2027</span>
          </div>

          <section className="flex gap-4 px-5 sm:px-6 pt-5">
            <div className="relative shrink-0 self-start">
              <div
                className={`relative grid size-20 place-items-center overflow-hidden rounded-2xl text-2xl sm:size-24 sm:text-3xl font-black transition-colors duration-500 ${
                  od
                    ? 'bg-black text-(--accent) ring-1 ring-(--accent)/70 neon-text'
                    : 'bg-(--accent)/10 text-(--accent) ring-1 ring-(--accent)/15'
                }`}
              >
                {od && <div aria-hidden="true" className="cyber-grid absolute inset-0 opacity-70" />}
                <span className="relative">{getInitials(name)}</span>
              </div>
              <div
                className={`absolute -bottom-2 -right-2 grid size-8 place-items-center rounded-lg transition-colors duration-500 ${
                  od ? 'bg-(--accent) text-black neon-glow' : 'bg-white text-(--accent) shadow-md ring-1 ring-slate-200'
                }`}
              >
                <ArchetypeIcon className="size-4" strokeWidth={2.5} />
              </div>
            </div>

            <div className="min-w-0 flex-1">
              <div className={`text-[9px] font-semibold uppercase tracking-[0.25em] ${muted}`}>Agent</div>
              <h2
                className={`mt-0.5 break-words hyphens-auto font-black ${name.length > 16 ? 'text-xl sm:text-2xl' : 'text-2xl'} leading-[1.05] ${od ? 'uppercase tracking-tight' : 'tracking-tight'}`}
              >
                {name}
              </h2>
              <div className={`mt-1.5 text-sm font-bold ${od ? 'text-(--accent) neon-text' : 'text-(--accent)'}`}>
                {archetype.name}
              </div>
              <p className={`mt-1 text-[11px] leading-snug ${od ? 'text-white/60' : 'text-slate-500'}`}>
                {archetype.subroutine}
              </p>
            </div>
          </section>

          <section className="mt-5 grid grid-cols-2 gap-2 px-5 sm:px-6 sm:grid-cols-[1.45fr_1fr_1fr]">
            <Field label="Agent No." value={serial} od={od} className="col-span-2 sm:col-span-1" />
            <Field label="Class" value={archetype.code} od={od} />
            <Field label="Issued" value={issuedAt} od={od} />
          </section>

          <section className="mt-5 px-5 sm:px-6">
            <div className={`mb-3 flex items-center gap-1.5 text-[9px] font-semibold uppercase tracking-[0.25em] ${muted}`}>
              <Activity className="size-3" strokeWidth={2.5} />
              Performance telemetry
            </div>
            <div className="space-y-2.5">
              {STATS.map((stat, index) => (
                <StatBar
                  key={stat.key}
                  label={stat.label}
                  value={stats[stat.key]}
                  od={od}
                  index={index}
                  ready={barsReady}
                />
              ))}
            </div>
          </section>

          <section
            className={`relative mx-5 sm:mx-6 mt-5 rounded-xl p-4 transition-colors duration-500 ${
              od ? 'bg-(--accent)/[0.07] ring-1 ring-(--accent)/30' : 'border-l-4 border-(--accent) bg-slate-50'
            }`}
          >
            <div className="flex items-center justify-between gap-3 text-[9px] font-bold uppercase tracking-[0.25em] text-(--accent)">
              <span className="flex items-center gap-1.5">
                <Sparkles className="size-3" strokeWidth={2.5} />
                2027 Prophecy
              </span>
              <span className="shrink-0 opacity-80">
                {archetype.number} · {archetype.name.replace(/^The\s+/i, '')}
              </span>
            </div>
            <p className={`mt-2 text-[13px] leading-relaxed ${od ? 'text-white/90' : 'font-medium italic text-slate-700'}`}>
              {od ? (
                <>
                  <span className="text-(--accent)">&gt; </span>
                  {fortune}
                  <span
                    className={`ml-0.5 inline-block h-3.5 w-1.5 translate-y-0.5 bg-(--accent) ${exporting ? '' : 'animate-blink'}`}
                  />
                </>
              ) : (
                <>&ldquo;{fortune}&rdquo;</>
              )}
            </p>
          </section>

          <div
            className={`mx-5 mt-3 flex items-center justify-center gap-2 text-center text-[9px] font-semibold uppercase leading-snug tracking-[0.18em] sm:mx-6 ${muted}`}
          >
            <Cookie className={`size-3 shrink-0 ${od ? 'text-(--accent)' : 'text-slate-400'}`} strokeWidth={2.5} />
            <span>{WRAPPER_MESSAGE}</span>
          </div>

          <footer
            className={`mt-5 flex items-end justify-between gap-4 border-t px-5 sm:px-6 pt-4 pb-6 ${
              od ? 'border-white/10' : 'border-slate-100'
            }`}
          >
            <div className="min-w-0">
              <Barcode seed={`${serial}:${name}`} od={od} />
              <div className={`mt-1 font-mono text-[9px] tracking-[0.3em] ${muted}`}>{serial.replaceAll('-', ' ')}</div>
            </div>
            <div className={`flex shrink-0 items-center gap-2 text-right ${muted}`}>
              <div className="text-[8px] font-semibold uppercase leading-tight tracking-[0.18em]">
                Property of Make
                <br />
                Valid thru 2037
              </div>
              <Fingerprint className={`size-7 ${od ? 'text-(--accent)' : 'text-slate-300'}`} strokeWidth={1.5} />
            </div>
          </footer>
        </article>
      </div>

      <div className="flex w-full max-w-[480px] flex-wrap justify-center gap-2.5">
        <button
          type="button"
          onClick={handleSave}
          disabled={saving}
          className="inline-flex min-w-[9.5rem] flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-cyan-400 px-4 py-3 text-sm font-bold text-black shadow-[0_0_24px_-6px_rgb(34_211_238)] transition hover:bg-cyan-300 active:scale-[0.98] disabled:cursor-wait disabled:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
        >
          {saving ? <Loader2 className="size-4 animate-spin" /> : <Download className="size-4" />}
          {saving ? 'Rendering…' : 'Save Card'}
        </button>
        {children}
      </div>
    </div>
  )
}
