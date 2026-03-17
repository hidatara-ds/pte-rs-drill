// ── TTS with chunked speech and inter-chunk pauses ───────────────────────────

const CHUNK_PAUSE_MS = 120

/** Split sentence at commas, semicolons, and common conjunctions */
function splitIntoChunks(text: string): string[] {
  // Split on comma, semicolon, colon
  const rawChunks = text.split(/(?<=[,;:])/)
  const chunks: string[] = []

  for (const chunk of rawChunks) {
    // Further split on conjunctions at word boundaries if chunk is long (>8 words)
    const words = chunk.trim().split(/\s+/)
    if (words.length > 8) {
      const conjunctionRegex = /\b(and|but|because|although|however|therefore|which|that|while|whereas)\b/i
      const parts = chunk.split(conjunctionRegex)
      // Merge conjunction back
      for (let i = 0; i < parts.length; i += 2) {
        const conjunction = parts[i + 1] ?? ''
        const part = (parts[i] + (conjunction ? ' ' + conjunction : '')).trim()
        if (part) chunks.push(part)
      }
    } else {
      if (chunk.trim()) chunks.push(chunk.trim())
    }
  }

  return chunks.length > 0 ? chunks : [text]
}

function speakChunk(text: string, rate: number, pitch: number, volume: number): Promise<void> {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !window.speechSynthesis) {
      reject(new Error('Web Speech API not available'))
      return
    }
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.rate = rate
    utterance.pitch = pitch
    utterance.volume = volume
    utterance.lang = 'en-AU'

    // Prefer an English voice if available
    const voices = window.speechSynthesis.getVoices()
    const engVoice =
      voices.find((v) => v.lang.startsWith('en-AU')) ??
      voices.find((v) => v.lang.startsWith('en-GB')) ??
      voices.find((v) => v.lang.startsWith('en'))
    if (engVoice) utterance.voice = engVoice

    utterance.onend = () => resolve()
    utterance.onerror = (e) => reject(e)
    window.speechSynthesis.speak(utterance)
  })
}

function wait(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

export interface TTSOptions {
  rate?: number
  pitch?: number
  volume?: number
  onStart?: () => void
  onEnd?: () => void
}

let currentCancel: (() => void) | null = null

export function cancelTTS(): void {
  if (typeof window !== 'undefined') {
    window.speechSynthesis.cancel()
  }
  if (currentCancel) {
    currentCancel()
    currentCancel = null
  }
}

export async function speakSentence(text: string, options: TTSOptions = {}): Promise<void> {
  if (typeof window === 'undefined' || !window.speechSynthesis) return

  const { rate = 0.9, pitch = 1.0, volume = 1.0, onStart, onEnd } = options

  // Cancel any ongoing speech
  cancelTTS()

  let cancelled = false
  currentCancel = () => {
    cancelled = true
  }

  // Ensure voices are loaded
  if (window.speechSynthesis.getVoices().length === 0) {
    await new Promise<void>((resolve) => {
      window.speechSynthesis.onvoiceschanged = () => resolve()
      setTimeout(resolve, 500) // timeout fallback
    })
  }

  const chunks = splitIntoChunks(text)

  onStart?.()

  for (let i = 0; i < chunks.length; i++) {
    if (cancelled) break
    await speakChunk(chunks[i], rate, pitch, volume)
    if (i < chunks.length - 1 && !cancelled) {
      await wait(CHUNK_PAUSE_MS)
    }
  }

  currentCancel = null
  if (!cancelled) onEnd?.()
}
