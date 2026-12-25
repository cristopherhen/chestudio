-- Leads captados pelo chatbot do site (área administrativa em /admin).
-- O Worker também cria a tabela automaticamente (CREATE TABLE IF NOT EXISTS),
-- então esta migração é a referência oficial do esquema.
CREATE TABLE IF NOT EXISTS leads (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nome TEXT NOT NULL,
  whatsapp TEXT NOT NULL,
  segmento TEXT NOT NULL,
  necessidade TEXT NOT NULL,
  investimento TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'novo',
  origem TEXT NOT NULL DEFAULT 'chatbot',
  criado_em TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_leads_criado_em ON leads (criado_em);
CREATE INDEX IF NOT EXISTS idx_leads_status ON leads (status);
