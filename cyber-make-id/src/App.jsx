import { useCallback, useEffect, useRef, useState } from 'react'
import { AlertTriangle, ArrowLeft, ArrowRight, Check, Copy, Cpu, RotateCcw, Terminal } from 'lucide-react'
import ArchetypeLineup from './components/ArchetypeLineup'
import Dossier from './components/Dossier'
import GlitchBackdrop, { Sparkle4 } from './components/GlitchBackdrop'
import IdCard from './components/IdCard'
import PhotoPicker from './components/PhotoPicker'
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

const STAGES = ['ID', 'Quiz', 'Decrypt', 'Card']
const STAGE_INDEX = { name: 0, quiz: 1, tie: 1, decrypting: 2, result: 3 }

const LANDING_INDEX = [
  ['Name', 'Register your agent handle'],
  ['Five questions', 'No wrong answers. Mostly.'],
  ['Decrypt', 'The mainframe reads your vibe'],
  ['Your ID', 'Holo card, minted on the spot'],
  ['Flex it', 'Save the PNG, copy the flex'],
]

const focusRing = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-holo-cyan'
const primaryButton = `btn-volt inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold uppercase tracking-[0.14em] text-white ${focusRing}`

function pad2(n) {
  return String(n).padStart(2, '0')
}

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
      className={`glass fixed bottom-6 left-1/2 z-50 flex max-w-[calc(100vw-2rem)] animate-toast items-center gap-2 rounded-full px-4 py-2.5 font-mono text-xs font-semibold shadow-2xl ${
        isError ? 'text-rose-200 ring-1 ring-rose-400/50' : 'text-holo-cyan ring-1 ring-holo-cyan/40'
      }`}
    >
      {isError ? <AlertTriangle className="size-4 shrink-0" /> : <Check className="size-4 shrink-0" />}
      {toast.message}
    </div>
  )
}

function WindowDots({ label }) {
  return (
    <div className="flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.25em] text-white/45">
      <span className="flex gap-1.5" aria-hidden="true">
        <span className="size-1.5 rounded-full bg-white/80" />
        <span className="size-1.5 rounded-full bg-white/50" />
        <span className="size-1.5 rounded-full ring-1 ring-white/50" />
      </span>
      <span className="truncate">{label}</span>
    </div>
  )
}

function TopBar({ stage }) {
  return (
    <header className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-5 py-5 font-mono text-[10px] font-semibold uppercase tracking-[0.25em] text-white/55 sm:px-8">
      <div className="flex min-w-0 items-center gap-2.5">
        <span className="holo animate-holo grid size-7 shrink-0 place-items-center rounded-lg text-void shadow-[0_0_18px_-4px_var(--color-holo-violet)]">
          <Cpu className="size-4" />
        </span>
        <span className="min-w-0 leading-tight">
          <span className="block truncate text-white/80">
            Make <span className="text-holo-pink">▸</span> Velocity Town Hall
          </span>
          <span className="block text-[9px] text-white/35">// Y2K.EXE v10</span>
        </span>
      </div>

      <ol className="hidden items-center gap-1 sm:flex" aria-label="Progress">
        {STAGES.map((label, index) => {
          const state = index === stage ? 'current' : index < stage ? 'done' : 'todo'
          return (
            <li
              key={label}
              aria-current={state === 'current' ? 'step' : undefined}
              className={`stage-pill flex items-center gap-1.5 rounded-full px-2.5 py-1 ${
                state === 'current' ? 'is-current text-white' : state === 'done' ? 'text-holo-cyan/80' : 'text-white/30'
              }`}
            >
              <span className={state === 'current' ? 'holo-text animate-holo' : ''}>{pad2(index + 1)}</span>
              <span>{label}</span>
            </li>
          )
        })}
      </ol>

      <span className="hidden shrink-0 text-white/40 md:inline">2017 — 2027</span>
    </header>
  )
}

