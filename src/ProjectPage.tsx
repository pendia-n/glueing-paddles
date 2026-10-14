import Whitelist from './Whitelist'
import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

interface Project {
  slug: string
  name: string
  description: string
  longDescription: string
  tags: string[]
  techStack: string[]
  features: string[]
  url: string | null
  status: 'live' | 'in-development'
}

interface Comment {
  id: string
  project_slug: string
  author: string
  content: string
  is_creator: number
  parent_id: string | null
  created_at: string
}

interface Announcement {
  id: string
  project_slug: string
  title: string
  content: string
  media_key: string | null
  media_alt: string | null
  created_at: string
}

const CC = 'gluecreator'

const STATUS_STYLES: Record<string, { bg: string; color: string; label: string }> = {
  live: { bg: '#e6f7ed', color: '#27ae60', label: '🟢 Live' },
  'in-development': { bg: '#fff8e1', color: '#f39c12', label: '🟡 In Development' },
}

export default function ProjectPage() {
  const { slug } = useParams<{ slug: string }>()
  const [project, setProject] = useState<Project | null>(null)
  const [comments, setComments] = useState<Comment[]>([])
  const [announcements, setAnnouncements] = useState<Announcement[]>([])
  const [activeTab, setActiveTab] = useState<'chat' | 'announcements' | 'whitelist'>('chat')
  const [author, setAuthor] = useState('')
  const [content, setContent] = useState('')
  const [creatorSecret, setCreatorSecret] = useState('')
  const [showCreator, setShowCreator] = useState(false)
  const [replyingTo, setReplyingTo] = useState<string | null>(null)
  const [replyContent, setReplyContent] = useState('')
  const [replyAuthor, setReplyAuthor] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    fetch(`/api/projects/${slug}`).then(r => r.json() as Promise<Project>).then(setProject)
    loadComments()
    loadAnnouncements()
  }, [slug])

  const loadComments = () => {
    fetch(`/api/projects/${slug}/comments`)
      .then(r => r.json() as Promise<Comment[]>)
      .then(setComments)
  }

  const loadAnnouncements = () => {
    fetch(`/api/projects/${slug}/announcements`)
      .then(r => r.json() as Promise<Announcement[]>)
      .then(setAnnouncements)
  }

  useEffect(() => {
    if (author.toLowerCase().includes(CC)) {
      setShowCreator(true)
      setAuthor(author.replace(new RegExp(CC, 'gi'), '').trim())
    }
  }, [author])

  const postComment = async (parentId?: string) => {
    const a = parentId ? replyAuthor : author
    const c = parentId ? replyContent : content
    if (!a.trim() || !c.trim()) return

    const body: any = { author: a.trim(), content: c.trim() }
    if (parentId) body.parent_id = parentId
    if (showCreator && creatorSecret) body.creator_secret = creatorSecret

    const res = await fetch(`/api/projects/${slug}/comments`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    })
    if (res.ok) {
      setContent('')
      setReplyContent('')
      setReplyingTo(null)
      loadComments()
    } else {
      const d = await res.json() as { error?: string }
      setError(d.error || 'Failed')
    }
  }

  const topComments = comments.filter(c => !c.parent_id)
  const replies = (parentId: string) => comments.filter(c => c.parent_id === parentId)

  if (!project) return <div style={s.page}><p>Loading...</p></div>

  const st = STATUS_STYLES[project.status] || STATUS_STYLES.research

  return (
    <div style={s.page}>
      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
        <Link to="/" style={s.back}>← Back to all projects</Link>

        {/* Hero section */}
        <div style={s.hero}>
          <div style={s.heroTop}>
            <h1 style={s.h1}>{project.name}</h1>
            <span style={{ ...s.statusBadge, background: st.bg, color: st.color }}>{st.label}</span>
          </div>
          <p style={s.desc}>{project.description}</p>
          <div style={s.tags}>
            {project.tags.map(t => <span key={t} style={s.tag}>{t}</span>)}
          </div>
        </div>

        {/* External link button */}
        {project.url && (
          <a href={project.url} target="_blank" rel="noopener noreferrer" style={s.liveLink}>
            Open App ↗
          </a>
        )}

        {/* Long description */}
        <div style={s.section}>
          <h2 style={s.sectionTitle}>📋 Overview</h2>
          {project.longDescription.split('\n\n').map((p, i) => (
            <p key={i} style={s.bodyText}>{p}</p>
          ))}
        </div>

        {/* Tech stack */}
        <div style={s.section}>
          <h2 style={s.sectionTitle}>🔧 Tech Stack</h2>
          <div style={s.tableWrap}>
            {project.techStack.map(t => {
              const [tool, purpose] = t.includes('(') ? [t.split('(')[0].trim(), t.split('(')[1].replace(')', '')] : [t, '']
              return (
                <div key={t} style={s.techRow}>
                  <code style={s.techTool}>{tool}</code>
                  {purpose && <span style={s.techPurpose}>{purpose}</span>}
                </div>
              )
            })}
          </div>
        </div>

        {/* Features */}
        <div style={s.section}>
          <h2 style={s.sectionTitle}>✨ Features</h2>
          <ul style={s.featureList}>
            {project.features.map((f, i) => (
              <li key={i} style={s.featureItem}>{f}</li>
            ))}
          </ul>
        </div>

        <section style={s.board} aria-label="Project board">
          <div style={s.tabs} role="tablist" aria-label="Project board views">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'chat'}
              style={{ ...s.tab, ...(activeTab === 'chat' ? s.tabActive : {}) }}
              onClick={() => setActiveTab('chat')}
            >
              Chat
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'announcements'}
              style={{ ...s.tab, ...(activeTab === 'announcements' ? s.tabActive : {}) }}
              onClick={() => setActiveTab('announcements')}
            >
              Announcements {announcements.length > 0 && `(${announcements.length})`}
            </button>
            <button type="button" role="tab" aria-selected={activeTab === 'whitelist'} style={{ ...s.tab, ...(activeTab === 'whitelist' ? s.tabActive : {}) }} onClick={() => setActiveTab('whitelist')}>Whitelist</button>
          </div>

          {activeTab === 'chat' ? (
            <>
              <div style={s.commentBox}>
                <h3 style={{ marginBottom: '12px' }}>💬 Leave a comment</h3>
                <input style={s.input} placeholder="Your name" value={author} onChange={e => setAuthor(e.target.value)} />
                {showCreator && (
                  <input style={{ ...s.input, border: '1px solid #e67e22' }} type="password" placeholder="Creator secret (to reply as creator)" value={creatorSecret} onChange={e => setCreatorSecret(e.target.value)} />
                )}
                <textarea style={s.textarea} placeholder="Your message..." value={content} onChange={e => setContent(e.target.value)} rows={3} />
                {error && <div style={s.error}>{error}</div>}
                <button style={s.btn} onClick={() => postComment()}>Post Comment</button>
              </div>

              <div style={s.commentSection}>
                <h3 style={{ marginBottom: '16px' }}>💬 {comments.length} {comments.length === 1 ? 'Comment' : 'Comments'}</h3>
                {topComments.length === 0 && <p style={{ color: '#999', fontSize: '14px' }}>No comments yet. Be the first!</p>}

                {topComments.map(c => (
                  <div key={c.id} style={s.comment}>
                    <div style={s.commentHeader}>
                      <strong>{c.author}</strong>
                      {!!c.is_creator && <span style={s.creatorBadge}>🧑‍💻 Creator</span>}
                      <span style={s.time}>{new Date(c.created_at).toLocaleDateString()}</span>
                    </div>
                    <p style={s.commentText}>{c.content}</p>

                    {replies(c.id).map(r => (
                      <div key={r.id} style={s.reply}>
                        <div style={s.commentHeader}>
                          <strong>{r.author}</strong>
                          {!!r.is_creator && <span style={s.creatorBadge}>🧑‍💻 Creator</span>}
                          <span style={s.time}>{new Date(r.created_at).toLocaleDateString()}</span>
                        </div>
                        <p style={s.commentText}>{r.content}</p>
                      </div>
                    ))}

                    <button style={s.replyBtn} onClick={() => setReplyingTo(replyingTo === c.id ? null : c.id)}>
                      {replyingTo === c.id ? 'Cancel' : '↩ Reply'}
                    </button>
                    {replyingTo === c.id && (
                      <div style={{ marginTop: '8px' }}>
                        <input style={s.input} placeholder="Your name" value={replyAuthor} onChange={e => setReplyAuthor(e.target.value)} />
                        <textarea style={s.textarea} placeholder="Reply..." value={replyContent} onChange={e => setReplyContent(e.target.value)} rows={2} />
                        <button style={{ ...s.btn, fontSize: '13px', padding: '8px 16px' }} onClick={() => postComment(c.id)}>Post Reply</button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </>
          ) : activeTab === 'whitelist' ? <Whitelist key={slug} slug={slug!} name={project.name} /> : (
            <div style={s.announcementSection}>
              {announcements.length === 0 ? (
                <p style={s.emptyAnnouncements}>No announcements yet.</p>
              ) : announcements.map(announcement => (
                <article key={announcement.id} style={s.announcement}>
                  <div style={s.announcementHeader}>
                    <h3 style={s.announcementTitle}>{announcement.title}</h3>
                    <time style={s.time}>{new Date(announcement.created_at).toLocaleDateString()}</time>
                  </div>
                  {announcement.media_key && (
                    <img
                      src={`/api/announcement-media/${encodeURIComponent(announcement.media_key)}`}
                      alt={announcement.media_alt || ''}
                      style={s.announcementMedia}
                    />
                  )}
                  <div style={s.markdown}>
                    <ReactMarkdown remarkPlugins={[remarkGfm]}>{announcement.content}</ReactMarkdown>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  )
}

const s: Record<string, React.CSSProperties> = {
  page: { minHeight: '100vh', background: '#f5f5f5', fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif', padding: '40px 16px' },
  back: { display: 'inline-block', color: '#5469d4', textDecoration: 'none', fontSize: '14px', marginBottom: '16px' },
  hero: { background: '#fff', borderRadius: '12px', padding: '32px', marginBottom: '16px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' },
  heroTop: { display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '12px', marginBottom: '12px' },
  h1: { fontSize: '28px', margin: 0 },
  statusBadge: { fontSize: '11px', padding: '3px 10px', borderRadius: '12px', fontWeight: 600, whiteSpace: 'nowrap' as const, marginTop: '4px' },
  desc: { color: '#555', fontSize: '15px', lineHeight: 1.6, marginBottom: '16px' },
  tags: { display: 'flex', gap: '6px', flexWrap: 'wrap' as const },
  tag: { fontSize: '12px', background: '#e8f0fe', color: '#5469d4', padding: '4px 10px', borderRadius: '20px' },
  liveLink: { display: 'inline-flex', alignItems: 'center', gap: '6px', background: '#333', color: '#fff', textDecoration: 'none', padding: '10px 20px', borderRadius: '8px', fontSize: '14px', fontWeight: 500, marginBottom: '16px', border: 'none', cursor: 'pointer' },
  section: { background: '#fff', borderRadius: '12px', padding: '24px', marginBottom: '16px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' },
  sectionTitle: { fontSize: '18px', marginBottom: '16px' },
  bodyText: { fontSize: '14px', color: '#444', lineHeight: 1.7, marginBottom: '12px' },
  tableWrap: { display: 'grid', gap: '8px', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))' },
  techRow: { display: 'flex', flexDirection: 'column' as const, gap: '2px', padding: '10px', background: '#f9f9f9', borderRadius: '8px' },
  techTool: { fontSize: '13px', fontWeight: 600, color: '#333' },
  techPurpose: { fontSize: '12px', color: '#777' },
  featureList: { margin: 0, paddingLeft: '20px' },
  featureItem: { fontSize: '14px', color: '#444', lineHeight: 1.8, marginBottom: '4px' },
  board: { marginBottom: '16px' },
  tabs: { display: 'flex', gap: '4px', padding: '4px', background: '#e9e9e9', borderRadius: '8px', marginBottom: '12px', width: 'fit-content' },
  tab: { border: 'none', background: 'transparent', color: '#666', borderRadius: '6px', padding: '8px 14px', fontSize: '14px', fontWeight: 600, cursor: 'pointer' },
  tabActive: { background: '#fff', color: '#333', boxShadow: '0 1px 3px rgba(0,0,0,0.12)' },
  commentBox: { background: '#fff', borderRadius: '12px', padding: '20px', marginBottom: '16px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' },
  input: { width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '6px', fontSize: '14px', marginBottom: '8px', boxSizing: 'border-box' as const },
  textarea: { width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '6px', fontSize: '14px', marginBottom: '8px', boxSizing: 'border-box' as const, resize: 'vertical' as const, fontFamily: 'inherit' },
  btn: { background: '#333', color: '#fff', border: 'none', borderRadius: '8px', padding: '10px 20px', fontSize: '14px', cursor: 'pointer' },
  error: { background: '#fef0f0', color: '#e74c3c', padding: '8px 12px', borderRadius: '6px', fontSize: '13px', marginBottom: '8px' },
  commentSection: { background: '#fff', borderRadius: '12px', padding: '24px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' },
  comment: { borderBottom: '1px solid #eee', padding: '12px 0', marginBottom: '8px' },
  commentHeader: { display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' },
  creatorBadge: { fontSize: '11px', background: '#fff3e0', color: '#e67e22', padding: '2px 8px', borderRadius: '12px', fontWeight: 600 },
  time: { fontSize: '12px', color: '#999', marginLeft: 'auto' },
  commentText: { fontSize: '14px', color: '#333', lineHeight: 1.5 },
  reply: { marginLeft: '24px', borderLeft: '2px solid #eee', paddingLeft: '16px', marginTop: '8px' },
  replyBtn: { background: 'none', border: 'none', color: '#5469d4', cursor: 'pointer', fontSize: '12px', marginTop: '4px', padding: 0 },
  announcementSection: { background: '#fff', borderRadius: '12px', padding: '24px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' },
  emptyAnnouncements: { color: '#999', fontSize: '14px', margin: 0 },
  announcement: { borderBottom: '1px solid #eee', paddingBottom: '24px', marginBottom: '24px' },
  announcementHeader: { display: 'flex', gap: '16px', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: '12px' },
  announcementTitle: { fontSize: '18px', margin: 0, color: '#222' },
  announcementMedia: { display: 'block', maxWidth: '100%', maxHeight: '480px', objectFit: 'contain' as const, borderRadius: '8px', marginBottom: '16px', background: '#f5f5f5' },
  markdown: { fontSize: '14px', color: '#333', lineHeight: 1.7 },
}
