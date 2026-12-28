-- Coonto Corporate: empresa, turma, participantes e o que o painel da turma acompanha.
-- Só acrescenta; pode rodar mais de uma vez.
BEGIN;

ALTER TABLE organizations DROP CONSTRAINT IF EXISTS organizations_kind_check;
ALTER TABLE organizations ADD CONSTRAINT organizations_kind_check CHECK (kind IN ('school','course','partner','company'));
ALTER TABLE organizations ADD COLUMN IF NOT EXISTS segment TEXT;

-- Uma turma Corporate é uma classroom da empresa com dados do ciclo.
CREATE TABLE IF NOT EXISTS corporate_cohorts (
  classroom_id TEXT PRIMARY KEY REFERENCES classrooms(id) ON DELETE CASCADE,
  organization_id TEXT NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  work_slug TEXT NOT NULL DEFAULT 'completo',
  starts_on DATE NOT NULL,
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','active','closed')),
  created_by TEXT REFERENCES users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_corporate_cohorts_org ON corporate_cohorts(organization_id);

CREATE TABLE IF NOT EXISTS corporate_participants (
  classroom_id TEXT NOT NULL REFERENCES corporate_cohorts(classroom_id) ON DELETE CASCADE,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  full_name TEXT NOT NULL,
  nickname TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  copy_to_manager BOOLEAN NOT NULL DEFAULT FALSE,
  invite_token_hash TEXT UNIQUE,
  invited_at TIMESTAMPTZ,
  invite_opened_at TIMESTAMPTZ,
  accepted_at TIMESTAMPTZ,
  self_assessment JSONB,
  opted_out_at TIMESTAMPTZ,
  removed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (classroom_id, user_id)
);
CREATE INDEX IF NOT EXISTS idx_corporate_participants_user ON corporate_participants(user_id);

-- Toda mensagem enviada (convite, lembrete automático, lembrete do gestor): limita a uma por dia.
CREATE TABLE IF NOT EXISTS corporate_messages (
  id BIGSERIAL PRIMARY KEY,
  classroom_id TEXT NOT NULL REFERENCES corporate_cohorts(classroom_id) ON DELETE CASCADE,
  user_id TEXT REFERENCES users(id) ON DELETE SET NULL,
  kind TEXT NOT NULL,
  channel TEXT NOT NULL CHECK (channel IN ('email','sms')),
  status TEXT NOT NULL DEFAULT 'sent' CHECK (status IN ('sent','failed')),
  sent_by TEXT REFERENCES users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_corporate_messages_person ON corporate_messages(classroom_id, user_id, created_at DESC);

-- Situações de trabalho (as três práticas), uma linha por resposta.
CREATE TABLE IF NOT EXISTS corporate_practice_answers (
  classroom_id TEXT NOT NULL REFERENCES corporate_cohorts(classroom_id) ON DELETE CASCADE,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  practice INTEGER NOT NULL CHECK (practice BETWEEN 1 AND 3),
  answers JSONB NOT NULL DEFAULT '{}'::jsonb,
  completed_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (classroom_id, user_id, practice)
);

COMMIT;
