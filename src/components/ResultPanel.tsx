'use client'

import { ScoreResult } from '@/lib/types'
import ScoreBox from './ScoreBox'
import styles from './ResultPanel.module.css'

interface Props {
  reference: string
  score: ScoreResult
}

export default function ResultPanel({ reference, score }: Props) {
  const refWords = reference.split(/\s+/)

  return (
    <div className={styles.panel}>
      <h3 className={styles.sectionTitle}>Reference Sentence</h3>
      <div className={styles.wordRow}>
        {score.word_analysis.map((wa, i) => (
          <span key={i} className={`${styles.word} ${styles[wa.status]}`} title={wa.userWord ? `You said: "${wa.userWord}"` : undefined}>
            {wa.status === 'missing' ? <s>{refWords[i] ?? wa.word}</s> : refWords[i] ?? wa.word}
          </span>
        ))}
      </div>

      <div className={styles.legend}>
        <span className={`${styles.dot} ${styles.correct}`} /> Correct
        <span className={`${styles.dot} ${styles.wrong}`} /> Wrong order
        <span className={`${styles.dot} ${styles.missing}`} /> Missed
      </div>

      <div className={styles.scores}>
        <ScoreBox label="Content" value={score.content} max={3} color="accent" />
        <ScoreBox label="Accuracy" value={score.accuracy} max={5} color="accent2" />
        <ScoreBox label="Word Match" value={score.word_match_pct} max={100} suffix="%" color="green" />
      </div>

      <div className={styles.feedback}>
        <span className={styles.feedbackIcon}>💬</span>
        <p>{score.feedback}</p>
      </div>
    </div>
  )
}
