import { Hono } from 'hono'

export interface Env {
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
    slug: 'nocative', name: 'Fiction Hall - A Reflection of your inner temples',
    description: 'Private-first fiction hall for writing, publishing, and reader-supported chapters with durable ownership, recovery, and paid access.',
    longDescription: 'Fiction Hall is a private-first writing and publishing space for authors who want a place where fragments, chapters, collections, and readers can meet without turning the work into a public performance feed. Writers create collections, draft and revise chapters in a rich editor, and choose whether a chapter is free, rented, or permanently unlocked.\n\nThe platform combines reader-supported publishing with practical author safeguards: username-first accounts, TOTP, recovery questions, private notes, Stripe payments, creator payouts, and clear rental or permanent-access rules. It is built with React + Vite, Hono on Cloudflare Workers, D1, Stripe, LiveKit, and a Markdown-capable writing surface.',
    tags: ['Hono', 'D1', 'React', 'Vite', 'Stripe', 'TOTP', 'Cloudflare Workers'],
    techStack: ['Hono (Workers API)', 'Cloudflare D1 (SQLite)', 'React + Vite (frontend)', 'Stripe Checkout Sessions', 'ReactQuill (rich text editor)', 'bcryptjs (password hashing)', 'TOTP (custom implementation)'],
    features: ['Collection creation with genres/labels', 'Rich text chapter editor with autosave polling', 'Per-collection pricing ($14+/yr rental, $21+/perm)', 'Free/premium chapter toggle (3 free minimum)', 'Stripe paywall for premium content', 'TOTP two-factor authentication', 'Security Q&A account recovery', 'Live username/display availability check', 'Like/heart system for chapters', 'Recent views tracking on profile', 'Author chapter list on profile', 'Dark/light theme toggle', 'Full Terms & Privacy pages from nocative.com'],
    url: 'https://nocative.pendia-community.workers.dev/why',
    status: 'live',
    updatedAt: '2026-05-12',
  },
{
    slug: 'plan-sanity', name: 'Plan Sanity Check',
    description: 'Anti-productivity tool — paste your daily plan, AI classifies tasks into Keep/Move/Cut with honest time estimates.',
    longDescription: 'Plan Sanity is the first tool designed to tell you to do LESS, not more. Paste your daily todo list into the textarea, and an AI reviews each item: KEEP (doable today), MOVE (important but reschedule), or CUT (drop it). It also estimates realistic hours vs your planned hours — most people plan 8h of work when they only have 5h of usable time.\n\nBuilt as a single-page React app on Cloudflare Workers with Stripe credit packs ($5-$20), TOTP two-factor auth, and username-based recovery. No subscription — credits never expire.',
    tags: ['Hono', 'D1', 'GPT-4o-mini', 'Stripe', 'TOTP', 'React', 'Cloudflare Workers'],
    techStack: ['Hono (Workers API)', 'Cloudflare D1 (SQLite)', 'GPT-4o-mini via OpenRouter', 'Stripe Checkout Sessions', 'React + Vite (frontend)', 'TOTP (custom SHA-1 HMAC)', 'TypeScript'],
    features: ['AI task classification: Keep / Move / Cut with reasons', 'Realistic time estimate vs planned hours comparison', 'Free 3 checks, then credit packs ($5/50, $10/120, $20/300 checks)', 'Optional TOTP two-factor authentication', 'Username + passphrase account recovery (no email needed)', 'Credits never expire — no subscription model', 'Mobile-friendly single-page React app'],
    url: 'https://plan-sanity.pendia-community.workers.dev',
    status: 'live',
    updatedAt: '2026-05-08',
  },
{
    slug: 'fable-maker', name: 'Fable Maker - Pipe Dream built on Moon',
    description: 'Turn a small idea into a story, song, or short video while keeping the characters, facts, and creative decisions worth returning to.',
    longDescription: 'Fable Maker is a user-operated AI media studio for turning an idea into story text, songs, or short dramatic video. Its fast Scratch flow lets a creator choose an output type, duration, and style, then generate asynchronously, review the result, download it, remix it, or try again without having to manage provider routing or background jobs.\\n\\nIts longer-term value is a creator-owned World: confirmed characters, places, objects, relationships, reference assets, and Canon facts that can be deliberately reused in later generations. Creative Contracts make the intended constraints and maximum estimated cost visible before an expensive generation; accepted work can become reliable creative context instead of another isolated file. The current stack uses React + Vite, Hono on Cloudflare Workers, D1, R2, Queues, OpenRouter, and Stripe.',
    tags: ['Hono', 'D1', 'R2', 'OpenRouter', 'Fal.ai', 'ElevenLabs', 'Stripe', 'Cloudflare Workers'],
    techStack: ['Hono (Workers API)', 'Cloudflare D1 (SQLite)', 'Cloudflare R2 (object storage)', 'OpenRouter (Gemini text generation)', 'Fal.ai (Flux Schnell image generation)', 'ElevenLabs (TTS narration)', 'Stripe Checkout Sessions'],
    features: ['AI story generation from prompt (OpenRouter Gemini)', 'Scene-based image generation via Fal.ai Flux Schnell', 'Audio narration via ElevenLabs TTS', 'Multiple output types: text, text+images, full narrated story', 'Credit system with Stripe purchase ($5/100cr, $20/500cr, $50/1500cr)', 'Download as TXT, MD, or MP3', 'Custom JWT auth (no third-party auth)'],
    url: 'https://fable-maker.pendia-community.workers.dev/',
    status: 'live',
    updatedAt: '2026-05-13',
  },
{
    slug: 'outside-docker', name: 'OutsideDocker',
    description: 'Privacy-respecting evidence integrity for human cases and machine events, with receipts, event chains, scoped verification, and Polygon anchoring.',
    longDescription: 'OutsideDocker helps suppliers prove that a record was committed, ordered, signed, and not silently changed after capture, without asking them to hand original files to the infrastructure provider. Track H supports human case records and browser-side hashing; Track M accepts canonical machine records through scoped API keys with idempotency and rate limits; verifiers receive only the published evidence scope they need.\n\nThe product makes proof layers explicit: receipt signatures, event-chain proof, manifest binding, content commitment, Merkle inclusion, and Polygon batch anchors. Originals and passcodes stay outside the Worker, while D1 holds immutable evidence facts, Durable Objects serialize chain writes, and Ed25519-signed receipts enable independent verification. OutsideDocker proves integrity and sequence, not that an underlying statement or file is inherently true.',
    tags: ['Hono', 'Cloudflare Workers', 'D1', 'SHA-256', 'Hash Chains', 'Polygon'],
    techStack: ['TypeScript + Hono (Workers API)', 'Cloudflare D1 (SQLite)', 'SHA-256 and hash-chain proofs', 'Merkle trees', 'Polygon anchoring', 'React + Vite (dashboard)'],
    features: ['Human document event capture via Track H', 'Machine log capture via Track M', 'SHA-256 content integrity proofs', 'Hash-chain sequence integrity', 'Merkle proof generation and Polygon anchoring', 'Public verification flow', 'Chain-of-custody PDF reports', 'API keys and passcode-protected records'],
    url: 'https://outside-docker-sol-app.pendia-community.workers.dev/',
    status: 'live',
    updatedAt: '2026-08-16',
  },
{
    slug: 'still-kinetic', name: 'Still Kinetic',
    description: 'Configurable, usage-triggered billing for web, mobile, desktop, server, CLI, and agent products, with caps and Stripe Connect enforcement.',
    longDescription: 'Still Kinetic is a developer platform for turning measurable product interactions into usage-triggered billing. Teams select what to meter, set a threshold and charge for each metric, connect Stripe, and use an SDK in browser, React Native, desktop, API, CLI, or agent environments.\n\nThe management application owns threshold and payment enforcement, while SDKs observe usage and surface access decisions. It supports visit-scoped cumulative metrics, repeated threshold units with idempotency identities, explicit end-user spending caps, Stripe Connect routing, and actionable states such as payment required, cap reached, inactive subscription, and connect required.',
    tags: ['Cloudflare Workers', 'D1', 'Stripe Connect', 'SDK', 'Usage Billing'],
    techStack: ['Cloudflare Workers (management API)', 'Cloudflare D1 (configuration and audit data)', 'Stripe Connect (payment routing)', 'Browser, React Native, Desktop, API, CLI, and agent SDKs'],
    features: ['Configurable usage metrics and charge thresholds', 'End-user card consent and spending caps', 'Visit-scoped tracking and idempotent repeated charges', 'Server-side access decisions', 'Cross-platform SDK family', 'Developer subscription and Stripe Connect management'],
    url: 'https://still-kinetic.pendia-community.workers.dev/guide',
    status: 'live',
    updatedAt: '2026-09-02',
  },
{
    slug: 'story-loom', name: 'Story Loom',
    description: 'A private, mood-led 3D memory gallery that turns a chapter of images and short video into a room worth revisiting.',
    longDescription: 'Story Loom is a calm, private 3D memory gallery. A person creates a chapter, adds PNG, WebP, GIF, or short MP4 moments, and returns through a composed room wall, slow orbit, or walk-inside view. It is designed as a personal ritual rather than a public feed, prompt-heavy creative tool, or paid-by-the-visit experience.\n\nPrivacy and predictable ownership sit at the center: chapters are private by default, media has clear format and size rules, optional metadata cleansing happens before R2 storage, and AI assistance is explicit rather than automatic. The product is powered by a Cloudflare Worker with D1 and R2, with Three.js for its three distinct room views and a two-dimensional fallback when WebGL is unavailable.',
    tags: ['Three.js', 'Cloudflare Workers', 'D1', 'R2', 'Private Media'],
    techStack: ['TanStack Start', 'Cloudflare Workers', 'Cloudflare D1', 'Cloudflare R2', 'Three.js', 'Stripe'],
    features: ['Private memory chapters', 'Room wall, Orbit, and Walk Inside views', 'PNG, WebP, GIF, and short MP4 support', 'User-controlled atmospheres and Studio backgrounds', 'Optional metadata cleansing', '2D fallback for unsupported WebGL'],
    url: 'https://story-loom.pendia-community.workers.dev/app',
    status: 'live',
    updatedAt: '2026-09-02',
  },
{
    slug: 'bid-ladders', name: 'BidLadders',
    description: 'A product-level marketplace and discovery board where founders can list one product for discovery or a private acquisition process.',
    longDescription: 'BidLadders is a structured marketplace for internet products. A founder can publish a single product without implying that their whole company, Stripe account, or other products are for sale. Products can remain discoverable without being for sale, or make evidence available to serious buyers and open a private deal room when an acquisition conversation is appropriate.\n\nThe board maintains one global order across visual ladders. Early free listings earn visibility, while founders can pay for a clearly labeled rank or a 24-hour carousel placement. The product keeps evidence, discovery, negotiation, and sale readiness connected while refusing to confuse ranking with quality or to present itself as an escrow service.',
    tags: ['Marketplace', 'Cloudflare Workers', 'D1', 'Stripe', 'Product Discovery'],
    techStack: ['Svelte', 'Cloudflare Workers', 'Cloudflare D1', 'Stripe', 'Private deal rooms'],
    features: ['Product-level listings', 'Discovery-only or for-sale state', 'Global ladder ordering', 'Labeled paid rank and carousel placements', 'Revenue evidence review', 'Private buyer and seller deal rooms'],
    url: 'https://lbl-app.pendia-community.workers.dev/product/2',
    status: 'live',
    updatedAt: '2026-09-02',
  },
{
    slug: 'hey-issac', name: 'heyIssac',
    description: 'A calm weekly growth companion for small businesses: understand discovery signals, rank the next useful action, and keep human approval.',
    longDescription: 'heyIssac is a small-business growth companion for founders who need a clear weekly place to understand what people can find, what is missing, and what action is worth doing next. It turns scattered website, discovery, and marketing signals into a short, comprehensible list rather than another noisy dashboard.\n\nThe product keeps the human in charge. It combines growth diagnosis, ranked action planning, public evidence, and approval before public edits or promises are made. Username-first authentication and optional recovery methods support a practical, approachable workspace that is lighter than enterprise SEO software but more structured than a generic chatbot.',
    tags: ['Cloudflare Workers', 'Growth', 'Small Business', 'D1', 'Planning'],
    techStack: ['Cloudflare Workers', 'Cloudflare D1', 'Username-first authentication', 'JWT sessions'],
    features: ['Public discovery signal checks', 'Ranked growth actions', 'Human approval before public changes', 'Weekly progress rhythm', 'Plain-language recommendations', 'Account recovery options'],
    url: 'https://hey-issac.pendia-community.workers.dev/about',
    status: 'live',
    updatedAt: '2026-09-02',
  }
]

const FEATURED_SLUGS = ['fable-maker', 'nocative', 'outside-docker', 'still-kinetic', 'story-loom', 'bid-ladders', 'hey-issac', 'plan-sanity']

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

// ── SPA catch-all ──
const SPA_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Glueing Paddles — Project Browser</title>
  <style>* { margin: 0; padding: 0; box-sizing: border-box; }</style>
  <script type="module" crossorigin src="/assets/index-BK4Mje7t.js"></script>
</head>
<body>
  <div id="root"></div>
</body>
</html>`

// Catch-all: 404 for unknown API routes, SPA for everything else
app.all('*', async (c) => {
  const url = new URL(c.req.url)
  if (url.pathname.startsWith('/api/')) return c.text('Not Found', 404)
  return c.html(SPA_HTML)
})

export default app
