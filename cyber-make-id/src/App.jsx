import { useCallback, useEffect, useRef, useState } from 'react'
import { AlertTriangle, ArrowLeft, ArrowRight, Check, Copy, Cpu, RotateCcw, Terminal } from 'lucide-react'
import Dossier from './components/Dossier'
import IdCard from './components/IdCard'
import TieBreaker from './components/TieBreaker'
import {
  ARCHETYPES,
  QUESTIONS,
  WRAPPER_MESSAGE,
  formatBlend,
  generateSerial,
  personalizeStats,
  resolveResult,
  scoreAnswers,
  shuffleQuestions,
} from './data/archetypes'

const NAME_MAX = 28
const ADVANCE_DELAY_MS = 260
const DECRYPT_DURATION_MS = 1900
const OPTION_KEYS = ['A', 'B', 'C', 'D']

const DECRYPT_LINES = [
  'Handshaking with Make mainframe…',
  'Parsing kickoff rituals…',
  'Stress-testing launch-day reflexes…',
  'Cracking your fortune cookie…',
  'Minting Agent ID…',
]

function formatIssued(date) {
  const dd = String(date.getDate()).padStart(2, '0')
  const mm = String(date.getMonth() + 1).padStart(2, '0')
  const yy = String(date.getFullYear()).slice(-2)
  return `${dd}.${mm}.${yy}`
}

async function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text)
    return
  }
  // Fallback for non-secure contexts (e.g. opening the dev server via LAN IP).
  const textarea = document.createElement('textarea')
  textarea.value = text
  textarea.setAttribute('readonly', '')
  textarea.style.position = 'fixed'
  textarea.style.opacity = '0'
  document.body.appendChild(textarea)
  textarea.select()
  const ok = document.execCommand('copy')
  document.body.removeChild(textarea)
  if (!ok) throw new Error('Copy command was rejected')
}

function buildFlexText({ name, archetype, blend, serial, fortune }) {
  return [
    `⚡ CYBER MAKE ID // VELOCITY TOWN HALL`,
    `Agent: ${name}`,
    `Archetype: ${archetype.name} — ${archetype.motto}`,
    `Blend: ${blend}`,
    `Agent #: ${serial}`,
    `2027 Prophecy: "${fortune}"`,
    WRAPPER_MESSAGE,
  ].join('\n')
}

function Toast({ toast }) {
  if (!toast) return null
  const isError = toast.tone === 'error'
  return (
    <div
      key={toast.id}
      role="status"
      aria-live="polite"
      className={`fixed bottom-6 left-1/2 z-50 flex animate-toast items-center gap-2 rounded-full px-4 py-2.5 font-mono text-xs font-semibold shadow-2xl backdrop-blur ${
        isError
          ? 'bg-rose-500/15 text-rose-200 ring-1 ring-rose-400/40'
          : 'bg-cyan-400/15 text-cyan-100 ring-1 ring-cyan-300/40 shadow-cyan-500/20'
      }`}
    >
      {isError ? <AlertTriangle className="size-4" /> : <Check className="size-4" />}
      {toast.message}
    </div>
  )
}

function TopBar() {
  return (
    <header className="mx-auto flex w-full max-w-5xl items-center justify-between px-5 py-5 font-mono text-[10px] font-semibold uppercase tracking-[0.25em] text-white/50 sm:px-8">
      <div className="flex items-center gap-2">
        <span className="grid size-6 place-items-center rounded-md bg-cyan-400/10 text-cyan-300 ring-1 ring-cyan-400/40">
          <Cpu className="size-3.5" />
        </span>
        <span>
          Make <span className="text-fuchsia-400">▸</span> Velocity Town Hall
        </span>
      </div>
      <span className="hidden sm:inline">2017 — 2027 · 10 yrs</span>
    </header>
  )
}

