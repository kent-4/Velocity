const VOLT = '#2b4bff'
const CYAN = '#22e1ff'
const MAGENTA = '#ff2bd6'
const VIOLET = '#7c5cff'

// Hand-placed so the layout is stable between renders. top/left/width in %, h in px, timings in s.
const STREAKS = [
  { top: 7, left: 6, width: 28, h: 2, color: VOLT, dur: 11, delay: -3, opacity: 0.7 },
  { top: 13, left: 40, width: 12, h: 1, color: CYAN, dur: 8, delay: -6, opacity: 0.8 },
  { top: 21, left: 0, width: 46, h: 4, color: VOLT, dur: 14, delay: -9, opacity: 0.45 },
  { top: 29, left: 22, width: 9, h: 1, color: MAGENTA, dur: 7, delay: -1, opacity: 0.7 },
  { top: 36, left: 12, width: 22, h: 2, color: CYAN, dur: 10, delay: -7, opacity: 0.55 },
  { top: 44, left: 30, width: 38, h: 3, color: VIOLET, dur: 16, delay: -12, opacity: 0.35 },
  { top: 52, left: 4, width: 16, h: 1, color: CYAN, dur: 9, delay: -4, opacity: 0.75 },
  { top: 59, left: 18, width: 52, h: 6, color: VOLT, dur: 18, delay: -5, opacity: 0.28 },
  { top: 66, left: 48, width: 7, h: 2, color: MAGENTA, dur: 6.5, delay: -2.5, opacity: 0.6 },
  { top: 73, left: 8, width: 30, h: 2, color: VOLT, dur: 12, delay: -10, opacity: 0.6 },
  { top: 81, left: 26, width: 14, h: 1, color: CYAN, dur: 8.5, delay: -8, opacity: 0.7 },
  { top: 88, left: 2, width: 40, h: 3, color: VOLT, dur: 15, delay: -13, opacity: 0.4 },
  { top: 94, left: 36, width: 10, h: 1, color: MAGENTA, dur: 7.5, delay: -5.5, opacity: 0.55 },
]

// Wide, static translucent bands echoing the blocky glitch slabs in the reference.
const BANDS = [
  { top: 18, height: 5, opacity: 0.09 },
  { top: 47, height: 9, opacity: 0.07 },
  { top: 84, height: 6, opacity: 0.08 },
]

const SPARKLES = [
  { top: 11, left: 88, size: 22, delay: 0 },
  { top: 27, left: 6, size: 12, delay: 0.9 },
  { top: 63, left: 93, size: 14, delay: 1.6 },
  { top: 78, left: 12, size: 18, delay: 0.4 },
  { top: 46, left: 52, size: 9, delay: 2.1 },
]

export function Sparkle4({ size = 16, className = '', style }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      aria-hidden="true"
      className={`sparkle4 ${className}`}
      style={style}
    >
      <path
        fill="currentColor"
        d="M12 0C12.7 7.3 16.7 11.3 24 12 16.7 12.7 12.7 16.7 12 24 11.3 16.7 7.3 12.7 0 12 7.3 11.3 11.3 7.3 12 0Z"
      />
    </svg>
  )
}

export default function GlitchBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-void">
      <div className="backdrop-glows absolute inset-0" />

      {BANDS.map((band) => (
        <div
          key={band.top}
          className="backdrop-band absolute inset-x-0"
          style={{ top: `${band.top}%`, height: `${band.height}vh`, opacity: band.opacity }}
        />
      ))}

      <div className="absolute inset-0 opacity-70">
        {STREAKS.map((streak) => (
          <div
            key={streak.top}
            className="absolute inset-x-0 animate-streak"
            style={{ top: `${streak.top}%`, animationDuration: `${streak.dur}s`, animationDelay: `${streak.delay}s` }}
          >
            <span
              className="backdrop-streak absolute block"
              style={{
                '--streak': streak.color,
                left: `${streak.left}%`,
                width: `${streak.width}%`,
                height: streak.h,
                opacity: streak.opacity,
              }}
            />
          </div>
        ))}
      </div>

      <div className="data-lines absolute inset-0 opacity-80" />

      {SPARKLES.map((sparkle) => (
        <Sparkle4
          key={`${sparkle.top}-${sparkle.left}`}
          size={sparkle.size}
          className="absolute animate-twinkle text-white"
          style={{ top: `${sparkle.top}%`, left: `${sparkle.left}%`, animationDelay: `${sparkle.delay}s` }}
        />
      ))}

      <div className="backdrop-vignette absolute inset-0" />
    </div>
  )
}
