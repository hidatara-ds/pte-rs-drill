'use client'

import { Difficulty } from '@/lib/types'
import styles from './DifficultyPicker.module.css'

interface Props {
  value: Difficulty
  onChange: (d: Difficulty) => void
}

const OPTIONS: { value: Difficulty; label: string; desc: string; color: string }[] = [
  { value: 'easy', label: 'Easy', desc: 'Short, everyday sentences', color: '--green' },
  { value: 'medium', label: 'Medium', desc: 'Academic-level vocabulary', color: '--yellow' },
  { value: 'hard', label: 'Hard', desc: 'Complex, technical sentences', color: '--red' },
]

export default function DifficultyPicker({ value, onChange }: Props) {
  return (
    <div className={styles.grid}>
      {OPTIONS.map((opt) => (
        <button
          key={opt.value}
          onClick={() => onChange(opt.value)}
          className={`${styles.card} ${value === opt.value ? styles.selected : ''}`}
          style={{ '--card-color': `var(${opt.color})` } as React.CSSProperties}
        >
          <span className={styles.label}>{opt.label}</span>
          <span className={styles.desc}>{opt.desc}</span>
          {value === opt.value && <span className={styles.check}>✓</span>}
        </button>
      ))}
    </div>
  )
}
