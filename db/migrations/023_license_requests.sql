-- Pedidos de proposta do site novo (licença institucional e Coonto Corporate).
-- Só acrescenta: nenhuma tabela existente é alterada.
BEGIN;
CREATE TABLE IF NOT EXISTS license_requests (
  id TEXT PRIMARY KEY,
  line TEXT NOT NULL DEFAULT 'literatura' CHECK (line IN ('literatura','corporate')),
  kind TEXT NOT NULL CHECK (kind IN ('sala','escola','rede','governo','empresa')),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  organization TEXT NOT NULL,
  role TEXT,
  people INTEGER,
  city TEXT,
  state TEXT,
  works TEXT,
  message TEXT,
  status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new','contacted','proposal','won','lost')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_license_requests_created ON license_requests(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_license_requests_status ON license_requests(status);
COMMIT;
