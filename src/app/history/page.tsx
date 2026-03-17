'use client'

import { useEffect, useState } from 'react'
import { SessionResult } from '@/lib/types'
import { loadHistory, clearHistory } from '@/lib/storage'
import Toast from '@/components/Toast'
import styles from './page.module.css'

export default function HistoryPage() {
  const [history, setHistory] = useState<SessionResult[]>([])
  const [expanded, setExpanded] = useState<string | null>(null)
  const [toast, setToast] = useState<string | null>(null)

  useEffect(() => {
    setHistory(loadHistory())
  }, [])

  const handleClear = () => {
    if (!confirm('Clear all session history? This cannot be undone.')) return
    clearHistory()
    setHistory([])
    setToast('History cleared.')
  }

  const toggleExpand = (id: string) => {
    setExpanded(expanded === id ? null : id)
  }

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}>Session History</h1>
        {history.length > 0 && (
          <button className={styles.clearBtn} onClick={handleClear}>Clear All</button>
        )}
      </div>

      {history.length === 0 ? (
        <div className={styles.empty}>
          <div className={styles.emptyIcon}>📖</div>
          <p>No sessions yet. Start a drill to build your history!</p>
        </div>
      ) : (
        <div className={styles.list}>
          {history.map((s) => (
            <div key={s.id} className={styles.card}>
              <button className={styles.cardHeader} onClick={() => toggleExpand(s.id)}>
                <div className={styles.cardMeta}>
                  <span className={styles.cardDate}>
                    {new Date(s.date).toLocaleDateString('en-AU', {
                      day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit'
                    })}
                  </span>
                  <span className={styles.cardDiff}>{s.difficulty}</span>
                  <span className={styles.cardCount}>{s.sentenceCount} sentences</span>
                </div>
                <div className={styles.cardRight}>
                  <span
                    className={styles.cardPct}
                    style={{
                      color: s.overallPct >= 70 ? 'var(--green)' : s.overallPct >= 50 ? 'var(--yellow)' : 'var(--red)'
                    }}
                  >
                    {s.overallPct}%
                  </span>
                  <span className={styles.chevron}>{expanded === s.id ? '▲' : '▼'}</span>
                </div>
              </button>

              {expanded === s.id && (
                <div className={styles.details}>
                  {s.results.map((r, i) => (
                    <div key={i} className={styles.detailRow}>
                      <div className={styles.detailHeader}>
                        <span className={styles.detailNum}>#{i + 1}</span>
                        <span className={styles.detailPct} style={{
                          color: r.score.word_match_pct >= 70 ? 'var(--green)' : r.score.word_match_pct >= 40 ? 'var(--yellow)' : 'var(--red)'
                        }}>
                          {r.score.word_match_pct}%
                        </span>
                      </div>
                      <p className={styles.detailRef}>{r.sentence.text}</p>
                      {r.userAnswer && (
                        <p className={styles.detailUser}>
                          <strong>You:</strong> {r.userAnswer}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {toast && <Toast message={toast} type="info" onClose={() => setToast(null)} />}
    </div>
  )
}
