'use client'

import { useEffect, useRef, useState } from 'react'
import { speakSentence, cancelTTS } from '@/lib/tts'
import styles from './AudioZone.module.css'

type State = 'idle' | 'playing' | 'done'

interface Props {
  text: string
  onStart?: () => void
  onEnd?: () => void
  autoPlay?: boolean
}

export default function AudioZone({ text, onStart, onEnd, autoPlay = false }: Props) {
  const [state, setState] = useState<State>('idle')
  const hasAutoPlayed = useRef(false)

  const play = () => {
    if (state === 'playing') return
    setState('playing')
    speakSentence(text, {
      onStart: () => {
        setState('playing')
        onStart?.()
      },
      onEnd: () => {
        setState('done')
        onEnd?.()
      },
    })
  }

  useEffect(() => {
    if (autoPlay && !hasAutoPlayed.current) {
      hasAutoPlayed.current = true
      setTimeout(() => play(), 300)
    }
    return () => {
      cancelTTS()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const icon = state === 'playing' ? '⏸' : state === 'done' ? '↺' : '▶'
  const label =
    state === 'playing' ? 'Playing…' : state === 'done' ? 'Replay' : 'Play Sentence'

  return (
    <div className={styles.zone}>
      <button
        className={`${styles.btn} ${state === 'playing' ? styles.playing : ''} ${state === 'done' ? styles.done : ''}`}
        onClick={play}
        disabled={state === 'playing'}
        aria-label={label}
      >
        <span className={styles.icon}>{icon}</span>
        <span>{label}</span>
      </button>
      {state === 'playing' && (
        <div className={styles.waveform} aria-hidden="true">
          {[...Array(9)].map((_, i) => (
            <span key={i} className={styles.bar} style={{ animationDelay: `${i * 0.07}s` }} />
          ))}
        </div>
      )}
      <p className={styles.hint}>
        {state === 'idle' ? 'Press Space or click to play' : state === 'playing' ? 'Repeat the sentence as you hear it…' : 'Type your answer below ↓'}
      </p>
    </div>
  )
}
