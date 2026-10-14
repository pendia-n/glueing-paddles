CREATE TABLE IF NOT EXISTS whitelist (
 id TEXT PRIMARY KEY,
 project_slug TEXT NOT NULL,
 email TEXT NOT NULL COLLATE NOCASE,
 message TEXT,
 created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
 UNIQUE(project_slug, email)
);
CREATE INDEX IF NOT EXISTS idx_whitelist_project_created ON whitelist(project_slug, created_at DESC);
