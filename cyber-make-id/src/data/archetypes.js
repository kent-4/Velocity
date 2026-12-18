export const STATS = [
  { key: 'velocity', label: 'Velocity' },
  { key: 'crafting', label: 'Crafting' },
  { key: 'chaosControl', label: 'Chaos Control' },
  { key: 'signal', label: 'Signal Strength' },
]

export const WRAPPER_MESSAGE = 'Ten years made us. The next ten will make legends.'

const withMotto = (prefix, motto) => `${prefix} // ${motto}`

export const ARCHETYPES = {
  signal: {
    id: 'signal',
    number: '01',
    name: 'The Signal',
    code: 'SIG-01',
    motto: 'Be seen. Be bold. Make it count.',
    subroutine: withMotto('SYS.BROADCAST', 'Be seen. Be bold. Make it count.'),
    accent: '#22d3ee',
    officeAccent: '#0e7490',
    stats: { velocity: 84, crafting: 72, chaosControl: 70, signal: 98 },
    fortune:
      'In the years ahead, you will become a force impossible to ignore, turning your boldest visions into a legacy that lights the way for others.',
    profile: {
      core: "Warm, magnetic, and unapologetically big. Signal believes being seen is a form of honesty. They feel things loudly and process out loud, and they'd rather be too much than invisible. They're generous with their enthusiasm and notice when others are dimming themselves.",
      atWork:
        "They're the energy in the room. They pitch with conviction, champion the bold option, and treat every deliverable as a statement. They make people care about the work. They get restless with \"safe\" and \"fine,\" and they can bulldoze quieter voices without meaning to. They do their best work with a trusted editor who sharpens the idea without dimming it.",
      outOfWork:
        "The friend who organizes the night out, hypes everyone's wins, and turns a Tuesday into an event. They collect experiences, scenes, and people. Their social battery is high, but silence alone can feel uncomfortably flat.",
      shadow:
        'Validation-hungry, easily overstimulated, and prone to burning out after the spotlight turns off.',
      need: "An editor, and a little downtime that doesn't need an audience.",
    },
  },
  glitch: {
    id: 'glitch',
    number: '02',
    name: 'The Glitch',
    code: 'GLT-02',
    motto: 'Curious, playful, and into a hundred things at once.',
    subroutine: withMotto('SYS.ANOMALY', 'Curious, playful, and into a hundred things at once.'),
    accent: '#a3e635',
    officeAccent: '#4d7c0f',
    stats: { velocity: 88, crafting: 76, chaosControl: 58, signal: 80 },
    fortune:
      "Your curiosity will take you where no one thought to look, and you will become the unexpected mind behind tomorrow's greatest discoveries.",
    profile: {
      core: 'Curious, playful, a little chaotic, and deeply sincere under the irony. Glitch learns by diving headfirst into whatever fascinates them, then surfacing with weird, useful knowledge. They\'re soft-hearted and bond through shared obsessions. Being "cringe" holds no fear for them, because enthusiasm matters more than cool.',
      atWork:
        "The connector of unexpected dots. They pull from games, anime, music, and internet culture to find angles no one else sees. They learn tools fast, joke their way through tense meetings, and know the niche community better than the research report does. They're often mid-side-project. They can scatter, and deadlines sometimes sneak up on them.",
      outOfWork:
        'Deep in a hobby rabbit hole, whether that\'s a game, a dance, a craft, or a language. They\'re in group chats, Discords, and weekend projects. They keep unfinished things on purpose because the starting is the fun part. Friendships form around "wait, you like that too?"',
      shadow:
        'Overcommitting to too many interests, avoiding finishing, and using humor to dodge vulnerability.',
      need: 'A finisher, and permission to drop the projects that stopped being fun.',
    },
  },
  cipher: {
    id: 'cipher',
    number: '03',
    name: 'The Cipher',
    code: 'CPH-03',
    motto: 'Quiet standards. Quietly flawless.',
    subroutine: withMotto('SYS.DECRYPT', 'Quiet standards. Quietly flawless.'),
    accent: '#a78bfa',
    officeAccent: '#6d28d9',
    stats: { velocity: 66, crafting: 98, chaosControl: 92, signal: 70 },
    fortune:
      'You will become the quiet genius others turn to, building a legacy so precise that time itself cannot find a flaw.',
    profile: {
      core: "Reserved, observant, and deliberate. Cipher believes quality should speak for itself, and finds loudness faintly tiring. They have strong standards and a dry, subtle sense of humor. They're not cold. They just show care through precision and reliability instead of declarations. Once you earn their trust, you get the real warmth.",
      atWork:
        'The person whose work is already right before anyone reviews it. They notice the misaligned detail, build systems, document cleanly, and stay calm under scrutiny. They speak rarely, so when they do, people listen. They\'re a steadying force in chaotic teams. They struggle to ship "good enough," and they rarely advocate for themselves, so their contributions can go unseen.',
      outOfWork:
        "Quiet routines, curated spaces, and a few well-chosen things rather than many. They'd rather have one perfect dinner for two than a party for twenty. They enjoy mastery, whether in a skill, a craft, or a ritual. Their friendships are few and deep, and they remember the small details.",
      shadow:
        'Perfectionism, emotional guardedness, and a habit of holding back until something is "ready."',
      need: 'A nudge to ship, and someone who notices the work you never mention.',
    },
  },
  fixer: {
    id: 'fixer',
    number: '04',
    name: 'The Fixer',
    code: 'FXR-04',
    motto: "Gets things done with whatever's on hand.",
    subroutine: withMotto('SYS.PATCH', "Gets things done with whatever's on hand."),
    accent: '#ff2bd6',
    officeAccent: '#be185d',
    stats: { velocity: 97, crafting: 80, chaosControl: 86, signal: 66 },
    fortune:
      'You will become the one who makes the impossible work, turning every obstacle into the foundation of something greater.',
    profile: {
      core: "Practical, loyal, and unfussy. Fixer trusts what works over what's impressive, and shows love through action. They'll show up with a toolbox before you finish explaining the problem. Self-reliant and a bit skeptical of polish and big talk, they're also generous with what they know. They hate waste, both of materials and of time.",
      atWork:
        "The crisis-solver. When something breaks, they're calm, resourceful, and already three workarounds deep. They adapt fast, work well with constraints, and know a person for everything. They keep things moving when process fails. They tend to skip documentation and polish, and their fixes can pile up into a system only they understand.",
      outOfWork:
        "Always making, repairing, or modifying something, from a jacket to a shelf to a recipe. They prefer hands-on weekends, flea markets, and workshops over spectacle. They show up reliably for friends, often with practical help instead of speeches. They're comfortable with mess and slow to throw anything away.",
      shadow:
        'Difficulty asking for help, resistance to rest, and a tendency to patch problems instead of addressing root causes.',
      need: 'A rest day, and the habit of fixing the root cause, not just the symptom.',
    },
  },
}

