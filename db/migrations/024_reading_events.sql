-- Leitura no player novo (public/ler): início, capítulo, decisão e final.
-- Só acrescenta. user_id fica vazio para quem lê sem login; sid identifica o aparelho.
BEGIN;
CREATE TABLE IF NOT EXISTS reading_events (
  id BIGSERIAL PRIMARY KEY,
  user_id TEXT REFERENCES users(id) ON DELETE SET NULL,
  sid TEXT,
  work TEXT NOT NULL,
  kind TEXT NOT NULL CHECK (kind IN ('inicio','retomada','capitulo','decisao','final')),
  chapter INTEGER,
  decision TEXT,
  option_index INTEGER,
  posture TEXT,
  option_text TEXT,
  ending TEXT,
  ending_title TEXT,
  position INTEGER,
  total INTEGER,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_reading_events_work_kind ON reading_events(work, kind, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_reading_events_user ON reading_events(user_id, work);
COMMIT;
