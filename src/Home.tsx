import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

interface Project {
  slug: string
  name: string
  description: string
  tags: string[]
  status: 'live' | 'in-development'
}

const STATUS_STYLES: Record<string, { bg: string; color: string; label: string }> = {
  live: { bg: '#e6f7ed', color: '#27ae60', label: 'Live' },
  'in-development': { bg: '#fff8e1', color: '#f39c12', label: 'Dev' },
}

export default function Home() {
  const [projects, setProjects] = useState<Project[]>([])

  useEffect(() => {
    fetch('/api/projects').then(r => r.json() as Promise<Project[]>).then(setProjects)
  }, [])

  return (
    <div style={s.page}>
      <header style={s.header}>
        <h1 style={s.h1}>🧩 Glueing Paddles</h1>
        <p style={s.sub}>All projects at <code style={{ background: '#eee', padding: '2px 6px', borderRadius: '4px' }}>~/mvp/</code></p>
      </header>

      <div style={s.grid}>
        {projects.map(p => {
          const st = STATUS_STYLES[p.status] || STATUS_STYLES.research
          return (
            <Link key={p.slug} to={`/project/${p.slug}`} style={s.card}>
              <div style={s.cardHeader}>
                <h2 style={s.cardTitle}>{p.name}</h2>
                {p.status !== 'live' && (
                  <span style={{ ...s.statusBadge, background: st.bg, color: st.color }}>{st.label}</span>
                )}
              </div>
              <p style={s.cardDesc}>{p.description}</p>
              <div style={s.tags}>
                {p.tags.slice(0, 3).map(t => <span key={t} style={s.tag}>{t}</span>)}
                {p.tags.length > 3 && <span style={{ ...s.tag, background: '#eee', color: '#999' }}>+{p.tags.length - 3}</span>}
              </div>
            </Link>
          )
        })}
      </div>

      <footer style={s.footer}>
        <p>Public announcement and chat board for Pendia LLC products.</p>
        <a href="mailto:pendia-community@protonmail.com" style={s.footerLink}>pendia-community@protonmail.com</a>
      </footer>
    </div>
  )
}

const s: Record<string, React.CSSProperties> = {
  page: { minHeight: '100vh', background: '#f5f5f5', fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif', padding: '40px 16px' },
  header: { maxWidth: '1000px', margin: '0 auto 32px' },
  h1: { fontSize: '32px', marginBottom: '4px' },
  sub: { color: '#666', fontSize: '14px' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '16px', maxWidth: '1000px', margin: '0 auto' },
  card: { background: '#fff', borderRadius: '12px', padding: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', textDecoration: 'none', color: 'inherit', display: 'flex', flexDirection: 'column', gap: '8px', transition: 'box-shadow 0.2s, transform 0.2s' },
  cardHeader: { display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '8px' },
  cardTitle: { fontSize: '18px', margin: 0, flex: 1 },
  statusBadge: { fontSize: '10px', padding: '2px 8px', borderRadius: '10px', fontWeight: 600, whiteSpace: 'nowrap', marginTop: '2px' },
  cardDesc: { fontSize: '13px', color: '#555', lineHeight: 1.5, flex: 1 },
  tags: { display: 'flex', gap: '6px', flexWrap: 'wrap' as const },
  tag: { fontSize: '11px', background: '#e8f0fe', color: '#5469d4', padding: '3px 8px', borderRadius: '20px' },
  footer: { maxWidth: '1000px', margin: '32px auto 0', textAlign: 'center' as const, color: '#999', fontSize: '13px', display: 'grid', gap: '6px' },
  footerLink: { color: '#5469d4', textDecoration: 'none' },
}
