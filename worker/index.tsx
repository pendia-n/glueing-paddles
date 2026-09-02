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
  // ══════════════════════════════════════════════
  // DEPLOYED / LIVE — sorted by updatedAt DESC
  // ══════════════════════════════════════════════
  {
    slug: 'rulerhorseback-todo-gui', name: 'RulerHorseback Todo GUI',
    description: 'Desktop todo app built with Tauri + Rust + SQLite. Credit-based monetization for edits/deletes, Stripe credit packs, and Scrypted invoice generation.',
    longDescription: 'A native desktop todo application built with Tauri v2 (Rust backend + HTML/CSS/JS frontend). Features credit-based monetization: 50 free credits on registration, edits cost credits (1st free, 4cr edits 2-5, 10cr 6th+), deletes cost credits (10cr <7/week, 50cr 7+/week). Users can purchase credit packs via a Cloudflare Worker storefront with Stripe ($4/100cr, $10/300cr, $25/1000cr). Includes categories, overdue highlighting, a "View All Todos" modal with search/filter, and Scrypted invoice generation.\\n\\nTech stack: Tauri v2 (Rust), SQLite (via rusqlite), HTML/CSS/JS frontend, Cloudflare Workers API (Hono + D1) for Stripe purchases.',
    tags: ['Tauri', 'Rust', 'SQLite', 'Desktop', 'Stripe', 'Cloudflare Workers'],
    techStack: ['Tauri v2 (Rust backend)', 'SQLite (rusqlite)', 'Vanilla HTML/CSS/JS (frontend)', 'Cloudflare Workers (Hono + D1)', 'Stripe Checkout Sessions'],
    features: ['Credit-based monetization (edits/deletes cost credits)', 'Free 50 credits on registration', 'Stripe credit packs ($4/100cr, $10/300cr, $25/1000cr)', 'Todo categories with color labels', 'Upcoming todo list with live countdown', 'View All Todos modal with search/filter (90% window size)', 'Overdue highlighting with completed toggle', 'Local-first SQLite — no cloud dependency for core app'],
    url: 'https://rulerhorseback-api.pendia-community.workers.dev',
    status: 'live',
    updatedAt: '2026-05-13',
  },
  {
    slug: 'dreamweaver', name: 'DreamWeaver — Lucid-ise your dream - Forever!!!',
    description: 'AI-powered dream interpretation app — Jungian analysis via Gemini, Stable Diffusion visuals, credit system, and Stripe. Rebuilt from Express+Firebase to Cloudflare Worker.',
    longDescription: 'DreamWeaver is a reverie-as-a-service app for interpreting dreams using Jungian analysis. Submit a dream, and the Worker sends it to Gemini AI for a rich interpretation. Optionally generates dream visuals via HuggingFace Stable Diffusion with Pollinations.ai fallback. Features a Peek Board for collective unconscious signal analysis, a Summary Oracle for synthesizing dream patterns, and a credit-based system (1 credit per interpretation, 50 free on registration).\\n\\nOriginally built as an Express server + Firebase app, rebuilt from scratch as a Cloudflare Worker with Hono, D1 for persistence, and the React frontend served as static assets.',
    tags: ['Hono', 'D1', 'Gemini', 'HuggingFace', 'React', 'Vite', 'Stripe', 'Cloudflare Workers'],
    techStack: ['Hono (Workers API)', 'Cloudflare D1 (SQLite)', 'Google Gemini AI', 'HuggingFace Stable Diffusion', 'React + Vite (frontend)', 'Stripe Checkout'],
    features: ['Jungian dream interpretation via Gemini AI', 'Dream visuals via Stable Diffusion + Pollinations fallback', 'Credit system (1 credit per interpretation) with Stripe purchases', 'Dream history saved in D1', 'Peek Board for collective unconscious signal analysis', 'Summary Oracle for dream pattern synthesis', 'Simple username/password auth with JWT', 'Dark theme, responsive React UI'],
    url: 'https://dreamweaver.pendia-community.workers.dev',
    status: 'live',
    updatedAt: '2026-05-13',
  },
  {
    slug: 'dream-consort', name: 'Dream Consort - AI Mystic Lunatic',
    description: 'AI dream interpretation with multiple psychological lenses (Jung, Laozi, Paul, Valentinus). 15 free credits on signup, credit packs via Stripe.',
    longDescription: 'Dream Consort is a kaleidoscopic dream oracle for the sleepless and the outcast, where only the beautifully ungovernable can read the weather inside your troubled mind. It interprets dreams through multiple psychological and spiritual lenses: Jungian archetypes, Laozi (Taoist), Paul (Biblical), and Valentinus (Gnostic), letting each lens cast a different color across the same midnight vision. Features 15 free credits on signup, with credit packs via Stripe ($4.99/30cr, $9.99/100cr, $19.99/300cr). Built as a Cloudflare Worker with Hono, D1, and React + Vite frontend.',
    tags: ['Hono', 'D1', 'OpenRouter', 'React', 'Vite', 'Stripe', 'Cloudflare Workers', 'PWA'],
    techStack: ['Hono (Workers API)', 'Cloudflare D1 (SQLite)', 'OpenRouter (multi-model AI)', 'React + Vite (frontend)', 'Stripe Checkout'],
    features: ['Multi-lens dream interpretation (Jung, Laozi, Paul, Valentinus)', '15 free credits on signup', 'Credit packs via Stripe ($4.99/30cr, $9.99/100cr, $19.99/300cr)', 'Dream history saved in D1', 'Username/password auth with JWT', 'PWA with dark theme'],
    url: 'https://dream-consort.pendia-community.workers.dev',
    status: 'live',
    updatedAt: '2026-05-17',
  },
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
    slug: 'contract-detector', name: 'Contract Red Flag Detector',
    description: 'Upload a PDF, TXT, or DOCX contract — AI finds red flags, green flags, and negotiation tips with section-numbered citations.',
    longDescription: 'A tool for freelancers who sign contracts without a lawyer. Upload a PDF, TXT, or DOCX contract (NDA, SOW, freelance agreement), and AI analyzes it for red flags (auto-renewal, one-sided indemnification, net-90 payment terms, IP assignment before payment), green flags, and negotiation tips. Results are section-numbered and cite the actual contract language. Client-side file parsing means contracts never leave your device until you choose to analyze them.\n\nStack: React + Vite SPA on Cloudflare Workers Assets, Hono backend with D1 SQLite, OpenRouter AI (model routing by credit balance), Stripe credit packs, pdf.js + mammoth for client-side file parsing.',
    tags: ['Hono', 'D1', 'OpenRouter', 'React', 'Stripe', 'Cloudflare Workers', 'pdf.js'],
    techStack: ['Hono (Workers API)', 'Cloudflare D1 (SQLite)', 'OpenRouter (AI analysis with model routing)', 'React + Vite (frontend)', 'Stripe Checkout', 'pdf.js (PDF parsing)', 'mammoth (DOCX parsing)'],
    features: ['PDF, TXT, DOCX upload via drag & drop', 'Client-side text extraction (privacy-first)', 'Paste contract text directly', 'AI analysis with section-numbered citations', '3-column results: Red Flags / Green Flags / Negotiation Tips', 'Severity ratings (high/medium/low)', '1 free scan, then credit packs ($5/50, $10/120, $20/300)', 'Model routing: more credits = smarter AI', 'Scan history dashboard', 'TOTP two-factor auth'],
    url: 'https://hotwheel-unbind.pendia-community.workers.dev',
    status: 'live',
    updatedAt: '2026-05-12',
  },
  {
    slug: 'warpreceipt', name: 'Warpreceipt',
    description: 'Receipt/transaction tracker — email-based expense capture via IMAP, auto-categorization, Stripe subscription plans.',
    longDescription: 'A receipt and transaction tracking service that captures expenses directly from email (IMAP). Parses email receipts, auto-categorizes transactions, tracks subscriptions, and exports reports. Built with Cloudflare Workers + D1. Supports free tier with limited transactions and paid plans via Stripe.',
    tags: ['Hono', 'D1', 'React', 'Stripe', 'IMAP', 'Cloudflare Workers'],
    techStack: ['Hono (Workers API)', 'Cloudflare D1 (SQLite)', 'React + Vite (frontend)', 'IMAP email parsing', 'Stripe (subscriptions)'],
    features: ['Email-based receipt capture via IMAP', 'Auto-categorization of transactions', 'Subscription tracking', 'Free and paid plans via Stripe', 'Export reports'],
    url: 'https://warpreceipt.pendia-community.workers.dev',
    status: 'live',
    updatedAt: '2026-05-12',
  },
  {
    slug: 'feralsignal', name: 'FeralSignal',
    description: 'Offline peer-to-peer messaging — E2E encrypted chat rooms via Cloudflare Worker relay. ECDH P-256 + AES-GCM, no accounts needed.',
    longDescription: 'FeralSignal is an offline-capable peer-to-peer messaging tool. Users join a room, discover peers via Cloudflare Worker API, and exchange E2E-encrypted messages relayed through D1. No accounts, no phone numbers — just a room name and a browser. Uses Web Crypto API (ECDH P-256 keypair + AES-GCM) for encryption. Messages are buffered in D1 for recipients who are temporarily offline. Designed for disaster scenarios, protests, remote travel, or any situation where cellular networks are unreliable.\n\nStack: Vanilla HTML/CSS/JS PWA (no framework), Cloudflare Worker API, Cloudflare D1 for message relay buffer, Web Crypto API for E2E encryption.',
    tags: ['PWA', 'Cloudflare Workers', 'D1', 'E2E Encryption', 'Web Crypto API', 'ECDH', 'AES-GCM'],
    techStack: ['Vanilla JS PWA', 'Cloudflare Workers (API)', 'Cloudflare D1 (message buffer)', 'Web Crypto API (ECDH P-256 + AES-GCM)', 'Service Worker (offline caching)'],
    features: ['Room-based peer discovery (announce/peers endpoints)', 'E2E encryption via Web Crypto API (ECDH P-256 + AES-GCM)', 'Message relay via Cloudflare Worker + D1', 'No accounts or phone numbers needed', 'PWA installable, works offline via Service Worker', 'Message history in localStorage (200 msg limit)', 'Auto peer discovery (8s) and message polling (5s)', 'Online/offline status and toast notifications'],
    url: 'https://feral-signal.pages.dev',
    status: 'live',
    updatedAt: '2026-05-11',
  },
  {
    slug: 'marginmeter', name: 'MarginMeter',
    description: 'AI margin analysis tool for e-commerce — analyze product margins, suggest optimizations, track profitability.',
    longDescription: 'An AI-powered margin analysis tool for e-commerce businesses. Upload product data, get margin analysis with optimization suggestions, and track profitability trends over time. Built for Amazon sellers and direct-to-consumer brands who need to understand where their margin is going.',
    tags: ['Hono', 'D1', 'OpenRouter', 'React', 'Cloudflare Workers'],
    techStack: ['Hono (Workers API)', 'Cloudflare D1 (SQLite)', 'OpenRouter (LLM analysis)', 'React + Vite (frontend)'],
    features: ['Product margin calculation', 'AI optimization suggestions', 'Profitability trend tracking', 'Cost breakdown analysis'],
    url: 'https://marginmeter.pendia-community.workers.dev',
    status: 'live',
    updatedAt: '2026-05-10',
  },
  {
    slug: 'opalmine', name: 'OpalMine',
    description: 'Passive construction waste audit from Street View — AI identifies materials, estimates salvage value, finds local buyers. React + Hono + D1 + OpenRouter.',
    longDescription: 'OpalMine lets general contractors and demolition crews get a construction waste audit without an expensive ($500+) manual site visit. Enter an address, and it pulls Google Street View imagery, sends it to OpenRouter vision AI to identify salvageable materials (brick, lumber, metal, copper, tile, glass, fixtures), estimates quantities via surface-area heuristics, calculates a salvage value range, and maps nearby salvage buyers.\n\nFree tier: 1 scan per account. Paid: $10 Deep Scan with PDF report, $19/mo Pro (20 sites/month), $79/mo Portfolio (unlimited). Built on Cloudflare Pages (React+Vite) + Workers (Hono) + D1.',
    tags: ['React', 'Vite', 'Hono', 'D1', 'OpenRouter', 'Stripe', 'Cloudflare Pages'],
    techStack: ['React + Vite (Cloudflare Pages)', 'Hono (Workers API)', 'Cloudflare D1 (SQLite)', 'OpenRouter (vision AI)', 'OpenStreetMap Nominatim (geocoding)', 'Stripe (payments)'],
    features: ['Address input / pin drop for construction site', 'OpenStreetMap imagery + user-uploaded photos', 'AI material identification (brick, lumber, metal, copper, tile, glass, fixtures)', 'Quantity estimation with surface-area heuristics', 'Salvage value range calculation', 'Nearby salvage buyer directory lookup', 'Free tier: 1 free scan per account', 'Paid: $10 Deep Scan with PDF report, $19/mo Pro, $79/mo Portfolio'],
    url: 'https://opalmine.pages.dev',
    status: 'live',
    updatedAt: '2026-05-10',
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
    slug: 'proofofabsence', name: 'ProofOfAbsence',
    description: 'Prove you didn\'t do something. Cryptographic proof-of-absence service — submit a claim, get a verifiable hash + timestamp. Built on Cloudflare Worker + D1.',
    longDescription: 'ProofOfAbsence lets you prove you didn\'t do something. Submit a claim like "I did not access the production database between 2-4 PM on May 20" and the system generates a cryptographic proof (SHA-256 hash + timestamp) stored immutably in D1. Anyone can later verify that proof by providing the original claim text, timestamp, and nonce. Use cases: legal alibis, insurance claims, compliance audits, reputation defense. In a world obsessed with proving what happened, this proves what didn\'t.',
    tags: ['Hono', 'D1', 'Cloudflare Workers', 'Cryptography'],
    techStack: ['Hono (Workers API)', 'Cloudflare D1 (SQLite)', 'React + Vite (frontend)', 'SHA-256 (crypto)'],
    features: ['Submit absence claims with cryptographic hashing', 'Immutable proof storage in D1', 'Public verification endpoint (claim + timestamp + nonce)', 'Free tier with limited proofs', 'Credit packs via Stripe', 'REST API for programmatic use'],
    url: 'https://proof-of-absence.pendia-community.workers.dev',
    status: 'live',
    updatedAt: '2026-05-21',
  },
  // ══════════════════════════════════════════════
  // IN DEVELOPMENT — sorted by updatedAt DESC
  // ══════════════════════════════════════════════
  {
    slug: 'canarypages', name: 'CanaryPages',
    description: 'Publish canonical fact packs for AI answer engines. Entity profiles, fact records, one-credit source-pack generation with llms.txt, JSON-LD, Markdown.',
    longDescription: 'CanaryPages is a Cloudflare Worker + D1 web app for publishing self-authored canonical fact packs for AI answer engines and human readers. Features username/password auth, D1-backed users/sessions/entities/facts/credits, server-rendered dashboard for creating entity profiles and fact records, public canonical pages at /p/:slug, one-credit source-pack generation with deterministic llms.txt, JSON-LD, Markdown, FAQ HTML, policy note, and manifest sections. Stripe Checkout for credit purchases.',
    tags: ['Hono', 'D1', 'React', 'Vite', 'Stripe', 'Cloudflare Workers'],
    techStack: ['Hono (Workers API)', 'Cloudflare D1 (SQLite)', 'React + Vite (frontend)', 'Stripe Checkout'],
    features: ['Entity profile creation', 'Fact record management', 'Public canonical pages at /p/:slug', 'One-credit source-pack generation', 'llms.txt, JSON-LD, Markdown output', 'Stripe credit purchases'],
    url: 'https://canarypages.pendia-community.workers.dev',
    status: 'in-development',
    updatedAt: '2026-05-16',
  },
  {
    slug: 'compost', name: 'Compost',
    description: 'GitHub issue auto-aging for solo maintainers. Automatically ages and categorizes stale GitHub issues.',
    longDescription: 'Compost is a Cloudflare Worker that helps solo maintainers manage GitHub issues by auto-aging stale issues. Connects to GitHub API, tracks issue age, and provides actionable insights for issue triage. Built with Hono + D1.',
    tags: ['Hono', 'D1', 'GitHub API', 'Cloudflare Workers'],
    techStack: ['Hono (Workers API)', 'Cloudflare D1 (SQLite)', 'GitHub API'],
    features: ['GitHub issue auto-aging', 'Stale issue detection', 'Issue triage dashboard', 'Solo maintainer focused'],
    url: null,
    status: 'in-development',
    updatedAt: '2026-05-15',
  },
  {
    slug: 'dockdocket', name: 'DockDocket',
    description: 'Claim-evidence web app for independent retailers. Captures shipment discrepancies and generates supplier-ready claim packets.',
    longDescription: 'DockDocket is a claim-evidence web application for independent retailers and small distributors that lose money from shipment shortages, damages, and wrong-SKU deliveries. Captures receiving events in structured form and turns them into supplier-ready claim packets. Features username/password auth, organization/workspace setup, shipment creation, discrepancy line items, claim packet generation, and claim status tracking.',
    tags: ['Hono', 'D1', 'Cloudflare Workers', 'Logistics'],
    techStack: ['Hono (Workers API)', 'Cloudflare D1 (SQLite)', 'React + Vite (frontend)'],
    features: ['Shipment creation with supplier reference', 'Discrepancy line items (shortage, damage, wrong SKU)', 'Claim packet generation with downloadable reports', 'Claim status tracking', 'Organization/workspace support'],
    url: null,
    status: 'in-development',
    updatedAt: '2026-05-15',
  },
  {
    slug: 'glazeledger', name: 'GlazeLedger',
    description: 'Glaze recipe and kiln firing tracker for ceramic artists. Records recipes, firings, test-tile results, with public result cards and label exports.',
    longDescription: 'GlazeLedger is a Cloudflare Worker + D1 web app for ceramic artists and small pottery studios. Records glaze recipes, kiln firings, and test-tile results. Produces private dashboards, opt-in public result cards at /p/:slug, CSV export, and printable label sheets. Features username/password auth, opaque session tokens, credit events for label exports, and structured JSON logging.',
    tags: ['Hono', 'D1', 'Cloudflare Workers', 'Ceramics'],
    techStack: ['Hono (Workers API)', 'Cloudflare D1 (SQLite)', 'Server-rendered HTML/CSS'],
    features: ['Glaze recipe CRUD', 'Kiln firing records', 'Test-tile result tracking', 'Opt-in public result cards', 'Label exports (credit-based)', 'CSV export for user data'],
    url: null,
    status: 'in-development',
    updatedAt: '2026-05-16',
  },
  {
    slug: 'parcellock', name: 'ParcelLock',
    description: 'Delivery utility for freelancers — upload files to vaults, mint single-use expiring download tokens with auditable receipt trail.',
    longDescription: 'ParcelLock is a delivery utility for freelancers and tiny studios. Upload a deliverable into a vault, then mint single-use, expiring download tokens to hand off files with an auditable receipt trail. Features Cloudflare Worker + D1 + R2, username/password auth, vault management, token minting with credit burn, and one-time download links.',
    tags: ['Hono', 'D1', 'R2', 'Stripe', 'Cloudflare Workers'],
    techStack: ['Hono (Workers API)', 'Cloudflare D1 (SQLite)', 'Cloudflare R2 (file storage)', 'Stripe Checkout'],
    features: ['File upload to vaults', 'Single-use expiring download tokens', 'Auditable receipt trail', 'Credit-based token minting', 'One-time download links'],
    url: 'https://parcellock.pendia-community.workers.dev',
    status: 'in-development',
    updatedAt: '2026-05-16',
  },
  {
    slug: 'scrapnote', name: 'ScrapNote',
    description: 'Dead bookmarks become living wikis. Auto-organizes bookmarks into topic-based wiki pages that can be shared, forked, and annotated.',
    longDescription: 'ScrapNote solves the problem of bookmark graveyards — hundreds of unorganized, forgotten browser bookmarks. Automatically organizes bookmarks into topic-based wiki pages that can be shared, forked, and annotated collaboratively. Targets knowledge workers, developers, curators, and students.',
    tags: ['Hono', 'D1', 'Cloudflare Workers', 'Bookmarks'],
    techStack: ['Hono (Workers API)', 'Cloudflare D1 (SQLite)', 'React + Vite (frontend)'],
    features: ['Bookmark import and auto-organization', 'Topic-based wiki pages', 'Shareable and forkable collections', 'Collaborative annotation', 'Search and filter'],
    url: null,
    status: 'in-development',
    updatedAt: '2026-05-15',
  },
  {
    slug: 'scopemint', name: 'ScopeMint',
    description: 'React + Vite + Hono + Cloudflare Workers template project. Full-stack development setup with edge deployment.',
    longDescription: 'ScopeMint is a full-stack template project built with React, Vite, Hono, and Cloudflare Workers. Provides a minimal setup for building modern web applications at the edge with hot module replacement, TypeScript support, and zero-config deployment.',
    tags: ['React', 'Vite', 'Hono', 'Cloudflare Workers'],
    techStack: ['React + Vite', 'Hono (Workers API)', 'Cloudflare Workers'],
    features: ['Full-stack development setup', 'Hot module replacement', 'TypeScript support', 'Edge deployment'],
    url: null,
    status: 'in-development',
    updatedAt: '2026-05-16',
  },
  {
    slug: 'tetherbell', name: 'TetherBell',
    description: 'Personal safety check-in network. Zero-surveillance, browser-based safety alerts — no GPS, no app install, trigger-only notifications.',
    longDescription: 'TetherBell is a personal safety check-in network that lets users declare "I am safe" without being tracked. Zero surveillance (no GPS, no location tracking), browser-based (no app install), asynchronous (contacts don\'t need to be online), and trigger-only alerts (no noise unless something is wrong). Targets solo travelers, hikers, late-night workers, and people living alone.',
    tags: ['React', 'Cloudflare Workers', 'D1', 'Safety', 'PWA'],
    techStack: ['React PWA', 'Cloudflare Workers', 'Cloudflare D1'],
    features: ['Zero-surveillance safety check-in', 'Browser-based (no app install)', 'Asynchronous alerts', 'Trigger-only notifications', 'No GPS or location tracking'],
    url: null,
    status: 'in-development',
    updatedAt: '2026-05-15',
  },
  {
    slug: 'vinylvault', name: 'VinylVault',
    description: 'Desktop provenance documentation tool for physical media collectors. Rust/Tauri desktop app + Cloudflare Worker API.',
    longDescription: 'VinylVault is a desktop provenance documentation tool for physical media collectors. Features a Rust/Tauri desktop GUI with SQLite for local data, plus a Cloudflare Worker API (Hono + D1) for cloud sync. Tracks collection metadata, condition, provenance, and value.',
    tags: ['Rust', 'Tauri', 'Hono', 'D1', 'SQLite', 'Cloudflare Workers'],
    techStack: ['Rust/Tauri (desktop GUI)', 'SQLite (local)', 'Hono (Workers API)', 'Cloudflare D1 (cloud sync)'],
    features: ['Desktop provenance tracking', 'Physical media collection management', 'Condition and value tracking', 'Cloud sync via Worker API', 'Local-first SQLite storage'],
    url: null,
    status: 'in-development',
    updatedAt: '2026-05-16',
  },
  {
    slug: 'attentionledger', name: 'AttentionLedger',
    description: 'Attention tracking tool — monitors window focus, provides daily productivity analytics. Rust/Tauri + Golang + Cloudflare Worker.',
    longDescription: 'AttentionLedger is a low-risk consumer productivity tool that tracks window focus and provides daily productivity analytics. Raw window tracking data stays local. Daily aggregate statistics are anonymized and synced to cloud. Built with Rust/Tauri desktop app, Golang daemon, and Cloudflare Worker API.',
    tags: ['Rust', 'Tauri', 'Golang', 'Cloudflare Workers', 'Productivity'],
    techStack: ['Rust/Tauri (desktop)', 'Golang (daemon)', 'Cloudflare Workers (API)', 'Cloudflare D1'],
    features: ['Window focus tracking', 'Daily productivity analytics', 'Local-first data storage', 'Anonymized cloud sync', 'Privacy-focused design'],
    url: null,
    status: 'in-development',
    updatedAt: '2026-05-15',
  },
  {
    slug: 'edgefed', name: 'EdgeFed',
    description: 'Workers-native identity layer — user-owned auth for edge apps. OAuth 2.0, magic links, login web component.',
    longDescription: 'EdgeFed is a Workers-native, D1-backed identity layer where users own their identity row and reuse it across apps. Features registration with magic links, OAuth 2.0 Authorization Code Flow, app registration dashboard, grant table for permissions, and a login web component. Eliminates duplicated auth code across indie SaaS projects.',
    tags: ['Hono', 'D1', 'OAuth 2.0', 'Cloudflare Workers', 'Auth'],
    techStack: ['Hono (Workers API)', 'Cloudflare D1 (SQLite)', 'OAuth 2.0', 'Resend (email)'],
    features: ['Magic link authentication', 'OAuth 2.0 Authorization Code Flow', 'App registration dashboard', 'User-controlled identity', 'Login web component', 'Cross-app identity reuse'],
    url: null,
    status: 'in-development',
    updatedAt: '2026-05-15',
  },
  {
    slug: 'cartbrake', name: 'CartBrake',
    description: 'Shopping cart abandonment analysis tool. Tracks cart events and provides insights to reduce abandonment rates.',
    longDescription: 'CartBrake is a shopping cart abandonment analysis tool that tracks cart events and provides actionable insights to reduce abandonment rates. Built as a Cloudflare Worker with D1 for data persistence.',
    tags: ['Hono', 'D1', 'Cloudflare Workers', 'E-commerce'],
    techStack: ['Hono (Workers API)', 'Cloudflare D1 (SQLite)', 'React + Vite (frontend)'],
    features: ['Cart event tracking', 'Abandonment rate analysis', 'Actionable insights dashboard', 'E-commerce integration'],
    url: null,
    status: 'in-development',
    updatedAt: '2026-05-15',
  },
  {
    slug: 'chronoscribe-caas-mvp', name: 'Chronoscribe',
    description: 'Chronicle-as-a-Service API — LLM-powered analysis with agent credit system, multi-provider support.',
    longDescription: 'A Chronicle-as-a-Service API that provides LLM-powered analysis of user-uploaded chronicles/texts. Features an agent credit system for usage tracking, multi-provider LLM support (Gemini, etc.), and a clean REST API. Perfect for applications needing text analysis without managing LLM infrastructure.',
    tags: ['Hono', 'LLM', 'SQLite', 'Gemini'],
    techStack: ['Hono', 'SQLite', 'Gemini API', 'Multi-provider LLM routing'],
    features: ['LLM-powered text analysis', 'Multi-provider support (Gemini, etc.)', 'Agent credit system', 'REST API'],
    url: null,
    status: 'in-development',
    updatedAt: '2026-05-11',
  },
  {
    slug: 'dayknight-db-cli', name: 'DayKnight DB CLI',
    description: 'Terminal database explorer in Go — browse schemas, run queries, export CSV. Bubble Tea TUI.',
    longDescription: 'A terminal-based database explorer written in Go with the Bubble Tea TUI framework. Browse database schemas, run ad-hoc queries, and export results to CSV. Supports MySQL and SQLite. Built for developers who prefer the terminal over GUI tools like TablePlus or DataGrip.',
    tags: ['Go', 'Bubble Tea', 'MySQL', 'SQLite'],
    techStack: ['Go', 'Bubble Tea (TUI)', 'MySQL driver', 'SQLite driver'],
    features: ['Schema browsing', 'Ad-hoc querying', 'CSV export', 'Dual MySQL/SQLite support', 'Bubble Tea TUI interface'],
    url: null,
    status: 'in-development',
    updatedAt: '2026-05-11',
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
    slug: 'accessproof', name: 'AccessProof',
    description: 'Scans public webpages for basic automated accessibility checks. Produces public receipts plus SVG score badges. Vite + Hono + D1.',
    longDescription: 'AccessProof scans public webpages for automated accessibility checks against WCAG baseline criteria. Generates public accessibility receipts and SVG score badges that sites can embed. Not a WCAG certification or legal audit — it is automated, partial accessibility hygiene feedback.\n\nStack: Vite React frontend, Hono on Cloudflare Workers API, Cloudflare D1 SQLite for scan storage.',
    tags: ['Hono', 'D1', 'React', 'Vite', 'Accessibility', 'Cloudflare Workers'],
    techStack: ['Hono (Workers API)', 'Cloudflare D1 (SQLite)', 'React + Vite (frontend)', 'aXe/Lighthouse (accessibility engine)'],
    features: ['Automated WCAG baseline scanning', 'Public accessibility receipts', 'SVG score badges for embedding', 'Scan history and tracking'],
    url: null,
    status: 'in-development',
    updatedAt: '2026-05-10',
  },
  {
    slug: 'greymatter', name: 'GreyMatter',
    description: 'Go-based CLI tool for knowledge graph extraction and querying from markdown files.',
    longDescription: 'A Go CLI application that extracts entities and relationships from markdown files and builds a queryable knowledge graph. Features entity extraction, relationship mapping, and Cypher-like querying for exploring connections in your document corpus.',
    tags: ['Go', 'CLI', 'Knowledge Graph', 'NLP'],
    techStack: ['Go', 'Knowledge Graph Extraction', 'CLI Interface'],
    features: ['Entity extraction from markdown', 'Relationship mapping', 'Knowledge graph querying', 'CLI interface'],
    url: null,
    status: 'in-development',
    updatedAt: '2026-05-10',
  },
  {
    slug: 'recallrift', name: 'RecallRift',
    description: 'Passive meeting memory gap filler — submits meeting transcripts, AI generates structured digests with action items.',
    longDescription: 'RecallRift processes meeting transcripts and generates structured digests automatically. Submit a transcript via API, and the worker analyzes it — identifying key decisions, action items, named entities, and sentiment shifts. Output is a structured digest JSON with confidence scores. Built with Hono, D1, and OpenRouter LLM analysis. Free tier with limited meetings, paid via Stripe credit packs.',
    tags: ['Hono', 'D1', 'OpenRouter', 'Meeting AI', 'Cloudflare Workers'],
    techStack: ['Hono (Workers API)', 'Cloudflare D1 (SQLite)', 'OpenRouter (LLM digest generation)', 'TypeScript'],
    features: ['Submit meeting transcripts for processing', 'AI digest generation (decisions, action items, entities, sentiment)', 'Retrieve structured digests by ID', 'Feedback endpoint for digest accuracy tuning', 'JWT auth and free/paid tier support'],
    url: null,
    status: 'in-development',
    updatedAt: '2026-05-10',
  },
  {
    slug: 'inbox-graveyard', name: 'InboxGraveyard',
    description: 'AI-powered Gmail triage — classifies emails, drafts responses, archives dead mail. Hono + React + NeonDB.',
    longDescription: 'An AI-powered Gmail triage tool that classifies incoming emails, drafts contextual responses, and automatically archives dead mail. Built with Hono, React, and NeonDB for the classification pipeline.',
    tags: ['Hono', 'React', 'Cloudflare Workers', 'NeonDB'],
    techStack: ['Hono', 'React', 'NeonDB', 'Cloudflare Workers'],
    features: ['AI email classification', 'Auto-draft responses', 'Dead mail archiving', 'Gmail API integration'],
    url: null,
    status: 'in-development',
    updatedAt: '2026-05-09',
  },
  {
    slug: 'patchpact', name: 'PatchPact',
    description: 'AI contract patch management — upload contracts, track versions, get AI diff analysis. Hono + D1 + OpenRouter.',
    longDescription: 'An AI-powered contract patch management tool. Upload contract versions, track changes over time, and get AI-powered diff analysis highlighting what changed between versions. Built with Hono on Cloudflare Workers with D1 persistence and OpenRouter for AI analysis.',
    tags: ['Hono', 'D1', 'OpenRouter', 'React', 'Cloudflare Workers'],
    techStack: ['Hono (Workers API)', 'Cloudflare D1 (SQLite)', 'OpenRouter (LLM analysis)', 'React + Vite (frontend)'],
    features: ['Contract version upload and tracking', 'AI-powered diff analysis between versions', 'Change highlighting with severity ratings', 'Version history'],
    url: null,
    status: 'in-development',
    updatedAt: '2026-05-09',
  },
  {
    slug: 'leaksignal', name: 'LeakSignal',
    description: 'Public website revenue leak scanner — scans pages for broken links, weak metadata, slow responses, stale CTAs. $9-$49/mo.',
    longDescription: 'LeakSignal scans public marketing websites for common decay patterns that silently cost small businesses revenue: broken links, weak or missing titles/descriptions, vague headings, stale calls to action, slow responses, and redirect chains. Produces a "Leak Score" with a prioritized repair list.\n\nBuilt on Cloudflare Pages + Workers + D1. No LLM required for the MVP — all scanning is deterministic.',
    tags: ['Cloudflare Pages', 'Cloudflare Workers', 'D1', 'React', 'Stripe', 'Crawler'],
    techStack: ['Cloudflare Pages (frontend)', 'Cloudflare Workers (API + crawler)', 'Cloudflare D1 (SQLite)', 'React + Vite', 'Stripe (payments)'],
    features: ['Public URL input with http/https validation', 'Bounded crawl: homepage + same-origin links', 'Detects: broken responses, redirect chains, weak titles', 'Detects: heading gaps, stale CTAs, slow response times', '"Leak Score" with prioritized repair list', 'Free scan + $9 full report / $19/mo rescans', 'Share card with score + issue count'],
    url: null,
    status: 'in-development',
    updatedAt: '2026-05-09',
  },
  {
    slug: 'receipt-rescue', name: 'ReceiptRescue',
    description: 'Chrome extension for automated IRS tax deduction categorization using Plaid API. Manifest V3.',
    longDescription: 'A Chrome extension (Manifest V3) that connects to your bank via Plaid API, pulls transaction data, and auto-categorizes IRS tax deductions. Built for freelancers and small business owners who want automated Schedule C preparation without expensive accounting software.',
    tags: ['Chrome Extension', 'Plaid', 'Cloudflare Workers'],
    techStack: ['Chrome Extension (MV3)', 'Plaid API', 'Cloudflare Workers'],
    features: ['Plaid transaction import', 'IRS deduction auto-categorization', 'Schedule C export', 'Chrome extension UX'],
    url: null,
    status: 'in-development',
    updatedAt: '2026-05-09',
  },
  {
    slug: 'spend-ghost', name: 'SpendGhost',
    description: 'Next.js 16 app for auditing subscriptions — import CSV, score subscriptions, export cancel packs.',
    longDescription: 'A subscription auditing tool that helps users find and cancel unused subscriptions. Import a CSV of your bank transactions or connect Plaid. Each subscription gets a score based on usage/value. Export "cancel packs" — pre-written emails to cancel the useless ones.',
    tags: ['Next.js', 'React 19', 'Tailwind CSS'],
    techStack: ['Next.js 16', 'React 19', 'Tailwind CSS'],
    features: ['CSV/API subscription import', 'Value scoring algorithm', 'Cancel pack email generation', 'Dashboard of active subs'],
    url: null,
    status: 'in-development',
    updatedAt: '2026-05-09',
  },
  {
    slug: 'timebridge', name: 'TimeBridge',
    description: 'Cross-timezone scheduling tool — find overlapping availability across teams in different timezones.',
    longDescription: 'A cross-timezone scheduling tool that helps teams find overlapping availability across different timezones. Users set their working hours, add team members in different zones, and TimeBridge highlights the best meeting times for everyone. Built with a backend service and React frontend.',
    tags: ['React', 'Node.js', 'Scheduling', 'Timezone'],
    techStack: ['Node.js (backend)', 'React (frontend)', 'Timezone calculations'],
    features: ['Multi-timezone availability overlay', 'Best meeting time suggestion', 'Team member management', 'Recurring meeting support'],
    url: null,
    status: 'in-development',
    updatedAt: '2026-05-09',
  },
  {
    slug: 'void-lift', name: 'VoidLift',
    description: 'Website decay scanner — crawls pages for broken links, weak metadata, slow responses. Cloudflare D1 + Hono.',
    longDescription: 'A website health scanner that detects "decay" — broken links, missing metadata, slow response times, and stale content. Crawls your site, audits each page, and reports issues ranked by severity. Built with Hono on Cloudflare Workers with D1 persistence.',
    tags: ['Hono', 'D1', 'Cloudflare Workers', 'TypeScript'],
    techStack: ['Hono', 'Cloudflare D1', 'TypeScript'],
    features: ['Broken link detection', 'Metadata audit (title, description, OG)', 'Response time monitoring', 'Severity-ranked issue reports'],
    url: null,
    status: 'in-development',
    updatedAt: '2026-05-09',
  },
  {
    slug: 'clausedust', name: 'ClauseDust',
    description: 'Next.js 16 policy-change triage — compares old/new vendor policies, detects clause changes, flags risks.',
    longDescription: 'A policy-change analysis tool for businesses that need to track vendor policy updates. Compare old vs new versions of terms of service, privacy policies, or vendor agreements. Detects clause-level changes and flags potential risks with severity ratings.',
    tags: ['Next.js', 'React 19', 'Tailwind CSS'],
    techStack: ['Next.js 16', 'React 19', 'Tailwind CSS'],
    features: ['Policy diff detection (clause-level)', 'Risk severity assessment', 'Vendor policy tracking', 'Change notifications'],
    url: null,
    status: 'in-development',
    updatedAt: '2026-05-08',
  },
  {
    slug: 'crumbcraft', name: 'CrumbCraft',
    description: 'Local-first runbook builder — turns work residue into reusable operational knowledge. Express + SQLite.',
    longDescription: 'A local-first runbook builder that captures operational knowledge as you work. Instead of losing context when switching tasks, CrumbCraft turns your "work residue" into reusable runbooks. Express backend with SQLite persistence.',
    tags: ['Express', 'Node.js', 'SQLite'],
    techStack: ['Express', 'Node.js', 'SQLite'],
    features: ['Work residue capture', 'Runbook generation', 'Local-first persistence', 'Searchable knowledge base'],
    url: null,
    status: 'in-development',
    updatedAt: '2026-05-08',
  },
  {
    slug: 'scroll-paywall', name: 'Scroll Paywall',
    description: 'Scroll-activated micropayment paywall for online articles. Express + SQLite.',
    longDescription: 'A scroll-activated micropayment paywall for online content. Readers see the first ~30% of an article for free — when they scroll past that point, a micro-payment (e.g. $0.10) is triggered via Lightning or Stripe. Express + SQLite backend.',
    tags: ['Express', 'Node.js', 'SQLite', 'Payments'],
    techStack: ['Express', 'Node.js', 'SQLite', 'Stripe / Lightning'],
    features: ['Scroll-triggered micropayment', 'Stripe + Lightning support', 'Reader-friendly (no full block)', 'Publisher analytics dashboard'],
    url: null,
    status: 'in-development',
    updatedAt: '2026-05-08',
  },
  {
    slug: 'signalsift', name: 'SignalSift',
    description: 'Passive health monitoring via ambient audio — on-device embeddings, health normality scores, privacy-first. React + Cloudflare Workers.',
    longDescription: 'SignalSift is a zero-effort, privacy-first health monitoring tool. A mobile web app records 30s ambient audio when the device is idle, processes it on-device via WASM DSP to generate 128-dimension audio embeddings (no raw audio uploaded), and sends only embeddings to Cloudflare Workers for weekly "health normality score" computation. Targets sleep apnea, breathing patterns, and heart rhythm irregularities.\n\nStack: React PWA, Web Audio API, WASM DSP modules, Cloudflare Workers + D1.',
    tags: ['React', 'Cloudflare Workers', 'D1', 'Audio', 'WASM', 'Web Audio API'],
    techStack: ['React PWA', 'Web Audio API', 'WASM DSP', 'Cloudflare Workers', 'Cloudflare D1'],
    features: ['30s ambient audio recording when device is idle', 'On-device DSP embeddings (no raw audio uploaded)', 'Weekly health normality score', 'Sleep/apnea risk suggestions', 'Explicit data licensing consent flow'],
    url: null,
    status: 'in-development',
    updatedAt: '2026-05-08',
  },
  {
    slug: 'expense-cat', name: 'AI Expense Categorizer',
    description: 'Upload a CSV of bank transactions — AI auto-categorizes each row for tax season. Dashboard with charts.',
    longDescription: 'A micro-SaaS for freelancers who hate manual expense categorization. Upload a CSV from your bank, and GPT-4o-mini categorizes every row with a confidence score. Dashboard shows monthly totals, pie chart by category, bar chart by day. Export the categorized CSV for your accountant.',
    tags: ['Hono', 'D1', 'GPT-4o-mini', 'PapaParse', 'Chart.js', 'Cloudflare Workers'],
    techStack: ['Hono (Workers API)', 'Cloudflare D1 (SQLite)', 'GPT-4o-mini via OpenRouter', 'PapaParse (CSV parsing)', 'Chart.js (dashboard)', 'Stripe Checkout'],
    features: ['Upload any bank CSV', 'AI categorization with confidence scores', 'Dashboard: monthly totals, pie/daily charts', 'Search & filter', 'Export categorized CSV', 'Credit packs: $4.99-$19.99'],
    url: null,
    status: 'in-development',
    updatedAt: '2026-05-07',
  },
  {
    slug: 'nexus-nudge', name: 'NexusNudge',
    description: 'Privacy-first decision helper with ONNX on-device inference, E2E encrypted sync, and nudge generation.',
    longDescription: 'A privacy-first decision helper that runs ML models entirely on-device via ONNX Runtime. All data is E2E encrypted in transit. Generates behavioral "nudges" to help users make better decisions based on their own patterns, without uploading any data to a server.',
    tags: ['React', 'ONNX Runtime', 'E2E Encryption'],
    techStack: ['React', 'ONNX Runtime (on-device ML)', 'E2E Encryption', 'PWA'],
    features: ['On-device ML inference (ONNX)', 'E2E encrypted sync', 'Behavioral nudge generation', 'Zero data upload'],
    url: null,
    status: 'in-development',
    updatedAt: '2026-04-17',
  },
  {
    slug: 'vigil-mvp', name: 'Vigil',
    description: 'Full-stack monitoring/alerting — React 19 + tRPC + Drizzle + MySQL + S3 file uploads.',
    longDescription: 'A full-stack monitoring and alerting platform. Tracks uptime, response times, and custom health metrics. Sends alerts via email, Slack, or webhook when thresholds are breached. Supports file uploads to S3 for log storage.',
    tags: ['React 19', 'tRPC', 'Drizzle', 'MySQL', 'AWS S3'],
    techStack: ['React 19', 'tRPC', 'Drizzle ORM', 'MySQL', 'AWS S3'],
    features: ['Uptime & response monitoring', 'Custom health metric thresholds', 'Multi-channel alerts', 'S3 log storage', 'Dashboard with history'],
    url: null,
    status: 'in-development',
    updatedAt: '2026-04-09',
  },
  {
    slug: 'failure-museum', name: 'Failure Museum',
    description: 'Local-first failure journal — add, edit, search, filter failures by category. Export/import JSON. Dark-mode PWA.',
    longDescription: 'A local-first failure journal PWA built with TanStack Router + Tailwind CSS. Add failures with title, category (tech/business/product/other), what went wrong, and lesson learned. Search, filter by category, export/import as JSON. Dark mode by default, installable as PWA. All data stays in localStorage — zero server needed.\n\n(New full-stack Cloudflare rebuild in progress at ~/mvp/failure-museum/.)',
    tags: ['React', 'TanStack Router', 'Tailwind CSS', 'Vite', 'PWA'],
    techStack: ['React', '@tanstack/react-router', 'Tailwind CSS', 'Vite', 'PWA (manifest.json)'],
    features: ['Add/edit/delete failure entries', 'Search and category filter', 'Stats counter', 'Export/import JSON', 'Dark-mode PWA'],
    url: null,
    status: 'in-development',
    updatedAt: '2026-04-08',
  },
  {
    slug: 'shadow-board', name: 'ShadowBoard',
    description: 'Full-stack board/collaboration tool — React 19 + tRPC + Drizzle + MySQL + AWS S3 + Radix UI.',
    longDescription: 'A full-stack Kanban-style board and collaboration tool. Built with modern web tech: React 19, tRPC for type-safe API communication, Drizzle ORM for MySQL, AWS S3 for file uploads, and Radix UI for accessible components.',
    tags: ['React 19', 'tRPC', 'Drizzle', 'MySQL', 'AWS S3'],
    techStack: ['React 19', 'tRPC', 'Drizzle ORM', 'MySQL', 'AWS S3', 'Radix UI'],
    features: ['Drag-and-drop Kanban boards', 'Real-time collaboration', 'File attachments (S3)', 'Type-safe API (tRPC)', 'Accessible UI (Radix)'],
    url: null,
    status: 'in-development',
    updatedAt: '2026-04-08',
  },
  {
    slug: 'shadow-graph', name: 'ShadowGraph',
    description: 'Vanilla JS personal context engine — captures voice, transcribes, extracts entity graphs via OpenRouter.',
    longDescription: 'A personal context engine that runs in the browser with zero dependencies. Captures voice notes via Web Speech API, transcribes them, and extracts entity-relationship graphs using OpenRouter. All processing in the browser — no server, no data upload. Vanilla JS.',
    tags: ['Vanilla JS', 'Web Speech API', 'OpenRouter'],
    techStack: ['Vanilla JavaScript', 'Web Speech API', 'OpenRouter (entity extraction)'],
    features: ['Voice note capture', 'Speech-to-text transcription', 'Entity-relationship graph extraction', 'Zero-dependency vanilla JS', '100% client-side'],
    url: null,
    status: 'in-development',
    updatedAt: '2026-04-08',
  },
  {
    slug: 'thought-seeds', name: 'ThoughtSeeds',
    description: 'Visual mind-mapping on infinite canvas — Konva, tRPC, PWA, local-first persistence. React 19.',
    longDescription: 'A visual mind-mapping application on an infinite canvas. Built with React 19 and Konva for canvas rendering. Uses tRPC for type-safe API communication, supports PWA for offline use, and prioritizes local-first persistence.',
    tags: ['React 19', 'Konva', 'tRPC', 'PWA'],
    techStack: ['React 19', 'Konva (canvas)', 'tRPC', 'PWA', 'Local-first storage'],
    features: ['Infinite canvas mind-mapping', 'Drag-and-drop nodes & connections', 'Zoom & pan navigation', 'PWA offline support', 'Local-first'],
    url: null,
    status: 'in-development',
    updatedAt: '2026-04-08',
  },
  {
    slug: 'longbark', name: 'LongBark',
    description: 'LangChain + Neo4j knowledge graph engine — extracts entities/relationships from text, answers via Cypher.',
    longDescription: 'A knowledge graph engine that extracts entities and relationships from unstructured text using LangChain and stores them in Neo4j. Answers natural language queries by translating them to Cypher queries against the graph. Built with Elysia on Bun runtime.',
    tags: ['Elysia', 'Bun', 'LangChain', 'Neo4j'],
    techStack: ['Elysia (Bun)', 'LangChain', 'Neo4j (Graph DB)', 'Cypher query generation'],
    features: ['Entity/relationship extraction', 'Neo4j graph storage', 'Natural language → Cypher queries', 'Bun runtime'],
    url: null,
    status: 'in-development',
    updatedAt: '2026-03-27',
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
  },
  {
    slug: 'cli2web', name: 'CLI2WEB',
    description: 'Developer infrastructure platform — proxy HTTP requests to user-registered CLI binaries via a local agent.',
    longDescription: 'CLI2WEB is a developer infrastructure platform that proxies HTTP requests to user-registered CLI binaries via a local agent. The service acts as a technical intermediary — it does not host content, process payments directly (Stripe handles all FIAT), or store sensitive user data. Features username/password auth, CLI registration, credit-based usage, and request logging with 30-day auto-expiry.',
    tags: ['Hono', 'D1', 'Cloudflare Workers', 'Developer Tools'],
    techStack: ['Hono (Workers API)', 'Cloudflare D1 (SQLite)', 'Stripe (payments)'],
    features: ['CLI binary registration', 'HTTP-to-CLI proxying', 'Credit-based usage tracking', 'Request logging with auto-expiry', 'Local agent execution'],
    url: null,
    status: 'in-development',
    updatedAt: '2026-05-15',
  },
  {
    slug: 'schemaforge', name: 'SchemaForge',
    description: 'JSON Schema registry for micro-SaaS developers — host, version, and validate JSON schemas.',
    longDescription: 'SchemaForge is a SaaS platform for hosting, versioning, and validating JSON schemas. Designed for micro-SaaS developers who need a reliable registry for API contract definitions. Features schema upload, version management, validation endpoints, and public/private schema visibility. Low legal risk — pure developer tooling.',
    tags: ['Hono', 'D1', 'Cloudflare Workers', 'Developer Tools'],
    techStack: ['Hono (Workers API)', 'Cloudflare D1 (SQLite)', 'Stripe (subscriptions)'],
    features: ['JSON schema hosting and versioning', 'Schema validation endpoints', 'Public/private schema visibility', 'API for programmatic access', 'Subscription billing via Stripe'],
    url: null,
    status: 'in-development',
    updatedAt: '2026-05-10',
  },
  {
    slug: 'washdryledger', name: 'WashDryLedger',
    description: 'Laundromat and dry cleaner counter intelligence — machine usage tracking, revenue analytics, maintenance reminders.',
    longDescription: 'WashDryLedger is a Cloudflare Worker + D1 web app for independent laundromat and dry cleaner owners. Records machine usage sessions, tracks revenue per machine, provides daily/weekly/monthly reports, peak hour heatmaps, and maintenance reminders. Targets the ~30,000 independent laundromat businesses in the US that currently track everything on clipboards and spreadsheets.',
    tags: ['Hono', 'D1', 'Cloudflare Workers', 'htmx', 'Laundromat'],
    techStack: ['Hono (Workers API)', 'Cloudflare D1 (SQLite)', 'Server-rendered HTML + htmx'],
    features: ['Machine registration (washers, dryers, presses)', 'Usage session logging with timer', 'Revenue per machine analytics', 'Daily/weekly/monthly reports', 'Peak hour heatmap', 'Maintenance reminders', 'Printable daily summaries'],
    url: null,
    status: 'in-development',
    updatedAt: '2026-05-15',
  },
  {
    slug: 'dye-lot', name: 'DyeLot',
    description: 'Full-stack template project — Cloudflare Workers + React + Vite. Development setup with edge deployment.',
    longDescription: 'DyeLot is a full-stack template project built with Cloudflare Workers, React, and Vite. Provides a minimal setup for building modern web applications at the edge. Includes development tooling, TypeScript support, and zero-config deployment to Cloudflare.',
    tags: ['React', 'Vite', 'Hono', 'Cloudflare Workers'],
    techStack: ['React + Vite', 'Hono (Workers API)', 'Cloudflare Workers'],
    features: ['Full-stack development setup', 'Hot module replacement', 'TypeScript support', 'Edge deployment', 'Template for new projects'],
    url: null,
    status: 'in-development',
    updatedAt: '2026-05-16',
  },

]

const FEATURED_SLUGS = ['fable-maker', 'nocative', 'outside-docker', 'still-kinetic', 'story-loom', 'bid-ladders', 'hey-issac', 'dream-consort', 'dreamweaver']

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
