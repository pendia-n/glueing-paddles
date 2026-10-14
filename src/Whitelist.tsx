import { useEffect, useRef, useState } from 'react'

type Entry = { email: string; message: string | null; created_at: string }
const field = { display: 'block', width: '100%', padding: '12px', border: '1px solid #ddd', borderRadius: '8px', margin: '6px 0 16px', font: 'inherit' }
const button = { padding: '10px 18px', border: 'none', borderRadius: '8px', background: '#5469d4', color: '#fff', cursor: 'pointer' }

export default function Whitelist({ slug, name }: { slug: string; name: string }) {
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const [busy, setBusy] = useState(false)
  const [adminError, setAdminError] = useState('')
  const [entries, setEntries] = useState<Entry[] | null>(null)
  const adminRequest = useRef(0)
  const dialog = useRef<HTMLDialogElement>(null)
  const password = useRef<HTMLInputElement>(null)
  const close = () => {
    adminRequest.current++
    dialog.current?.close()
    setEntries(null)
    setAdminError('')
    if (password.current) password.current.value = ''
  }
  useEffect(() => {
    if (!success) return
    const timer = window.setTimeout(() => setSuccess(false), 5000)
    return () => window.clearTimeout(timer)
  }, [success])
  const request = async (path: string, body: object) => {
    const response = await fetch(`/api/projects/${slug}/whitelist${path}`, { method: 'POST', cache: 'no-store', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
    const data = await response.json() as { error?: string; entries: Entry[] }
    if (!response.ok) throw new Error(data.error || 'Unable to complete request.')
    return data
  }
  const submit = async (event: React.FormEvent) => {
    event.preventDefault()
    setBusy(true); setError(''); setSuccess(false)
    try {
      await request('', { email, message })
      setEmail(''); setMessage(''); setSuccess(true)
    } catch (e) { setError(e instanceof Error ? e.message : 'Submission failed.') }
    finally { setBusy(false) }
  }
  const authenticate = async (event: React.FormEvent) => {
    event.preventDefault()
    const requestId = ++adminRequest.current
    const value = password.current?.value || ''
    if (password.current) password.current.value = ''
    setBusy(true); setAdminError('')
    try { const data = await request('/admin', { password: value }); if (requestId === adminRequest.current && dialog.current?.open) setEntries(data.entries) }
    catch (e) { if (requestId === adminRequest.current) setAdminError(e instanceof Error ? e.message : 'Unable to open list.') }
    finally { setBusy(false) }
  }
  return <div style={{ background: '#fff', borderRadius: '12px', padding: '24px' }}>
    <form onSubmit={submit}>
      <label htmlFor="signup-email">Email</label>
      <input id="signup-email" type="email" required maxLength={254} autoComplete="email" style={field} value={email} onChange={e => setEmail(e.target.value)} />
      <label htmlFor="signup-message">Message (optional)</label>
      <textarea id="signup-message" rows={3} maxLength={2000} style={field} value={message} onChange={e => setMessage(e.target.value)} />
      <p style={{ color: '#666', marginBottom: '16px' }}>Join to receive news about {name}. Your email and message are private.</p>
      {error && <p role="alert" style={{ color: '#b42318', marginBottom: '12px' }}>{error}</p>}
      {success && <div role="status" style={{ background: '#e6f7ed', color: '#176b3a', padding: '12px', borderRadius: '8px', marginBottom: '12px' }}>You’ve joined the whitelist. Thank you!</div>}
      <button type="submit" disabled={busy} style={button}>{busy ? 'Please wait…' : 'Submit'}</button>
    </form>
    <button type="button" style={{ border: 0, background: 'none', color: '#5469d4', cursor: 'pointer', marginTop: '24px' }} onClick={() => { setEntries(null); setAdminError(''); dialog.current?.showModal() }}>Admin: view whitelist</button>
    <dialog ref={dialog} onCancel={close} onClose={() => { setEntries(null); if (password.current) password.current.value = '' }} onClick={e => { if (e.target === dialog.current) close() }} style={{ margin: 'auto', width: '680px', maxWidth: 'calc(100% - 32px)', maxHeight: '80vh', overflow: 'auto', border: 0, borderRadius: '12px', padding: '24px' }}>
      <button type="button" onClick={close} style={{ float: 'right', ...button }}>Close</button>
      <h2 style={{ marginBottom: '20px' }}>{name} whitelist</h2>
      {entries === null ? <form onSubmit={authenticate}>
        <label htmlFor="admin-password">Admin password</label>
        <input ref={password} id="admin-password" type="password" autoComplete="off" required maxLength={1024} style={field} />
        {adminError && <p role="alert" style={{ color: '#b42318', marginBottom: '12px' }}>{adminError}</p>}
        <button type="submit" disabled={busy} style={button}>{busy ? 'Checking…' : 'View list'}</button>
      </form> : <>
        <p>Total: {entries.length}</p>
        {entries.length === 0 && <p>No submissions yet.</p>}
        {entries.map(entry => <article key={entry.email} style={{ padding: '16px 0', borderTop: '1px solid #eee', overflowWrap: 'anywhere' }}>
          <strong>{entry.email}</strong>
          <p style={{ color: '#777', margin: '8px 0' }}>{new Date(entry.created_at).toLocaleString()}</p>
          {entry.message && <p style={{ whiteSpace: 'pre-wrap' }}>{entry.message}</p>}
        </article>)}
      </>}
    </dialog>
  </div>
}
