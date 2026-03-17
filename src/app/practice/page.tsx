'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import AudioZone from '@/components/AudioZone'
import ResultPanel from '@/components/ResultPanel'
import { Sentence, SentenceResult, SessionResult } from '@/lib/types'
import { loadCurrentSession, clearCurrentSession, appendSession } from '@/lib/storage'
import { scoreWithAI } from '@/lib/ai-scoring'
import styles from './page.module.css'

interface SessionState {
  sentences: Sentence[]
  difficulty: string
  index: number
  results: SentenceResult[]
}

export default function PracticePage() {
  const router = useRouter()
  const [session, setSession] = useState<SessionState | null>(null)
  const [answer, setAnswer] = useState('')
  const [isAnswerActive, setIsAnswerActive] = useState(false)
  const [result, setResult] = useState<SentenceResult | null>(null)
  const [isScoring, setIsScoring] = useState(false)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    const s = loadCurrentSession<SessionState | null>(null)
    if (!s || !s.sentences?.length) {
      router.replace('/')
      return
    }
    setSession(s)
  }, [router])

  // Space bar → replay audio when no result shown
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.code === 'Space' && !result && document.activeElement !== textareaRef.current) {
        e.preventDefault()
        document.getElementById('audio-play-btn')?.click()
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [result])

  const handleAudioStart = useCallback(() => {
    setIsAnswerActive(true)
    setTimeout(() => textareaRef.current?.focus(), 100)
  }, [])

  const submitAnswer = useCallback(async () => {
    if (!session || result || isScoring) return
    const current = session.sentences[session.index]
    setIsScoring(true)

    const score = await scoreWithAI(current.text, answer.trim())
    const sentenceResult: SentenceResult = {
      sentence: current,
      userAnswer: answer.trim(),
      score,
      timestamp: Date.now(),
    }

    setResult(sentenceResult)
    setIsScoring(false)
  }, [session, result, isScoring, answer])

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      submitAnswer()
    }
  }

  const handleNext = useCallback(() => {
    if (!session || !result) return
    const newResults = [...session.results, result]
    const nextIndex = session.index + 1

    if (nextIndex >= session.sentences.length) {
      // Session complete
      const overallPct = Math.round(
        newResults.reduce((sum, r) => sum + (r.score.word_match_pct), 0) / newResults.length
      )
      const sessionResult: SessionResult = {
        id: Date.now().toString(),
        date: Date.now(),
        difficulty: session.difficulty as SessionResult['difficulty'],
        sentenceCount: session.sentences.length,
        results: newResults,
        overallPct,
      }
      appendSession(sessionResult)
      clearCurrentSession()
      router.push('/summary')
    } else {
      const updated = { ...session, index: nextIndex, results: newResults }
      setSession(updated)
      setResult(null)
      setAnswer('')
      setIsAnswerActive(false)
    }
  }, [session, result, router])

  if (!session) return null

  const current = session.sentences[session.index]
  const progress = ((session.index) / session.sentences.length) * 100

  return (
    <div className={styles.page}>
      {/* Progress bar */}
      <div className={styles.progressBar}>
        <div className={styles.progressFill} style={{ width: `${progress}%` }} />
      </div>

      {/* Header */}
      <div className={styles.header}>
        <span className={styles.questionLabel}>
          Question {session.index + 1} / {session.sentences.length}
        </span>
        <span className={styles.diffBadge}>{session.difficulty}</span>
      </div>

      {/* Audio Zone */}
      <AudioZone
        text={current.text}
        onStart={handleAudioStart}
        autoPlay
      />

      {/* Answer textarea */}
      <div className={styles.answerSection}>
        <label htmlFor="answer-input" className={styles.answerLabel}>
          Your Answer
          {isAnswerActive && !result && (
            <span className={styles.activePill}>● Active</span>
          )}
        </label>
        <textarea
          id="answer-input"
          ref={textareaRef}
          className={`${styles.textarea} ${isAnswerActive ? styles.textareaActive : ''}`}
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={isAnswerActive ? 'Type what you heard…  (Enter to submit)' : 'Play the sentence first…'}
          disabled={!isAnswerActive || !!result}
          rows={3}
        />
        {isAnswerActive && !result && (
          <button
            className={styles.submitBtn}
            onClick={submitAnswer}
            disabled={isScoring}
          >
            {isScoring ? 'Scoring…' : 'Submit Answer'}
          </button>
        )}
      </div>

      {/* Result */}
      {result && (
        <div className={styles.resultArea}>
          <ResultPanel reference={current.text} score={result.score} />
          <button className={styles.nextBtn} onClick={handleNext} autoFocus>
            {session.index + 1 >= session.sentences.length ? '🏁 See Summary' : 'Next Sentence →'}
          </button>
        </div>
      )}
    </div>
  )
}
