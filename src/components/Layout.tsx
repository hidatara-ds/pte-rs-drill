'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import styles from './Layout.module.css'

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/history', label: 'History' },
  { href: '/admin', label: 'Admin' },
  { href: '/settings', label: 'Settings' },
]

export default function Layout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()

  return (
    <div className={styles.root}>
      <nav className={styles.nav}>
        <Link href="/" className={styles.brand}>
          <span className={styles.brandIcon}>🎧</span>
          <span>PTE RS Drill</span>
        </Link>
        <div className={styles.links}>
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`${styles.link} ${pathname === link.href ? styles.active : ''}`}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </nav>
      <main className={styles.main}>{children}</main>
    </div>
  )
}
