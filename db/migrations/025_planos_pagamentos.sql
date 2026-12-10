-- Licença individual paga: planos com preço editável no CRM, pedidos e acesso.
-- Só acrescenta. Roda a cada deploy: tudo é idempotente.
-- Decisão do Tony (dez/2026): licença individual só anual ou Passe Vestibular;
-- os dois dão acesso a tudo o que está no site. Um só Passe vale até a data da
-- última prova e custa um pouco menos que o anual.
BEGIN;
CREATE TABLE IF NOT EXISTS plans (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  price_cents INTEGER CHECK (price_cents IS NULL OR (price_cents >= 100 AND price_cents <= 1000000)),
  duration_days INTEGER CHECK (duration_days IS NULL OR duration_days BETWEEN 1 AND 800),
  access_until DATE,
  active BOOLEAN NOT NULL DEFAULT FALSE,
  sort INTEGER NOT NULL DEFAULT 0,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CHECK (duration_days IS NOT NULL OR access_until IS NOT NULL OR active = FALSE)
);
INSERT INTO plans(id,name,description,duration_days,sort) VALUES
  ('anual','Licença anual','Acesso a todas as obras do Coonto por 12 meses.',365,1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO plans(id,name,description,sort) VALUES
  ('passe','Passe Vestibular','Acesso a todas as obras do Coonto até a data da última prova.',2)
ON CONFLICT (id) DO NOTHING;

CREATE TABLE IF NOT EXISTS payment_orders (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
  plan_id TEXT NOT NULL REFERENCES plans(id),
  amount_cents INTEGER NOT NULL CHECK (amount_cents > 0),
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','paid','failed','cancelled','refunded')),
  provider TEXT NOT NULL,
  provider_ref TEXT,
  access_ends_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  paid_at TIMESTAMPTZ,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_payment_orders_user ON payment_orders(user_id, created_at DESC);
CREATE UNIQUE INDEX IF NOT EXISTS idx_payment_orders_provider_ref ON payment_orders(provider, provider_ref) WHERE provider_ref IS NOT NULL;

-- Acesso a todas as obras, concedido por um pedido pago (ou pela equipe no CRM).
CREATE TABLE IF NOT EXISTS plan_access (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  plan_id TEXT NOT NULL REFERENCES plans(id),
  order_id TEXT UNIQUE REFERENCES payment_orders(id),
  starts_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  ends_at TIMESTAMPTZ NOT NULL,
  revoked_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_plan_access_user ON plan_access(user_id, ends_at DESC);
COMMIT;