function NameStep({ name, setName, onSubmit }) {
  const trimmed = name.trim()
  return (
    <form
      className="mx-auto w-full max-w-xl"
      onSubmit={(event) => {
        event.preventDefault()
        if (trimmed) onSubmit()
      }}
    >
      <p className="font-mono text-xs font-semibold uppercase tracking-[0.3em] text-cyan-300">
        // Squad persona generator
      </p>
      <h1 className="mt-3 text-5xl font-black leading-[0.95] tracking-tight text-white sm:text-7xl">
        Cyber{' '}
        <span className="bg-gradient-to-r from-cyan-300 via-fuchsia-400 to-violet-400 bg-clip-text text-transparent">
          Make
        </span>{' '}
        ID
      </h1>
      <p className="mt-4 max-w-md text-base leading-relaxed text-white/60">
        Five questions. One cyberpunk archetype. An official, screenshot-worthy ID for Make&rsquo;s 10th year.
      </p>

      <label htmlFor="agent-name" className="mt-10 block font-mono text-[11px] font-semibold uppercase tracking-[0.25em] text-white/50">
        Agent name
      </label>
      <div className="mt-2 flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Terminal className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-cyan-300/70" />
          <input
            id="agent-name"
            type="text"
            autoFocus
            autoComplete="name"
            maxLength={NAME_MAX}
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="e.g. Alex Tan"
            className="w-full rounded-xl border border-white/10 bg-white/[0.04] py-3.5 pl-11 pr-14 font-mono text-base text-white placeholder:text-white/25 outline-none transition focus:border-cyan-400/60 focus:bg-white/[0.06] focus:shadow-[0_0_0_4px_rgb(34_211_238/0.12)]"
          />
          <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 font-mono text-[10px] tabular-nums text-white/30">
            {name.length}/{NAME_MAX}
          </span>
        </div>
        <button
          type="submit"
          disabled={!trimmed}
          className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-cyan-400 px-6 py-3.5 text-sm font-bold text-black shadow-[0_0_28px_-6px_rgb(34_211_238)] transition hover:bg-cyan-300 active:scale-[0.98] disabled:cursor-not-allowed disabled:bg-white/10 disabled:text-white/30 disabled:shadow-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
        >
          Jack in
          <ArrowRight className="size-4" />
        </button>
      </div>
    </form>
  )
}

function QuizStep({ questions, questionIndex, answers, onAnswer, onBack, locked }) {
  const question = questions[questionIndex]
  const selected = answers[questionIndex]
  const progress = ((questionIndex + (selected ? 1 : 0)) / questions.length) * 100

  return (
    <div className="mx-auto w-full max-w-2xl">
      <div className="flex items-center justify-between font-mono text-[11px] font-semibold uppercase tracking-[0.25em] text-white/50">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-md px-1 py-0.5 transition hover:text-white focus-visible:outline-2 focus-visible:outline-cyan-300"
        >
          <ArrowLeft className="size-3.5" />
          Back
        </button>
        <span>
          Q <span className="text-cyan-300">{String(questionIndex + 1).padStart(2, '0')}</span> /{' '}
          {String(questions.length).padStart(2, '0')}
        </span>
      </div>
      <div className="mt-3 h-1 overflow-hidden rounded-full bg-white/10">
        <div
          className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-fuchsia-500 shadow-[0_0_12px_rgb(34_211_238)] transition-[width] duration-500 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      <h2 className="mt-8 text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl">{question.prompt}</h2>

      <div className="mt-6 grid gap-3" role="radiogroup" aria-label={question.prompt}>
        {question.options.map((option, index) => {
          const isSelected = selected === option.archetype
          return (
            <button
              key={option.label}
              type="button"
              role="radio"
              aria-checked={isSelected}
              disabled={locked}
              onClick={() => onAnswer(option.archetype)}
              className={`group flex w-full cursor-pointer items-center gap-4 rounded-xl border px-4 py-4 text-left transition duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300 disabled:cursor-default ${
                isSelected
                  ? 'border-cyan-400/70 bg-cyan-400/10 shadow-[0_0_24px_-8px_rgb(34_211_238)]'
                  : 'border-white/10 bg-white/[0.03] hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/[0.06]'
              }`}
            >
              <span
                className={`grid size-8 shrink-0 place-items-center rounded-lg font-mono text-xs font-bold transition ${
                  isSelected ? 'bg-cyan-400 text-black' : 'bg-white/5 text-white/60 ring-1 ring-white/10 group-hover:text-white'
                }`}
              >
                {OPTION_KEYS[index]}
              </span>
              <span className={`text-[15px] font-medium leading-snug ${isSelected ? 'text-white' : 'text-white/80'}`}>
                {option.label}
              </span>
            </button>
          )
        })}
      </div>
      <p className="mt-5 hidden font-mono text-[10px] uppercase tracking-[0.25em] text-white/30 sm:block">
        Tip: press A–D or 1–4
      </p>
    </div>
  )
}

