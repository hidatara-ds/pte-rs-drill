'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { SessionResult, SentenceResult } from '@/lib/types'
import { loadHistory } from '@/lib/storage'
import ScoreBox from '@/components/ScoreBox'
import styles from './page.module.css'

export default function SummaryPage() {
  const router = useRouter()
  const [session, setSession] = useState<SessionResult | null>(null)

  useEffect(() => {
    const history = loadHistory()
    if (history.length > 0) {
      setSession(history[0])
    } else {
      router.replace('/')
    }
  }, [router])

  if (!session) return null

  const avgContent = (session.results.reduce((s, r) => s + r.score.content, 0) / session.results.length).toFixed(1)
  const avgAccuracy = (session.results.reduce((s, r) => s + r.score.accuracy, 0) / session.results.length).toFixed(1)

  const ratingLabel = session.overallPct >= 90 ? '🏆 Excellent' : session.overallPct >= 70 ? '👍 Good' : session.overallPct >= 50 ? '📈 Fair' : '📚 Keep Practising'

  return (
    <div className={styles.page}>
      <div className={styles.hero}>
        <div className={styles.ratingBadge}>{ratingLabel}</div>
        <h1 className={styles.title}>Session Complete!</h1>

        <div className={styles.overallScore}>
          <span className={styles.overallPct} style={{ color: session.overallPct >= 70 ? 'var(--green)' : session.overallPct >= 50 ? 'var(--yellow)' : 'var(--red)' }}>
            {session.overallPct}%
          </span>
          <span className={styles.overallLabel}>Overall Word Match</span>
        </div>

        <div className={styles.metaRow}>
          <span>{session.sentenceCount} sentences</span>
          <span className={styles.sep}>·</span>
          <span style={{ textTransform: 'capitalize' }}>{session.difficulty}</span>
          <span className={styles.sep}>·</span>
          <span>{new Date(session.date).toLocaleDateString()}</span>
        </div>
      </div>

      <div className={styles.avgScores}>
        <ScoreBox label="Avg Content" value={parseFloat(avgContent)} max={3} color="accent" />
        <ScoreBox label="Avg Accuracy" value={parseFloat(avgAccuracy)} max={5} color="accent2" />
        <ScoreBox label="Word Match" value={session.overallPct} max={100} suffix="%" color="green" />
      </div>

      <h2 className={styles.sectionTitle}>Per-Sentence Breakdown</h2>

      <div className={styles.sentenceList}>
        {session.results.map((r: SentenceResult, i: number) => (
          <div key={i} className={styles.sentenceCard}>
            <div className={styles.sentenceHeader}>
              <span className={styles.sentenceNum}>#{i + 1}</span>
              <span className={styles.matchPct} style={{
                color: r.score.word_match_pct >= 70 ? 'var(--green)' : r.score.word_match_pct >= 40 ? 'var(--yellow)' : 'var(--red)'
              }}>
                {r.score.word_match_pct}% match
              </span>
            </div>
            <p className={styles.refText}>{r.sentence.text}</p>
            {r.userAnswer && (
              <p className={styles.userText}>
                <span className={styles.youLabel}>You:</span> {r.userAnswer}
              </p>
            )}
            <p className={styles.feedbackText}>{r.score.feedback}</p>
          </div>
        ))}
      </div>

      <div className={styles.actions}>
        <button className={styles.btnPrimary} onClick={() => router.push('/')}>
          New Session
        </button>
        <button
          className={styles.btnSecondary}
          onClick={() => {
            const { sentences, difficulty } = session.results.reduce(
              (acc, r) => ({ sentences: session.sentenceCount, difficulty: session.difficulty }),
              { sentences: 0, difficulty: '' }
            )
            router.push('/')
          }}
        >
          Same Difficulty
        </button>
        <Link href="/history" className={styles.btnGhost}>
          View Full History
        </Link>
      </div>
    </div>
  )
}
