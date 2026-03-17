'use client'

import { useEffect, useState } from 'react'
import { Difficulty, Sentence } from '@/lib/types'
import { getAllSentences } from '@/lib/sentences'
import {
  loadCustomSentences,
  addCustomSentence,
  deleteCustomSentence,
} from '@/lib/storage'
import Toast from '@/components/Toast'
import styles from './page.module.css'

const TABS: Difficulty[] = ['easy', 'medium', 'hard']

export default function AdminPage() {
  const [tab, setTab] = useState<Difficulty>('easy')
  const [builtIn, setBuiltIn] = useState<Sentence[]>([])
  const [custom, setCustom] = useState<Sentence[]>([])
  const [newText, setNewText] = useState('')
  const [toast, setToast] = useState<{ msg: string; type: 'success' | 'error' } | null>(null)

  useEffect(() => {
    setBuiltIn(getAllSentences(tab))
    setCustom(loadCustomSentences(tab))
  }, [tab])

  const handleAdd = () => {
    const text = newText.trim()
    if (!text || text.length < 10) {
      setToast({ msg: 'Sentence must be at least 10 characters.', type: 'error' })
      return
    }
    const sentence: Sentence = {
      id: `custom_${Date.now()}`,
      text,
      difficulty: tab,
      isCustom: true,
    }
    addCustomSentence(sentence)
    setCustom(loadCustomSentences(tab))
    setNewText('')
    setToast({ msg: 'Sentence added!', type: 'success' })
  }

  const handleDelete = (id: string) => {
    deleteCustomSentence(id, tab)
    setCustom(loadCustomSentences(tab))
    setToast({ msg: 'Sentence deleted.', type: 'success' })
  }

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Sentence Admin</h1>
      <p className={styles.subtitle}>Manage your sentence bank. Built-in sentences are read-only.</p>

      <div className={styles.tabs}>
        {TABS.map((t) => (
          <button
            key={t}
            className={`${styles.tab} ${tab === t ? styles.tabActive : ''}`}
            onClick={() => setTab(t)}
          >
            {t.charAt(0).toUpperCase() + t.slice(1)}
            <span className={styles.tabCount}>{getAllSentences(t).length + loadCustomSentences(t).length}</span>
          </button>
        ))}
      </div>

      {/* Add new sentence */}
      <div className={styles.addBox}>
        <h2 className={styles.addTitle}>Add Custom Sentence ({tab})</h2>
        <textarea
          className={styles.addTextarea}
          value={newText}
          onChange={(e) => setNewText(e.target.value)}
          placeholder="Type a new sentence to add to the sentence bank…"
          rows={3}
        />
        <button className={styles.addBtn} onClick={handleAdd}>
          + Add Sentence
        </button>
      </div>

      {/* Custom sentences */}
      {custom.length > 0 && (
        <section>
          <h3 className={styles.listTitle}>Custom ({custom.length})</h3>
          <ul className={styles.list}>
            {custom.map((s) => (
              <li key={s.id} className={`${styles.item} ${styles.customItem}`}>
                <span className={styles.itemText}>{s.text}</span>
                <button
                  className={styles.deleteBtn}
                  onClick={() => handleDelete(s.id)}
                  aria-label="Delete sentence"
                >
                  ✕
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Built-in sentences */}
      <section>
        <h3 className={styles.listTitle}>Built-in ({builtIn.length}) — Read only</h3>
        <ul className={styles.list}>
          {builtIn.map((s) => (
            <li key={s.id} className={styles.item}>
              <span className={styles.itemText}>{s.text}</span>
              <span className={styles.readOnlyBadge}>built-in</span>
            </li>
          ))}
        </ul>
      </section>

      {toast && (
        <Toast message={toast.msg} type={toast.type} onClose={() => setToast(null)} />
      )}
    </div>
  )
}
