// ── TypeScript types for PTE Repeat Sentence Drill ────────────────────────

export type Difficulty = 'easy' | 'medium' | 'hard'

export interface Sentence {
  id: string
  text: string
  difficulty: Difficulty
  isCustom?: boolean
}

export interface WordAnalysis {
  word: string        // reference word
  status: 'correct' | 'wrong' | 'missing'
  userWord?: string   // the word the user actually said (if wrong)
}

export interface ScoreResult {
  content: number         // 0–3
  accuracy: number        // 0–5
  word_match_pct: number  // 0–100
  feedback: string
  word_analysis: WordAnalysis[]
}

export interface SentenceResult {
  sentence: Sentence
  userAnswer: string
  score: ScoreResult
  timestamp: number
}

export interface SessionResult {
  id: string
  date: number
  difficulty: Difficulty
  sentenceCount: number
  results: SentenceResult[]
  overallPct: number
}

export interface Settings {
  openRouterApiKey: string
  openRouterModel: string
  defaultDifficulty: Difficulty
  defaultCount: number
}
