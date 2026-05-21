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
