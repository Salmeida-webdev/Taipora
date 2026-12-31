CREATE TABLE IF NOT EXISTS conversion_events (
 id TEXT PRIMARY KEY,
 created_at TEXT NOT NULL DEFAULT (datetime('now')),
 event TEXT NOT NULL,
 subject TEXT
);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS conversion_events_created_at ON conversion_events(created_at);
