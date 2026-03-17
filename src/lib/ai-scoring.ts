import { ScoreResult } from './types'
import { scoreLCS } from './scoring'
import { loadSettings } from './storage'

const OPENROUTER_URL = 'https://openrouter.ai/api/v1/chat/completions'

const SYSTEM_PROMPT = `You are a PTE Academic scoring assistant. 
Score the student's spoken response against the reference sentence.
Return ONLY a valid JSON object with exactly these keys:
{
  "content": <integer 0-3>,
  "accuracy": <integer 0-5>,
  "word_match_pct": <integer 0-100>,
  "feedback": <string, 1–2 sentences>,
  "word_analysis": [
    { "word": "<reference word>", "status": "<correct|wrong|missing>", "userWord": "<optional>" }
  ]
}
No extra text, no markdown fences.`

function buildUserPrompt(reference: string, userAnswer: string): string {
  return `Reference sentence: "${reference}"
Student response: "${userAnswer}"

Scoring rubric:
- content (0–3): 3 = ≥90% words correct in order, 2 = ≥50%, 1 = ≥20%, 0 = < 20%
- accuracy (0–5): 5 = no errors, 4 = ≤2 errors, 3 = ≤4, 2 = ≤6, 1 = some effort, 0 = blank
- word_match_pct: percentage of reference words reproduced correctly
- word_analysis: one entry per reference word with status correct/wrong/missing`
}

export async function scoreWithAI(reference: string, userAnswer: string): Promise<ScoreResult> {
  const settings = loadSettings()

  if (!settings.openRouterApiKey) {
    return scoreLCS(reference, userAnswer)
  }

  try {
    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 10000)

    const response = await fetch(OPENROUTER_URL, {
      method: 'POST',
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${settings.openRouterApiKey}`,
        'HTTP-Referer': 'https://pte-rs-drill.vercel.app',
        'X-Title': 'PTE Repeat Sentence Drill',
      },
      body: JSON.stringify({
        model: settings.openRouterModel,
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          { role: 'user', content: buildUserPrompt(reference, userAnswer) },
        ],
        temperature: 0,
        max_tokens: 600,
      }),
    })

    clearTimeout(timeout)

    if (!response.ok) {
      throw new Error(`OpenRouter error: ${response.status}`)
    }

    const data = await response.json()
    const text: string = data?.choices?.[0]?.message?.content ?? ''

    // Strip potential markdown fences
    const cleaned = text.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim()
    const parsed = JSON.parse(cleaned) as ScoreResult

    // Validate shape
    if (
      typeof parsed.content === 'number' &&
      typeof parsed.accuracy === 'number' &&
      Array.isArray(parsed.word_analysis)
    ) {
      return parsed
    }
    throw new Error('Invalid AI response shape')
  } catch {
    // Fallback to LCS on any failure
    return scoreLCS(reference, userAnswer)
  }
}
