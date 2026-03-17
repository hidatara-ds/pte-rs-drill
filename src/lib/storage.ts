import { Settings, SessionResult, Sentence, Difficulty } from './types'

const KEYS = {
  settings: 'pte_settings',
  history: 'pte_history',
  customSentences: 'pte_custom_sentences',
  session: 'pte_current_session',
}

const DEFAULT_SETTINGS: Settings = {
  openRouterApiKey: '',
  openRouterModel: 'openai/gpt-4o-mini',
  defaultDifficulty: 'medium',
  defaultCount: 8,
}

function isBrowser(): boolean {
  return typeof window !== 'undefined'
}

function read<T>(key: string, fallback: T): T {
  if (!isBrowser()) return fallback
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return fallback
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

function write<T>(key: string, value: T): void {
  if (!isBrowser()) return
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // storage quota exceeded
  }
}

// ── Settings ─────────────────────────────────────────────────────────────────

export function loadSettings(): Settings {
  return { ...DEFAULT_SETTINGS, ...read<Partial<Settings>>(KEYS.settings, {}) }
}

export function saveSettings(settings: Settings): void {
  write(KEYS.settings, settings)
}

// ── Session History ───────────────────────────────────────────────────────────

export function loadHistory(): SessionResult[] {
  return read<SessionResult[]>(KEYS.history, [])
}

export function appendSession(session: SessionResult): void {
  const history = loadHistory()
  history.unshift(session)
  write(KEYS.history, history.slice(0, 50)) // keep max 50
}

export function clearHistory(): void {
  write(KEYS.history, [])
}

// ── Custom Sentences ──────────────────────────────────────────────────────────

export function loadCustomSentences(difficulty: Difficulty): Sentence[] {
  const all = read<Record<Difficulty, Sentence[]>>(KEYS.customSentences, {
    easy: [],
    medium: [],
    hard: [],
  })
  return all[difficulty] ?? []
}

export function saveCustomSentences(difficulty: Difficulty, sentences: Sentence[]): void {
  const all = read<Record<Difficulty, Sentence[]>>(KEYS.customSentences, {
    easy: [],
    medium: [],
    hard: [],
  })
  all[difficulty] = sentences
  write(KEYS.customSentences, all)
}

export function addCustomSentence(sentence: Sentence): void {
  const sentences = loadCustomSentences(sentence.difficulty)
  sentences.push({ ...sentence, isCustom: true })
  saveCustomSentences(sentence.difficulty, sentences)
}

export function deleteCustomSentence(id: string, difficulty: Difficulty): void {
  const sentences = loadCustomSentences(difficulty).filter((s) => s.id !== id)
  saveCustomSentences(difficulty, sentences)
}

// ── Current Session (in-progress) ────────────────────────────────────────────

export function saveCurrentSession(data: unknown): void {
  write(KEYS.session, data)
}

export function loadCurrentSession<T>(fallback: T): T {
  return read<T>(KEYS.session, fallback)
}

export function clearCurrentSession(): void {
  if (isBrowser()) localStorage.removeItem(KEYS.session)
}