function DecryptStep({ name }) {
  return (
    <div className="mx-auto w-full max-w-lg rounded-2xl border border-cyan-400/20 bg-black/40 p-6 font-mono text-sm shadow-[0_0_60px_-20px_rgb(34_211_238)] backdrop-blur">
      <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.25em] text-white/40">
        <span className="size-2 rounded-full bg-fuchsia-500 shadow-[0_0_8px_rgb(217_70_239)]" />
        Decrypting persona: <span className="truncate text-cyan-300">{name}</span>
      </div>
      <ul className="mt-5 space-y-2">
        {DECRYPT_LINES.map((line, index) => (
          <li
            key={line}
            className="flex animate-line items-center gap-2 text-white/75"
            style={{ animationDelay: `${index * 320}ms` }}
          >
            <span className="text-cyan-300">&gt;</span>
            {line}
            <Check className="ml-auto size-3.5 text-lime-400" />
          </li>
        ))}
      </ul>
      <div className="mt-6 h-1 overflow-hidden rounded-full bg-white/10">
        <div
          className="h-full w-full origin-left animate-fill rounded-full bg-gradient-to-r from-cyan-400 via-fuchsia-500 to-violet-500"
          style={{ animationDuration: `${DECRYPT_DURATION_MS - 100}ms` }}
        />
      </div>
    </div>
  )
}

