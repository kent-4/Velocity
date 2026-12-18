import { useEffect, useRef, useState } from 'react'
import { toPng } from 'html-to-image'
import { Briefcase, Download, Loader2, ShieldCheck, Zap } from 'lucide-react'
import OfficeBadge from './card/OfficeBadge'
import OverdriveBadge from './card/OverdriveBadge'
import { Lanyard, Sparkle4 } from './card/parts'

const MODES = [
  { id: 'office', label: 'Office', Icon: Briefcase },
  { id: 'overdrive', label: 'Overdrive', Icon: Zap },
]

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

function ExportChip({ od }) {
  return (
    <div
      className={`flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-wider ${
        od ? 'bg-(--accent) text-black neon-glow' : 'bg-slate-900 text-white'
      }`}
    >
      <ShieldCheck className="size-3" strokeWidth={2.5} />
      Clearance LVL-10
    </div>
  )
}

const STREAKS = [
  { top: '14%', left: '-10%', width: '46%', color: '#2b4bff', h: 3 },
  { top: '31%', left: '58%', width: '52%', color: '#22e1ff', h: 1 },
  { top: '52%', left: '-6%', width: '30%', color: '#ff2bd6', h: 1 },
  { top: '68%', left: '62%', width: '44%', color: '#2b4bff', h: 4 },
  { top: '84%', left: '8%', width: '38%', color: '#22e1ff', h: 1 },
]

/** Static backdrop for the export frame (animations would freeze mid-way in the PNG). */
function FrameBackdrop({ od }) {
  if (!od) {
    return (
      <>
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-br from-[#f5f3ff] via-[#eef2ff] to-[#fdf4ff]" />
        <div aria-hidden="true" className="absolute -left-20 -top-20 size-72 rounded-full bg-violet-300/30 blur-3xl" />
        <div aria-hidden="true" className="absolute -bottom-24 -right-16 size-72 rounded-full bg-sky-300/30 blur-3xl" />
      </>
    )
  }
  return (
    <>
      <div aria-hidden="true" className="absolute inset-0 bg-void" />
      <div aria-hidden="true" className="data-lines absolute inset-0" />
      <div
        aria-hidden="true"
        className="absolute -top-24 left-1/2 size-80 -translate-x-1/2 rounded-full opacity-25 blur-3xl"
        style={{ background: 'var(--accent)' }}
      />
      {STREAKS.map((s) => (
        <span
          key={s.top}
          aria-hidden="true"
          className="absolute opacity-70"
          style={{ top: s.top, left: s.left, width: s.width, height: s.h, background: s.color, boxShadow: `0 0 12px ${s.color}` }}
        />
      ))}
      <Sparkle4 className="absolute left-[8%] top-[22%] size-4 text-white/70" />
      <Sparkle4 className="absolute right-[9%] top-[46%] size-3 text-holo-cyan/80" />
      <Sparkle4 className="absolute bottom-[12%] left-[12%] size-2.5 text-holo-pink/80" />
    </>
  )
}

export default function IdCard({
  name,
  archetype,
  streak = null,
  serial,
  fortune,
  stats,
  issuedAt,
  photo = null,
  onToast,
  children,
}) {
  const [mode, setMode] = useState('overdrive')
  const [saving, setSaving] = useState(false)
  const [exporting, setExporting] = useState(false)
  const [barsReady, setBarsReady] = useState(false)
  const frameRef = useRef(null)

  const od = mode === 'overdrive'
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

  const toggle = exporting ? <ExportChip od={od} /> : <ModeToggle mode={mode} onChange={setMode} />
  const badgeProps = { name, archetype, streak, serial, fortune, stats, issuedAt, photo, exporting, barsReady, toggle }

  return (
    <div className="flex w-full flex-col items-center gap-5">
      <div
        ref={frameRef}
        style={{ '--accent': accent }}
        className="relative flex w-full max-w-[480px] flex-col items-center overflow-hidden rounded-3xl px-3 pb-8 pt-0 sm:px-8 sm:pb-10"
      >
        <FrameBackdrop od={od} />
        <Lanyard od={od} />
        <div className="relative -mt-2 flex w-full justify-center">
          {od ? <OverdriveBadge {...badgeProps} /> : <OfficeBadge {...badgeProps} />}
        </div>
      </div>

      <div className="flex w-full max-w-[480px] flex-wrap justify-center gap-2.5">
        <button
          type="button"
          onClick={handleSave}
          disabled={saving}
          className="holo animate-holo inline-flex min-w-[9.5rem] flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-black uppercase tracking-wider text-[#0a0b1e] shadow-[0_0_28px_-6px_rgb(179_136_255)] transition hover:brightness-110 active:scale-[0.98] disabled:cursor-wait disabled:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-holo-cyan"
        >
          {saving ? <Loader2 className="size-4 animate-spin" /> : <Download className="size-4" />}
          {saving ? 'Rendering…' : 'Save Card'}
        </button>
        {children}
      </div>
    </div>
  )
}
