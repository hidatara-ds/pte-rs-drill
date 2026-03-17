'use client'

import { useEffect, useState } from 'react'
import { Settings } from '@/lib/types'
import { loadSettings, saveSettings } from '@/lib/storage'
import Toast from '@/components/Toast'
import styles from './page.module.css'

const MODELS = [
  { value: 'openai/gpt-4o-mini', label: 'GPT-4o Mini (OpenAI)' },
  { value: 'mistralai/mistral-7b-instruct', label: 'Mistral 7B (Instruct)' },
  { value: 'google/gemma-3-27b-it:free', label: 'Gemma 3 27B (Free)' },
  { value: 'meta-llama/llama-3-8b-instruct:free', label: 'Llama 3 8B (Free)' },
]

const DIFFICULTIES = ['easy', 'medium', 'hard'] as const
const COUNT_OPTIONS = [5, 8, 10, 15]

export default function SettingsPage() {
  const [settings, setSettings] = useState<Settings>({
    openRouterApiKey: '',
    openRouterModel: 'openai/gpt-4o-mini',
    defaultDifficulty: 'medium',
    defaultCount: 8,
  })
  const [showKey, setShowKey] = useState(false)
  const [toast, setToast] = useState<string | null>(null)

  useEffect(() => {
    setSettings(loadSettings())
  }, [])

  const save = () => {
    saveSettings(settings)
    setToast('Settings saved!')
  }

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Settings</h1>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>AI Scoring (Optional)</h2>
        <p className={styles.sectionDesc}>
          Add an OpenRouter API key to enable AI-powered scoring. Without a key, the app uses a built-in LCS algorithm.
          Get a free key at{' '}
          <a href="https://openrouter.ai" target="_blank" rel="noreferrer" className={styles.link}>
            openrouter.ai
          </a>
        </p>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="api-key">API Key</label>
          <div className={styles.keyRow}>
            <input
              id="api-key"
              type={showKey ? 'text' : 'password'}
              className={styles.input}
              value={settings.openRouterApiKey}
              onChange={(e) => setSettings({ ...settings, openRouterApiKey: e.target.value })}
              placeholder="sk-or-..."
            />
            <button className={styles.toggleBtn} onClick={() => setShowKey(!showKey)} type="button">
              {showKey ? '🙈' : '👁'}
            </button>
          </div>
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="model-select">Model</label>
          <select
            id="model-select"
            className={styles.select}
            value={settings.openRouterModel}
            onChange={(e) => setSettings({ ...settings, openRouterModel: e.target.value })}
          >
            {MODELS.map((m) => (
              <option key={m.value} value={m.value}>{m.label}</option>
            ))}
          </select>
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Default Session Settings</h2>

        <div className={styles.field}>
          <label className={styles.label}>Default Difficulty</label>
          <div className={styles.radioGroup}>
            {DIFFICULTIES.map((d) => (
              <button
                key={d}
                className={`${styles.radioBtn} ${settings.defaultDifficulty === d ? styles.radioBtnActive : ''}`}
                onClick={() => setSettings({ ...settings, defaultDifficulty: d })}
              >
                {d.charAt(0).toUpperCase() + d.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.field}>
          <label className={styles.label}>Default Count</label>
          <div className={styles.radioGroup}>
            {COUNT_OPTIONS.map((c) => (
              <button
                key={c}
                className={`${styles.radioBtn} ${settings.defaultCount === c ? styles.radioBtnActive : ''}`}
                onClick={() => setSettings({ ...settings, defaultCount: c })}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </section>

      <button className={styles.saveBtn} onClick={save}>Save Settings</button>

      {toast && <Toast message={toast} type="success" onClose={() => setToast(null)} />}
    </div>
  )
}
