import { Hono } from 'hono'

export interface Env {
  ASSETS: Fetcher
  USER_PASSWORD?: string
  DB: D1Database
  CREATOR_SECRET: string
  ANNOUNCEMENT_MEDIA: R2Bucket
}

const app = new Hono<{ Bindings: Env }>()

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
  updatedAt: string
}

const PROJECTS: Project[] = [
{
    slug: 'nocative', name: "Jothable",
    description: 'Private-first fiction hall for writing, publishing, and reader-supported chapters with durable ownership, recovery, and paid access.',
    longDescription: 'Jothable is a private-first writing and publishing space for authors who want a place where fragments, chapters, collections, and readers can meet without turning the work into a public performance feed. Writers create collections, draft and revise chapters in a rich editor, and choose whether a chapter is free, rented, or permanently unlocked.\n\nThe platform combines reader-supported publishing with practical author safeguards: username-first accounts, TOTP, recovery questions, private notes, Stripe payments, creator payouts, and clear rental or permanent-access rules. It is built with React + Vite, Hono on Cloudflare Workers, D1, Stripe, LiveKit, and a Markdown-capable writing surface.',
    tags: ['Hono', 'D1', 'React', 'Vite', 'Stripe', 'TOTP', 'Cloudflare Workers'],
    techStack: ['Hono (Workers API)', 'Cloudflare D1 (SQLite)', 'React + Vite (frontend)', 'Stripe Checkout Sessions', 'ReactQuill (rich text editor)', 'bcryptjs (password hashing)', 'TOTP (custom implementation)'],
    features: ['Collection creation with genres/labels', 'Rich text chapter editor with autosave polling', 'Per-collection pricing ($14+/yr rental, $21+/perm)', 'Free/premium chapter toggle (3 free minimum)', 'Stripe paywall for premium content', 'TOTP two-factor authentication', 'Security Q&A account recovery', 'Live username/display availability check', 'Like/heart system for chapters', 'Recent views tracking on profile', 'Author chapter list on profile', 'Dark/light theme toggle', 'Full Terms & Privacy pages from nocative.com'],
    url: "https://jothable.online",
    status: 'live',
    updatedAt: '2026-05-12',
  },
{
    slug: 'bid-ladders', name: "Hitlam",
    description: 'A product-level marketplace and discovery board where founders can list one product for discovery or a private acquisition process.',
    longDescription: 'Hitlam is a structured marketplace for internet products. A founder can publish a single product without implying that their whole company, Stripe account, or other products are for sale. Products can remain discoverable without being for sale, or make evidence available to serious buyers and open a private deal room when an acquisition conversation is appropriate.\n\nThe board maintains one global order across visual ladders. Early free listings earn visibility, while founders can pay for a clearly labeled rank or a 24-hour carousel placement. The product keeps evidence, discovery, negotiation, and sale readiness connected while refusing to confuse ranking with quality or to present itself as an escrow service.',
    tags: ['Marketplace', 'Cloudflare Workers', 'D1', 'Stripe', 'Product Discovery'],
    techStack: ['Svelte', 'Cloudflare Workers', 'Cloudflare D1', 'Stripe', 'Private deal rooms'],
    features: ['Product-level listings', 'Discovery-only or for-sale state', 'Global ladder ordering', 'Labeled paid rank and carousel placements', 'Revenue evidence review', 'Private buyer and seller deal rooms'],
    url: "https://hitlam.store",
    status: 'live',
    updatedAt: '2026-09-02',
  },
{
    slug: 'story-loom', name: "Shaloom",
    description: 'A private, mood-led 3D memory gallery that turns a chapter of images and short video into a room worth revisiting.',
    longDescription: 'Shaloom is a calm, private 3D memory gallery. A person creates a chapter, adds PNG, WebP, GIF, or short MP4 moments, and returns through a composed room wall, slow orbit, or walk-inside view. It is designed as a personal ritual rather than a public feed, prompt-heavy creative tool, or paid-by-the-visit experience.\n\nPrivacy and predictable ownership sit at the center: chapters are private by default, media has clear format and size rules, optional metadata cleansing happens before R2 storage, and AI assistance is explicit rather than automatic. The product is powered by a Cloudflare Worker with D1 and R2, with Three.js for its three distinct room views and a two-dimensional fallback when WebGL is unavailable.',
    tags: ['Three.js', 'Cloudflare Workers', 'D1', 'R2', 'Private Media'],
    techStack: ['TanStack Start', 'Cloudflare Workers', 'Cloudflare D1', 'Cloudflare R2', 'Three.js', 'Stripe'],
    features: ['Private memory chapters', 'Room wall, Orbit, and Walk Inside views', 'PNG, WebP, GIF, and short MP4 support', 'User-controlled atmospheres and Studio backgrounds', 'Optional metadata cleansing', '2D fallback for unsupported WebGL'],
    url: "https://shaloom.space",
    status: 'live',
    updatedAt: '2026-09-02',
  },
{"slug": "zahari", "name": "Zahari", "description": "A responsive art app that turns major crypto news into artwork.", "longDescription": "A responsive art app that turns major crypto news into artwork.", "tags": [], "techStack": [], "features": [], "url": "https://zahari.ink", "status": "live", "updatedAt": "2026-10-15"},
{"slug": "meida", "name": "Meida", "description": "A marketing reflection tool that conveys news through 3D artwork while soothing emotions.", "longDescription": "A marketing reflection tool that conveys news through 3D artwork while soothing emotions.", "tags": [], "techStack": [], "features": [], "url": "https://meida.pendia-community.workers.dev/pricing", "status": "live", "updatedAt": "2026-10-15"},
{"slug": "yetzer", "name": "Yetzer", "description": "A challenge video app.", "longDescription": "A challenge video app.", "tags": [], "techStack": [], "features": [], "url": "https://www.yetzer.lol/quests", "status": "live", "updatedAt": "2026-10-15"},
{"slug": "katzar", "name": "Katzar", "description": "A free, private, temporary chat app designed to leave no trace.", "longDescription": "A free, private, temporary chat app designed to leave no trace.", "tags": [], "techStack": [], "features": [], "url": "https://katzar.site", "status": "live", "updatedAt": "2026-10-15"}
]
const FEATURED_SLUGS = ["nocative", "bid-ladders", "story-loom", "zahari", "meida", "yetzer", "katzar"]

