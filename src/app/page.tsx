'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import DifficultyPicker from '@/components/DifficultyPicker'
import { Difficulty } from '@/lib/types'
import { loadSettings, saveCurrentSession } from '@/lib/storage'
import { pickSentences } from '@/lib/sentences'
import styles from './page.module.css'

const COUNT_OPTIONS = [5, 8, 10, 15]

export default function HomePage() {
  const router = useRouter()
  const [difficulty, setDifficulty] = useState<Difficulty>('medium')
  const [count, setCount] = useState(8)

  useEffect(() => {
    const s = loadSettings()
    setDifficulty(s.defaultDifficulty)
    setCount(s.defaultCount)
  }, [])

  const startDrill = () => {
    const sentences = pickSentences(difficulty, count)
    saveCurrentSession({ sentences, difficulty, index: 0, results: [] })
    router.push('/practice')
  }

  return (
    <div className={styles.page}>
      <div className={styles.hero}>
        <div className={styles.badge}>PTE Academic</div>
        <h1 className={styles.title}>
          Repeat Sentence
          <span className={styles.titleAccent}> Drill</span>
        </h1>
        <p className={styles.subtitle}>
          Listen carefully and repeat the sentence exactly as you hear it.
          Improve your accuracy with instant AI-powered feedback.
        </p>
      </div>

      <section className={styles.section}>
        <h2 className={styles.sectionLabel}>Select Difficulty</h2>
        <DifficultyPicker value={difficulty} onChange={setDifficulty} />
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionLabel}>Number of Sentences</h2>
        <div className={styles.countGrid}>
          {COUNT_OPTIONS.map((n) => (
            <button
              key={n}
              className={`${styles.countBtn} ${count === n ? styles.countActive : ''}`}
              onClick={() => setCount(n)}
            >
              {n}
            </button>
          ))}
        </div>
      </section>

      <button className={styles.startBtn} onClick={startDrill}>
        <span>Start Drill</span>
        <span className={styles.arrow}>→</span>
      </button>

      <div className={styles.tips}>
        <h3 className={styles.tipsTitle}>💡 Quick Tips</h3>
        <ul className={styles.tipsList}>
          <li>Focus on the <strong>meaning</strong> of the sentence, not just individual words</li>
          <li>Use <strong>Space</strong> shortcut to play / replay audio during practice</li>
          <li>Press <strong>Enter</strong> in the answer box to submit quickly</li>
          <li>Your answer field activates as soon as audio begins playing</li>
        </ul>
      </div>
    </div>
  )
}
