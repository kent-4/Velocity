import { useMemo } from 'react'
import { ScanFace } from 'lucide-react'
import { hashString } from '../../data/archetypes'
import { getInitials } from './utils'

function seededSequence(seed, length, map) {
  let h = hashString(seed) || 1
  return Array.from({ length }, (_, i) => {
    h = Math.imul(h ^ (h >>> 13), 1274126177) >>> 0
    return map(h, i)
  })
}

export function Barcode({ seed, className = '', bars = 34, vertical = false }) {
  const items = useMemo(
    () => seededSequence(seed, bars, (h) => ({ size: (h % 3) + 1, gap: ((h >>> 4) % 2) + 1 })),
    [seed, bars],
  )
  return (
    <div aria-hidden="true" className={`flex items-stretch ${vertical ? 'flex-col' : ''} ${className}`}>
      {items.map((bar, i) =>
        vertical ? (
          <span key={i} className="bg-current" style={{ height: bar.size, marginBottom: bar.gap }} />
        ) : (
          <span key={i} className="bg-current" style={{ width: bar.size, marginRight: bar.gap }} />
        ),
      )}
    </div>
  )
}

/** Decorative QR-style glyph seeded from the serial — not a scannable code. */
export function QrGlyph({ seed, className = '' }) {
  const cells = useMemo(() => seededSequence(seed, 121, (h) => h % 5 < 2), [seed])
  const finder = (r, c) => (r < 3 && c < 3) || (r < 3 && c > 7) || (r > 7 && c < 3)
  return (
    <svg aria-hidden="true" viewBox="0 0 11 11" shapeRendering="crispEdges" className={className}>
      {cells.map((on, i) => {
        const r = Math.floor(i / 11)
        const c = i % 11
        if (finder(r, c)) return null
        return on ? <rect key={i} x={c} y={r} width="1" height="1" fill="currentColor" /> : null
      })}
      {[
        [0, 0],
        [8, 0],
        [0, 8],
      ].map(([x, y]) => (
        <g key={`${x}-${y}`} fill="currentColor">
          <path d={`M${x} ${y}h3v3h-3z M${x + 0.6} ${y + 0.6}v1.8h1.8v-1.8z`} fillRule="evenodd" />
        </g>
      ))}
    </svg>
  )
}

export function Sparkle4({ className = '', style }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={className} style={style}>
      <path
        fill="currentColor"
        d="M12 0c.6 6.4 5.6 11.4 12 12-6.4.6-11.4 5.6-12 12-.6-6.4-5.6-11.4-12-12C6.4 11.4 11.4 6.4 12 0Z"
      />
    </svg>
  )
}

/** Highlighter-pen scribble used to "redact" text, like the marker strikes on the reference badges. */
export function MarkerStrike({ variant = 'line', className = '' }) {
  if (variant === 'x') {
    return (
      <svg aria-hidden="true" viewBox="0 0 40 40" className={className} fill="none" stroke="currentColor" strokeLinecap="round">
        <path d="M5 7c9 8 19 18 30 27" strokeWidth="4.5" />
        <path d="M34 6C25 14 14 24 6 35" strokeWidth="4" />
      </svg>
    )
  }
  return (
    <svg aria-hidden="true" viewBox="0 0 120 16" preserveAspectRatio="none" className={className} fill="none" stroke="currentColor" strokeLinecap="round">
      <path d="M3 9c18-3 40-5 62-4s38 2 52-1" strokeWidth="5" />
      <path d="M8 12c26-2 55-3 104-5" strokeWidth="2.5" opacity="0.8" />
    </svg>
  )
}

/** Photo if provided, otherwise a stylised initials plate. RGB-split layers only in Overdrive. */
export function Portrait({ photo, name, od, className = '' }) {
  if (photo) {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        <img src={photo} alt={`${name} portrait`} className="absolute inset-0 size-full object-cover" />
        {od && (
          <>
            <img
              src={photo}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 size-full translate-x-[3px] object-cover opacity-40 mix-blend-screen [filter:sepia(1)_saturate(8)_hue-rotate(-50deg)]"
            />
            <img
              src={photo}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 size-full -translate-x-[3px] object-cover opacity-40 mix-blend-screen [filter:sepia(1)_saturate(8)_hue-rotate(150deg)]"
            />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-(--accent)/10" />
          </>
        )}
      </div>
    )
  }

  return (
    <div
      className={`relative grid place-items-center overflow-hidden ${
        od ? 'bg-black' : 'bg-gradient-to-br from-(--accent)/15 to-(--accent)/5'
      } ${className}`}
    >
      {od && <div aria-hidden="true" className="cyber-grid absolute inset-0 opacity-60" />}
      {od && <div aria-hidden="true" className="pixel-noise absolute inset-0 opacity-80" />}
      {od && <ScanFace aria-hidden="true" className="absolute right-2 top-2 size-4 text-(--accent)/70" strokeWidth={1.5} />}
      <span
        className={`relative font-black leading-none tracking-tighter ${
          od ? 'chrome-text rgb-split text-6xl' : 'text-3xl text-(--accent)'
        }`}
      >
        {getInitials(name)}
      </span>
    </div>
  )
}

export function StatBar({ label, value, od, index, ready }) {
  return (
    <div>
      <div className="mb-1 flex items-baseline justify-between text-[10px] font-semibold uppercase tracking-[0.14em]">
        <span className={od ? 'font-mono text-white/70' : 'text-slate-500'}>{od ? `[${label}]:` : label}</span>
        <span className={`font-mono tabular-nums ${od ? 'text-(--accent) neon-text' : 'text-slate-900'}`}>
          {od ? String(value).padStart(3, '0') : value}
        </span>
      </div>
      <div
        className={`relative overflow-hidden ${od ? 'h-2 border border-white/15 bg-white/[0.03] p-px' : 'h-1 rounded-full bg-slate-100'}`}
        role="meter"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={value}
      >
        <div
          className={`h-full transition-[width] duration-1000 ease-out ${od ? 'neon-bar' : 'rounded-full bg-(--accent)'}`}
          style={{ width: ready ? `${value}%` : '0%', transitionDelay: `${index * 120}ms` }}
        />
      </div>
    </div>
  )
}

/** Lanyard strap + metal clip that the badge hangs from. */
export function Lanyard({ od }) {
  const text = Array.from({ length: 4 }, () => 'MAKE/10 ✦ ').join('')
  return (
    <div aria-hidden="true" className="relative z-20 mx-auto flex w-14 flex-col items-center">
      <div
        className={`flex h-16 w-9 items-start justify-center overflow-hidden ${
          od ? 'bg-[#0b0c18] ring-1 ring-white/10' : 'bg-gradient-to-b from-[#4f46e5] to-[#7c3aed]'
        }`}
      >
        <span
          className={`mt-1 whitespace-nowrap font-mono text-[8px] font-bold tracking-[0.3em] [writing-mode:vertical-rl] ${
            od ? 'text-(--accent)' : 'text-white/90'
          }`}
        >
          {text}
        </span>
      </div>
      <div className="-mt-1 h-3 w-7 rounded-b-md bg-gradient-to-b from-[#f5f7ff] via-[#9aa1c7] to-[#e7eaff] shadow-md" />
      <div className="-mt-0.5 h-5 w-3 rounded-full border-[3px] border-[#c9cee8] shadow-[inset_0_0_2px_rgb(0_0_0/0.4)]" />
    </div>
  )
}