export const ARCHETYPE_ORDER = ['signal', 'glitch', 'cipher', 'fixer']

export const QUESTIONS = [
  {
    id: 'kickoff',
    prompt: 'A new client kickoff is next week. How do you prepare?',
    options: [
      { label: 'Build a bold, unexpected concept and lead with the most memorable idea', archetype: 'signal' },
      {
        label:
          'Dive into references from games, music, and internet culture that your audience loves, with about ten tabs open',
        archetype: 'glitch',
      },
      {
        label: 'Research quietly, then write a clean, structured brief with every detail verified',
        archetype: 'cipher',
      },
      {
        label: 'Ask about budget, timeline, and tech constraints first so you know what can actually get built',
        archetype: 'fixer',
      },
    ],
  },
  {
    id: 'launch',
    prompt: "It's two days before launch, and a dev says a key feature can't be built as designed. What do you do?",
    options: [
      {
        label: 'Re-spec it carefully and update the docs and design files so everything stays consistent',
        archetype: 'cipher',
      },
      { label: 'Hop on a call with the dev and sketch a workaround that ships by Friday', archetype: 'fixer' },
      { label: 'Rally the team and pitch a bolder alternative that might be even better', archetype: 'signal' },
      {
        label:
          'Think of a similar problem from a game or another product, share the reference, and crack a joke to ease the tension',
        archetype: 'glitch',
      },
    ],
  },
  {
    id: 'feedback',
    prompt: 'The client\'s feedback is just "It\'s not quite there." How do you respond?',
    options: [
      { label: 'Ask for specifics, make a quick list of fixes, and turn revisions around today', archetype: 'fixer' },
      {
        label: 'Treat it like a puzzle, explore three experimental directions, and see which one sticks',
        archetype: 'glitch',
      },
      { label: 'Audit the work against the brief and your own standards to find what\'s off', archetype: 'cipher' },
      {
        label: 'Push back with conviction and present a bolder version, since it probably needs more personality',
        archetype: 'signal',
      },
    ],
  },
  {
    id: 'teammate',
    prompt: 'A teammate is overwhelmed and falling behind. How do you help?',
    options: [
      {
        label: "Call a quick huddle, hype them up, and make the team feel like they're in it together",
        archetype: 'signal',
      },
      {
        label: 'Quietly take a task off their plate and send them a clear checklist for the rest',
        archetype: 'cipher',
      },
      { label: 'Pull up a chair and start working on it alongside them', archetype: 'fixer' },
      {
        label: 'Offer to pair up and make it fun with a shared playlist, memes, or a mini challenge',
        archetype: 'glitch',
      },
    ],
  },
  {
    id: 'shipped',
    prompt: "The project just shipped and it's Friday afternoon. How do you spend the time?",
    options: [
      {
        label: 'Patch the lingering bugs, tidy up the workarounds, and leave notes for next time',
        archetype: 'fixer',
      },
      { label: 'Archive files, finalize documentation, and clean up the folder structure', archetype: 'cipher' },
      { label: 'Start prototyping a side idea that popped into your head mid-project', archetype: 'glitch' },
      { label: 'Share the launch everywhere and make sure the whole team gets celebrated', archetype: 'signal' },
    ],
  },
]

