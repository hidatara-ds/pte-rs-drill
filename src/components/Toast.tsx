'use client'

import { useEffect, useState } from 'react'
import styles from './Toast.module.css'

export interface ToastProps {
  message: string
  type?: 'info' | 'success' | 'error'
  duration?: number
  onClose?: () => void
}

export default function Toast({ message, type = 'info', duration = 3000, onClose }: ToastProps) {
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const t = setTimeout(() => {
      setVisible(false)
      setTimeout(() => onClose?.(), 300)
    }, duration)
    return () => clearTimeout(t)
  }, [duration, onClose])

  return (
    <div className={`${styles.toast} ${styles[type]} ${visible ? styles.in : styles.out}`} role="alert">
      <span className={styles.icon}>
        {type === 'success' ? '✓' : type === 'error' ? '✕' : 'ℹ'}
      </span>
      {message}
    </div>
  )
}