function NameStep({ name, setName, photo, setPhoto, onSubmit, onError }) {
  const trimmed = name.trim()
  return (
    <div className="relative mx-auto w-full max-w-5xl">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 font-mono text-[10px] font-semibold uppercase tracking-[0.28em] text-white/45">
        <span>
          Design System <span className="text-holo-cyan">//</span> Squad Persona Generator v2.7
        </span>
        <span className="text-white/30">// Y2K Aesthetic</span>
      </div>

      <h1 aria-label="Cyber Make ID" className="landing-title relative mt-4 font-black uppercase leading-[0.86] tracking-[-0.04em]">
        <span className="glitch block" data-text="Cyber">
          <span className="chrome-text">Cyber</span>
        </span>
        <span className="glitch block" data-text="Make ID">
          <span className="holo-text animate-holo">Make</span> <span className="chrome-text">ID</span>
        </span>
        <Sparkle4
          size={56}
          className="landing-star absolute -top-2 right-[4%] animate-twinkle text-white sm:right-[12%]"
        />
      </h1>

      <p className="mt-5 max-w-lg text-base leading-relaxed text-white/60">
        Five questions. One cyberpunk archetype. An official, screenshot-worthy ID for Make&rsquo;s 10th year.
      </p>

      <div className="mt-10 grid gap-6 lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-8">
        <form
          className="glass relative rounded-2xl p-5 sm:p-7"
          onSubmit={(event) => {
            event.preventDefault()
            if (trimmed) onSubmit()
          }}
        >
          <div className="flex items-center justify-between gap-3">
            <WindowDots label="Agent_Registration.exe" />
            <span className="font-mono text-[10px] text-white/30">[01/05]</span>
          </div>

          <label
            htmlFor="agent-name"
            className="mt-6 block font-mono text-[11px] font-semibold uppercase tracking-[0.25em] text-white/55"
          >
            Agent name
          </label>
          <div className="relative mt-2">
            <Terminal className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-holo-cyan/70" />
            <input
              id="agent-name"
              type="text"
              autoFocus
              autoComplete="name"
              maxLength={NAME_MAX}
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="e.g. Alex Tan"
              aria-describedby="agent-name-count"
              className="name-input w-full rounded-xl py-3.5 pl-11 pr-16 font-mono text-base text-white outline-none placeholder:text-white/25"
            />
            <span
              id="agent-name-count"
              className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 font-mono text-[10px] tabular-nums text-white/35"
            >
              {name.length}/{NAME_MAX}
            </span>
          </div>

          <div className="mt-6 border-t border-white/10 pt-6">
            <PhotoPicker photo={photo} onChange={setPhoto} onError={onError} />
          </div>

          <button type="submit" disabled={!trimmed} className={`${primaryButton} mt-7 w-full`}>
            Jack in
            <ArrowRight className="size-4" />
          </button>
        </form>

        <ol className="index-rail grid grid-cols-1 content-start sm:grid-cols-5 lg:grid-cols-1" aria-label="What happens next">
          {LANDING_INDEX.map(([title, blurb], index) => (
            <li key={title} className="index-rail-item flex items-start gap-3 py-3 sm:block lg:flex lg:py-3.5">
              <span className="holo-text animate-holo font-mono text-2xl font-light leading-none tabular-nums">
                {pad2(index + 1)}
              </span>
              <span className="block min-w-0 sm:mt-2 lg:mt-0">
                <span className="block font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-white/85">
                  {title}
                </span>
                <span className="mt-0.5 block text-xs leading-snug text-white/40">{blurb}</span>
              </span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}

function QuizStep({ questions, questionIndex, answers, onAnswer, onBack, locked }) {
  const question = questions[questionIndex]
  const selected = answers[questionIndex]
  const filled = questionIndex + (selected ? 1 : 0)

  return (
    <div className="glass relative mx-auto w-full max-w-2xl rounded-2xl p-5 sm:p-8">
      <div className="flex items-center justify-between font-mono text-[11px] font-semibold uppercase tracking-[0.25em] text-white/50">
        <button
          type="button"
          onClick={onBack}
          className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md px-1 py-0.5 transition hover:text-white ${focusRing}`}
        >
          <ArrowLeft className="size-3.5" />
          Back
        </button>
        <span>
          Q <span className="text-holo-cyan">{pad2(questionIndex + 1)}</span> / {pad2(questions.length)}
        </span>
      </div>

      <div
        className="mt-4 flex gap-1.5"
        role="progressbar"
        aria-label="Quiz progress"
        aria-valuemin={0}
        aria-valuemax={questions.length}
        aria-valuenow={filled}
      >
        {questions.map((q, index) => (
          <span
            key={q.prompt}
            className={`h-1.5 flex-1 rounded-[2px] transition-colors duration-300 ${
              index < filled
                ? 'holo animate-holo shadow-[0_0_10px_-1px_var(--color-holo-violet)]'
                : index === questionIndex
                  ? 'bg-white/25'
                  : 'bg-white/[0.08]'
            }`}
          />
        ))}
      </div>

      <h2 className="mt-8 text-[1.75rem] font-black leading-[1.08] tracking-tight text-white sm:text-4xl">
        {question.prompt}
      </h2>

      <div className="mt-7 grid gap-3" role="radiogroup" aria-label={question.prompt}>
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
              className={`option-row group flex w-full cursor-pointer items-center gap-4 rounded-xl px-4 py-4 text-left disabled:cursor-default ${focusRing}`}
            >
              <span
                className={`option-key shrink-0 rounded-md px-1.5 py-1 font-mono text-xs font-bold tracking-wider transition ${
                  isSelected ? 'bg-volt text-white' : 'text-white/55 group-hover:text-white'
                }`}
              >
                [{OPTION_KEYS[index]}]
              </span>
              <span className={`text-[15px] font-medium leading-snug ${isSelected ? 'text-white' : 'text-white/80'}`}>
                {option.label}
              </span>
            </button>
          )
        })}
      </div>
      <p className="mt-6 hidden font-mono text-[10px] uppercase tracking-[0.25em] text-white/30 sm:block">
        Tip: press A–D or 1–4
      </p>
    </div>
  )
}

function DecryptStep({ name }) {
  return (
    <div className="glass relative mx-auto w-full max-w-lg overflow-hidden rounded-2xl p-5 font-mono text-sm sm:p-7">
      <div aria-hidden="true" className="data-lines pointer-events-none absolute inset-0 opacity-60" />
      <div className="relative">
        <WindowDots label="Sys_Decrypt.exe" />
        <h2 aria-label="Decrypting" className="glitch mt-5 text-4xl font-black uppercase tracking-tight sm:text-5xl" data-text="Decrypting">
          <span className="chrome-text">Decrypting</span>
        </h2>
        <p className="mt-2 truncate text-[11px] uppercase tracking-[0.25em] text-white/45">
          Persona: <span className="text-holo-cyan">{name}</span>
        </p>
        <ul className="mt-6 space-y-2.5" role="status" aria-live="polite">
          {DECRYPT_LINES.map((line, index) => (
            <li
              key={line}
              className="flex animate-line items-center gap-2 text-[13px] text-white/75"
              style={{ animationDelay: `${index * 320}ms` }}
            >
              <span className="text-holo-pink">&gt;</span>
              <span className="min-w-0 truncate">{line}</span>
              <Check className="ml-auto size-3.5 shrink-0 text-marker" />
            </li>
          ))}
        </ul>
        <div className="mt-7 h-1.5 overflow-hidden rounded-[2px] bg-white/10">
          <div
            className="holo h-full w-full origin-left rounded-[2px] shadow-[0_0_14px_var(--color-holo-violet)]"
            style={{ animation: `fill ${DECRYPT_DURATION_MS - 100}ms ease-in-out both, holo-shift 3s linear infinite` }}
          />
        </div>
      </div>
    </div>
  )
}

export default function App() {
  const [step, setStep] = useState('name')
  const [name, setName] = useState('')
  const [photo, setPhoto] = useState(null)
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

  const showError = useCallback((message) => showToast(message, 'error'), [showToast])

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
        photo,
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
    [name, photo],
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
      if (event.repeat || event.metaKey || event.ctrlKey || event.altKey) return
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
    setPhoto(null)
    setAnswers(Array(QUESTIONS.length).fill(null))
    setQuestionIndex(0)
    setLocked(false)
    setTie(null)
    setResult(null)
    setStep('name')
  }

  const secondaryButton = `glass inline-flex min-w-[9.5rem] flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl px-4 py-3 font-mono text-xs font-bold uppercase tracking-[0.16em] text-white transition hover:border-holo-cyan/50 hover:bg-white/[0.1] hover:shadow-[0_0_24px_-8px_var(--color-holo-cyan)] active:scale-[0.98] ${focusRing}`

  return (
    <div className="relative flex min-h-dvh flex-col overflow-x-clip bg-void text-white">
      <GlitchBackdrop />

      <TopBar stage={STAGE_INDEX[step] ?? 0} />

      <main className="relative z-10 flex flex-1 items-center px-5 pb-16 pt-6 sm:px-8">
        <div key={step === 'quiz' ? `quiz-${questionIndex}` : step} className="w-full animate-enter">
          {step === 'name' && (
            <NameStep
              name={name}
              setName={setName}
              photo={photo}
              setPhoto={setPhoto}
              onSubmit={startQuiz}
              onError={showError}
            />
          )}

          {step === 'quiz' && (
            <QuizStep
              questions={questions}
              questionIndex={questionIndex}
              answers={answers}
              onAnswer={handleAnswer}
              onBack={handleBack}
              locked={locked}
            />
          )}

          {step === 'tie' && tie && (
            <TieBreaker
              name={name.trim()}
              options={tie.map((id) => ARCHETYPES[id])}
              onChoose={(id) => finalize(answers, id)}
            />
          )}

          {step === 'decrypting' && result && <DecryptStep name={result.name} />}

          {step === 'result' && result && (
            <div className="mx-auto flex w-full max-w-5xl flex-col gap-14">
              <div className="flex flex-col items-center gap-10 lg:flex-row lg:items-start lg:justify-center lg:gap-12">
                <div className="order-2 w-full max-w-md text-center lg:order-1 lg:pt-8 lg:text-left">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.3em] text-white/45">
                    <span className="text-holo-cyan">//</span> Identity minted
                  </p>
                  <h1
                    aria-label={`You are ${result.archetype.name}.`}
                    className="mt-3 text-4xl font-black leading-[1.02] tracking-tight sm:text-5xl"
                  >
                    <span className="chrome-text">You are</span>{' '}
                    <span
                      className="glitch inline-block"
                      data-text={result.archetype.name}
                      style={{ color: result.archetype.accent, textShadow: `0 0 24px ${result.archetype.accent}66` }}
                    >
                      {result.archetype.name}
                    </span>
                    <span className="chrome-text">.</span>
                  </h1>
                  <p className="mt-4 text-white/60">
                    Flip between <strong className="text-white">Office</strong> and{' '}
                    <strong className="text-white">Overdrive</strong> on the card, then save it or copy your flex.
                  </p>
                  <div className="mt-8 text-left">
                    <Dossier
                      primary={result.archetype}
                      streak={result.streak}
                      counts={result.counts}
                      blendLabel={result.blend}
                      archetypes={ARCHETYPES}
                    />
                  </div>
                </div>

                <div className="order-1 w-full max-w-[480px] lg:sticky lg:top-6 lg:order-2">
                  <IdCard
                    name={result.name}
                    photo={result.photo}
                    archetype={result.archetype}
                    streak={result.streak}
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
              </div>

              <ArchetypeLineup
                archetypes={ARCHETYPES}
                primaryId={result.archetype.id}
                streakId={result.streak?.id ?? null}
              />
            </div>
          )}
        </div>
      </main>

      <footer className="relative z-10 mx-auto flex w-full max-w-6xl flex-wrap items-center justify-center gap-x-4 gap-y-1 px-5 pb-6 font-mono text-[10px] uppercase tracking-[0.25em] text-white/35 sm:justify-between sm:px-8">
        <span className="inline-flex items-center gap-2">
          <Sparkle4 size={10} className="text-holo-cyan/70" />
          Runs 100% in your browser · No data leaves this tab
        </span>
        <span className="hidden text-white/25 sm:inline">// Built for velocity. Designed for 2027.</span>
      </footer>

      <Toast toast={toast} />
    </div>
  )
}
