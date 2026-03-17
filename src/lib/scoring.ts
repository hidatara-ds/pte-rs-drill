import { ScoreResult, WordAnalysis } from './types'

// ── Normalization ─────────────────────────────────────────────────────────────

function normalizeWord(word: string): string {
  return word.toLowerCase().replace(/[^a-z0-9']/g, '')
}

function tokenize(text: string): string[] {
  return text.split(/\s+/).map(normalizeWord).filter(Boolean)
}

// ── LCS (Longest Common Subsequence) ─────────────────────────────────────────

function lcs(a: string[], b: string[]): number {
  const m = a.length
  const n = b.length
  const dp: number[][] = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0))
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      dp[i][j] = a[i - 1] === b[j - 1] ? dp[i - 1][j - 1] + 1 : Math.max(dp[i - 1][j], dp[i][j - 1])
    }
  }
  return dp[m][n]
}

/**
 * Backtrack through the DP table to find whether each reference word was matched.
 */
function lcsAlignment(ref: string[], user: string[]): boolean[] {
  const m = ref.length
  const n = user.length
  const dp: number[][] = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0))
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      dp[i][j] = ref[i - 1] === user[j - 1] ? dp[i - 1][j - 1] + 1 : Math.max(dp[i - 1][j], dp[i][j - 1])
    }
  }
  // Backtrack
  const matched = new Array(m).fill(false)
  let i = m, j = n
  while (i > 0 && j > 0) {
    if (ref[i - 1] === user[j - 1]) {
      matched[i - 1] = true
      i--
      j--
    } else if (dp[i - 1][j] > dp[i][j - 1]) {
      i--
    } else {
      j--
    }
  }
  return matched
}

// ── Content Score (0–3) ───────────────────────────────────────────────────────

function contentScore(matchPct: number): number {
  if (matchPct >= 90) return 3
  if (matchPct >= 50) return 2
  if (matchPct >= 20) return 1
  return 0
}

// ── Accuracy Score (0–5) ──────────────────────────────────────────────────────

function accuracyScore(refWords: string[], userWords: string[], lcsLen: number): number {
  if (userWords.length === 0) return 0
  const errors = refWords.length - lcsLen
  if (errors === 0) return 5
  if (errors <= 2) return 4
  if (errors <= 4) return 3
  if (errors <= 6) return 2
  return 1
}

// ── Word Analysis ─────────────────────────────────────────────────────────────

function buildWordAnalysis(
  refWords: string[],
  userWords: string[],
  matched: boolean[]
): WordAnalysis[] {
  const userSet = new Map<string, number>()
  for (const w of userWords) {
    userSet.set(w, (userSet.get(w) ?? 0) + 1)
  }

  return refWords.map((word, i) => {
    if (matched[i]) return { word: refWords[i], status: 'correct' }
    // Check if user said the word at all (just out of order / extra)
    const count = userSet.get(word) ?? 0
    if (count > 0) {
      userSet.set(word, count - 1)
      return { word: refWords[i], status: 'wrong', userWord: word }
    }
    return { word: refWords[i], status: 'missing' }
  })
}

// ── Feedback ──────────────────────────────────────────────────────────────────

function buildFeedback(content: number, accuracy: number, matchPct: number): string {
  if (content === 3 && accuracy >= 4) return 'Excellent! Your answer closely matched the original sentence.'
  if (content >= 2 && accuracy >= 3) return 'Good effort. A few words were missed or out of order.'
  if (content >= 1) return `You captured some of the sentence (${Math.round(matchPct)}% word match). Keep practising!`
  return 'Very few words matched. Try to repeat the sentence immediately after hearing it.'
}

// ── Main scoring function ────────────────────────────────────────────────────

export function scoreLCS(reference: string, userAnswer: string): ScoreResult {
  const refWords = tokenize(reference)
  const userWords = tokenize(userAnswer)

  const lcsLen = lcs(refWords, userWords)
  const matched = lcsAlignment(refWords, userWords)
  const matchPct = refWords.length > 0 ? (lcsLen / refWords.length) * 100 : 0

  const content = contentScore(matchPct)
  const accuracy = accuracyScore(refWords, userWords, lcsLen)
  const word_analysis = buildWordAnalysis(refWords, userWords, matched)
  const feedback = buildFeedback(content, accuracy, matchPct)

  return {
    content,
    accuracy,
    word_match_pct: Math.round(matchPct),
    feedback,
    word_analysis,
  }
}