// ── GET /api/projects ────────────────────
app.get('/api/projects', (c) => {
  const compact = PROJECTS.map(({ longDescription, techStack, features, ...rest }) => ({ ...rest }))
  // Sort: live first (by updatedAt desc), then in-development (by updatedAt desc)
  compact.sort((a, b) => {
    const featuredA = FEATURED_SLUGS.indexOf(a.slug)
    const featuredB = FEATURED_SLUGS.indexOf(b.slug)
    if (featuredA !== -1 || featuredB !== -1) {
      if (featuredA === -1) return 1
      if (featuredB === -1) return -1
      return featuredA - featuredB
    }
    if (a.status !== b.status) {
      return a.status === 'live' ? -1 : 1
    }
    return (b.updatedAt || '').localeCompare(a.updatedAt || '')
  })
  return c.json(compact)
})

// ── GET /api/projects/:slug ──────────────
app.get('/api/projects/:slug', (c) => {
  const slug = c.req.param('slug')
  const project = PROJECTS.find(p => p.slug === slug)
  if (!project) return c.json({ error: 'Not found' }, 404)
  return c.json(project)
})

// ── GET /api/projects/:slug/comments ─────
app.get('/api/projects/:slug/comments', async (c) => {
  const slug = c.req.param('slug')
  const { results } = await c.env.DB.prepare(
    'SELECT * FROM comments WHERE project_slug = ? ORDER BY created_at ASC'
  ).bind(slug).all()
  return c.json(results)
})

// ── GET /api/projects/:slug/announcements ──
app.get('/api/projects/:slug/announcements', async (c) => {
  const slug = c.req.param('slug')
  if (!PROJECTS.some(project => project.slug === slug)) return c.json({ error: 'Not found' }, 404)

  const { results } = await c.env.DB.prepare(
    'SELECT id, project_slug, title, content, media_key, media_alt, created_at FROM announcements WHERE project_slug = ? ORDER BY created_at DESC, id DESC LIMIT 20'
  ).bind(slug).all()
  return c.json(results)
})