export default function App() {
  const [step, setStep] = useState('name')
  const [name, setName] = useState('')
  const [questions, setQuestions] = useState(QUESTIONS)
  const [answers, setAnswers] = useState(() => Array(QUESTIONS.length).fill(null))
  const [questionIndex, setQuestionIndex] = useState(0)
  const [locked, setLocked] = useState(false)
  const [tie, setTie] = useState(null)
  const [result, setResult] = useState(null)
  const [toast, setToast] = useState(null)
  const advanceTimer = useRef(null)
  const toastTimer = useRef(null)

  const showToast = useCallback((message, tone = 'success') => {
    clearTimeout(toastTimer.current)
    setToast({ message, tone, id: Date.now() })
    toastTimer.current = setTimeout(() => setToast(null), 2400)
  }, [])

  useEffect(
    () => () => {
      clearTimeout(advanceTimer.current)
      clearTimeout(toastTimer.current)
    },
    [],
  )

  const startQuiz = useCallback(() => {
    // Option order is reshuffled every run so the same letter never maps to the same archetype.
    setQuestions(shuffleQuestions())
    setAnswers(Array(QUESTIONS.length).fill(null))
    setQuestionIndex(0)
    setStep('quiz')
  }, [])

  const finalize = useCallback(
    (finalAnswers, chosenPrimary = null) => {
      const cleanName = name.trim().replace(/\s+/g, ' ')
      const outcome = resolveResult(finalAnswers, chosenPrimary)
      const archetype = outcome.primary
      const serial = generateSerial()
      setTie(null)
      setResult({
        name: cleanName,
        archetype,
        streak: outcome.streak,
        counts: outcome.counts,
        blend: formatBlend(outcome),
        serial,
        fortune: archetype.fortune,
        stats: personalizeStats(archetype, `${cleanName.toLowerCase()}:${serial}`),
        issuedAt: formatIssued(new Date()),
      })
      setStep('decrypting')
    },
    [name],
  )

  const finishQuiz = useCallback(
    (finalAnswers) => {
      const { tie: tied } = scoreAnswers(finalAnswers)
      if (tied) {
        setTie(tied)
        setStep('tie')
        return
      }
      finalize(finalAnswers)
    },
    [finalize],
  )

  const handleAnswer = useCallback(
    (archetypeId) => {
      if (locked) return
      const nextAnswers = answers.map((a, i) => (i === questionIndex ? archetypeId : a))
      setAnswers(nextAnswers)
      setLocked(true)
      advanceTimer.current = setTimeout(() => {
        setLocked(false)
        if (questionIndex < questions.length - 1) {
          setQuestionIndex((i) => i + 1)
        } else {
          finishQuiz(nextAnswers)
        }
      }, ADVANCE_DELAY_MS)
    },
    [answers, questionIndex, questions.length, locked, finishQuiz],
  )

  const handleBack = useCallback(() => {
    clearTimeout(advanceTimer.current)
    setLocked(false)
    if (questionIndex === 0) setStep('name')
    else setQuestionIndex((i) => i - 1)
  }, [questionIndex])

  useEffect(() => {
    if (step !== 'quiz') return undefined
    function onKeyDown(event) {
      if (event.metaKey || event.ctrlKey || event.altKey) return
      const key = event.key.toUpperCase()
      const index = OPTION_KEYS.includes(key) ? OPTION_KEYS.indexOf(key) : ['1', '2', '3', '4'].indexOf(key)
      const option = questions[questionIndex].options[index]
      if (option) {
        event.preventDefault()
        handleAnswer(option.archetype)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [step, questions, questionIndex, handleAnswer])

  useEffect(() => {
    if (step !== 'decrypting') return undefined
    const id = setTimeout(() => setStep('result'), DECRYPT_DURATION_MS)
    return () => clearTimeout(id)
  }, [step])

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [step])

  async function handleCopy() {
    if (!result) return
    try {
      await copyText(buildFlexText(result))
      showToast('Flex copied. Paste it everywhere.')
    } catch (error) {
      console.error('Copy failed', error)
      showToast('Clipboard blocked. Try again.', 'error')
    }
  }

  function handleReset() {
    clearTimeout(advanceTimer.current)
    setName('')
    setAnswers(Array(QUESTIONS.length).fill(null))
    setQuestionIndex(0)
    setLocked(false)
    setResult(null)
    setStep('name')
  }

  const secondaryButton =
    'inline-flex min-w-[9.5rem] flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-sm font-bold text-white transition hover:border-white/30 hover:bg-white/[0.08] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300'

  return (
    <div className="town-hall-bg relative flex min-h-dvh flex-col overflow-x-hidden text-white">
      <div aria-hidden="true" className="cyber-grid pointer-events-none absolute inset-0 opacity-[0.15] [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />

      <TopBar />

      <main className="relative flex flex-1 items-center px-5 pb-16 pt-6 sm:px-8">
        <div key={step === 'quiz' ? `quiz-${questionIndex}` : step} className="w-full animate-enter">
          {step === 'name' && <NameStep name={name} setName={setName} onSubmit={() => setStep('quiz')} />}

          {step === 'quiz' && (
            <QuizStep
              questionIndex={questionIndex}
              answers={answers}
              onAnswer={handleAnswer}
              onBack={handleBack}
              locked={locked}
            />
          )}

          {step === 'decrypting' && result && <DecryptStep name={result.name} />}

          {step === 'result' && result && (
            <div className="mx-auto flex w-full max-w-5xl flex-col items-center gap-8 lg:flex-row lg:items-center lg:justify-center lg:gap-14">
              <div className="max-w-sm text-center lg:text-left">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.3em] text-cyan-300">// Identity minted</p>
                <h1 className="mt-3 text-4xl font-black leading-tight tracking-tight sm:text-5xl">
                  You are{' '}
                  <span style={{ color: result.archetype.accent, textShadow: `0 0 24px ${result.archetype.accent}66` }}>
                    {result.archetype.name}
                  </span>
                  .
                </h1>
                <p className="mt-4 text-white/60">
                  Flip between <strong className="text-white">Office</strong> and{' '}
                  <strong className="text-white">Overdrive</strong> on the card, then save it or copy your flex.
                </p>
              </div>

              <IdCard
                name={result.name}
                archetype={result.archetype}
                serial={result.serial}
                fortune={result.fortune}
                stats={result.stats}
                issuedAt={result.issuedAt}
                onToast={showToast}
              >
                <button type="button" onClick={handleCopy} className={secondaryButton}>
                  <Copy className="size-4" />
                  Copy Flex
                </button>
                <button type="button" onClick={handleReset} className={secondaryButton}>
                  <RotateCcw className="size-4" />
                  Retake Quiz
                </button>
              </IdCard>
            </div>
          )}
        </div>
      </main>

      <footer className="relative pb-6 text-center font-mono text-[10px] uppercase tracking-[0.25em] text-white/30">
        Runs 100% in your browser · No data leaves this tab
      </footer>

      <Toast toast={toast} />
    </div>
  )
}
