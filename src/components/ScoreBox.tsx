'use client'

import styles from './ScoreBox.module.css'

type ColorKey = 'accent' | 'accent2' | 'green' | 'yellow' | 'red'

interface Props {
  label: string
  value: number
  max: number
  color?: ColorKey
  suffix?: string
}

export default function ScoreBox({ label, value, max, color = 'accent', suffix = '' }: Props) {
  const pct = Math.min((value / max) * 100, 100)

  return (
    <div className={styles.box}>
      <span className={styles.label}>{label}</span>
      <span className={styles.value} style={{ color: `var(--${color})` }}>
        {value}{suffix}
        <small>/{max}{suffix}</small>
      </span>
      <div className={styles.track}>
        <div
          className={styles.fill}
          style={{ width: `${pct}%`, background: `var(--${color})` }}
        />
      </div>
    </div>
  )
}
