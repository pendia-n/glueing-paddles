CREATE TABLE IF NOT EXISTS comments (
  id TEXT PRIMARY KEY,
  project_slug TEXT NOT NULL,
  author TEXT NOT NULL,
  content TEXT NOT NULL,
  is_creator INTEGER DEFAULT 0,
  parent_id TEXT,
  created_at TEXT DEFAULT (datetime('now')),
  FOREIGN KEY (parent_id) REFERENCES comments(id)
);

CREATE INDEX IF NOT EXISTS idx_comments_project ON comments(project_slug);

CREATE TABLE IF NOT EXISTS announcements (
  id TEXT PRIMARY KEY,
  project_slug TEXT NOT NULL,
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  media_key TEXT,
  media_alt TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_announcements_project_created
  ON announcements(project_slug, created_at DESC);

CREATE TABLE IF NOT EXISTS whitelist (
 id TEXT PRIMARY KEY,
 project_slug TEXT NOT NULL,
 email TEXT NOT NULL COLLATE NOCASE,
 message TEXT,
 created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
 UNIQUE(project_slug, email)
);
CREATE INDEX IF NOT EXISTS idx_whitelist_project_created ON whitelist(project_slug, created_at DESC);