export function shuffleQuestions(questions = QUESTIONS, rng = Math.random) {
  return questions.map((question) => {
    const options = [...question.options]
    for (let i = options.length - 1; i > 0; i -= 1) {
      const j = Math.floor(rng() * (i + 1))
      ;[options[i], options[j]] = [options[j], options[i]]
    }
    return { ...question, options }
  })
}

export function scoreAnswers(answers) {
  const counts = Object.fromEntries(ARCHETYPE_ORDER.map((id) => [id, 0]))
  answers.forEach((id) => {
    if (id != null && id in counts) counts[id] += 1
  })
  const ranked = [...ARCHETYPE_ORDER].sort((a, b) => counts[b] - counts[a])
  const tie = counts[ranked[0]] === counts[ranked[1]] ? [ranked[0], ranked[1]] : null
  return { counts, ranked, tie }
}

// Ties let the person pick between their top two; a 3-2 split reads as "mostly X with a streak of Y".
export function resolveResult(answers, chosenPrimary = null) {
  const { counts, ranked, tie } = scoreAnswers(answers)
  if (tie) {
    const primaryId = tie.includes(chosenPrimary) ? chosenPrimary : tie[0]
    const streakId = tie.find((id) => id !== primaryId)
    return { primary: ARCHETYPES[primaryId], streak: ARCHETYPES[streakId], counts }
  }
  const runnerUp = ranked[1]
  return {
    primary: ARCHETYPES[ranked[0]],
    streak: counts[runnerUp] >= 2 ? ARCHETYPES[runnerUp] : null,
    counts,
  }
}

const shortName = (archetype) => archetype.name.replace(/^The /, '')

export function formatBlend({ primary, streak }) {
  if (!streak) return `Pure ${shortName(primary)}`
  return `Mostly ${shortName(primary)} with a streak of ${shortName(streak)}`
}

const SERIAL_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'

export function generateSerial() {
  const bytes = new Uint8Array(4)
  crypto.getRandomValues(bytes)
  const suffix = Array.from(bytes, (b) => SERIAL_CHARS[b % SERIAL_CHARS.length]).join('')
  return `MK-2027-${suffix}`
}

export function hashString(input) {
  let hash = 2166136261
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i)
    hash = Math.imul(hash, 16777619)
  }
  return hash >>> 0
}

// Nudges each base stat by up to ±4 (seeded) so two agents of the same archetype differ slightly.
export function personalizeStats(archetype, seed) {
  let h = hashString(seed)
  return Object.fromEntries(
    STATS.map(({ key }) => {
      h = Math.imul(h ^ (h >>> 15), 2246822507) >>> 0
      const jitter = (h % 9) - 4
      const value = Math.min(99, Math.max(1, archetype.stats[key] + jitter))
      return [key, value]
    }),
  )
}