// ── GET /api/announcement-media/* ───────────
app.get('/api/announcement-media/*', async (c) => {
  const key = decodeURIComponent(c.req.path.replace('/api/announcement-media/', ''))
  if (!key) return c.text('Not Found', 404)

  const announcement = await c.env.DB.prepare(
    'SELECT id FROM announcements WHERE media_key = ? LIMIT 1'
  ).bind(key).first()
  if (!announcement) return c.text('Not Found', 404)

  const object = await c.env.ANNOUNCEMENT_MEDIA.get(key)
  if (!object) return c.text('Not Found', 404)

  const headers = new Headers()
  headers.set('Cache-Control', 'public, max-age=3600')
  if (object.httpMetadata?.contentType) headers.set('Content-Type', object.httpMetadata.contentType)
  return new Response(object.body, { headers })
})

// ── POST /api/projects/:slug/comments ────
app.post('/api/projects/:slug/comments', async (c) => {
  const slug = c.req.param('slug')
  const body = await c.req.json<{ author: string; content: string; creator_secret?: string; parent_id?: string }>()
  const { author, content, creator_secret, parent_id } = body

  if (!author?.trim() || !content?.trim()) {
    return c.json({ error: 'Author and content required' }, 400)
  }

  const isCreator = creator_secret && creator_secret === c.env.CREATOR_SECRET ? 1 : 0

  const id = crypto.randomUUID()
  await c.env.DB.prepare(
    'INSERT INTO comments (id, project_slug, author, content, is_creator, parent_id) VALUES (?, ?, ?, ?, ?, ?)'
  ).bind(id, slug, author.trim(), content.trim(), isCreator, parent_id || null).run()

  return c.json({ id, is_creator: !!isCreator })
})

app.post('/api/projects/:slug/whitelist', async (c) => {
  c.header('Cache-Control', 'no-store')
  const slug = c.req.param('slug')
  if (!PROJECTS.some(p => p.slug === slug)) return c.json({ error: 'Not found' }, 404)
  const origin = c.req.header('Origin')
  if (origin && origin !== new URL(c.req.url).origin) return c.json({ error: 'Forbidden' }, 403)
  const body = await c.req.json().catch(() => null)
  const email = typeof body?.email === 'string' ? body.email.trim().toLowerCase() : ''
  const message = typeof body?.message === 'string' ? body.message.trim() : ''
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return c.json({ error: 'Enter a valid email address.' }, 400)
  if (message.length > 2000) return c.json({ error: 'Message must be 2,000 characters or fewer.' }, 400)
  const result = await c.env.DB.prepare('INSERT INTO whitelist (id, project_slug, email, message) VALUES (?, ?, ?, ?) ON CONFLICT(project_slug, email) DO NOTHING').bind(crypto.randomUUID(), slug, email, message || null).run()
  if (!result.meta.changes) return c.json({ error: 'This email has already joined this product’s whitelist.' }, 409)
  return c.json({ success: true }, 201)
})

app.post('/api/projects/:slug/whitelist/admin', async (c) => {
  c.header('Cache-Control', 'no-store')
  const slug = c.req.param('slug')
  if (!PROJECTS.some(p => p.slug === slug)) return c.json({ error: 'Not found' }, 404)
  const origin = c.req.header('Origin')
  if (origin && origin !== new URL(c.req.url).origin) return c.json({ error: 'Forbidden' }, 403)
  if (!c.env.USER_PASSWORD) return c.json({ error: 'Admin access is not configured yet.' }, 503)
  const body = await c.req.json().catch(() => null)
  if (typeof body?.password !== 'string' || body.password.length > 1024) return c.json({ error: 'Incorrect password.' }, 401)
  const hash = async (value: string) => new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value)))
  const [given, expected] = await Promise.all([hash(body.password), hash(c.env.USER_PASSWORD)])
  let difference = 0
  for (let i = 0; i < expected.length; i++) difference |= given[i] ^ expected[i]
  if (difference) return c.json({ error: 'Incorrect password.' }, 401)
  const { results } = await c.env.DB.prepare('SELECT email, message, created_at FROM whitelist WHERE project_slug = ? ORDER BY created_at DESC, id DESC').bind(slug).all()
  return c.json({ total: results.length, entries: results })
})

// ── SPA catch-all ──
// Catch-all: 404 for unknown API routes, SPA for everything else
app.all('*', async (c) => {
  const url = new URL(c.req.url)
  if (url.pathname.startsWith('/api/')) return c.text('Not Found', 404)
  return c.env.ASSETS.fetch(c.req.raw)
})

export default app
