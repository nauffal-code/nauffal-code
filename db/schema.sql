-- PostgreSQL Schema Blueprint for nauffal.code; (Next.js + Drizzle ORM / Vercel)
-- Aligned with Phase 3 Technical Architecture (idempotent enums, CHECK constraints, trigger)

DO $$ BEGIN
  CREATE TYPE project_category AS ENUM ('flagship', 'invitation', 'sandbox');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE TYPE ownership_type AS ENUM ('personal', 'academic', 'collaborative');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE TYPE experience_type AS ENUM ('work', 'volunteer', 'education');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE TYPE inquiry_type AS ENUM ('freelance', 'hiring', 'general');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE TYPE inquiry_status AS ENUM ('new', 'read', 'replied', 'archived');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

CREATE OR REPLACE FUNCTION set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TABLE IF NOT EXISTS projects (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug            TEXT NOT NULL UNIQUE CHECK (char_length(slug) BETWEEN 1 AND 120),
  title           TEXT NOT NULL CHECK (char_length(title) BETWEEN 1 AND 200),
  subtitle        TEXT NOT NULL,
  category        project_category NOT NULL DEFAULT 'flagship',
  ownership       ownership_type NOT NULL DEFAULT 'personal',
  year_label      TEXT NOT NULL,
  summary         TEXT NOT NULL,
  problem         TEXT NOT NULL,
  solution        TEXT NOT NULL,
  role_desc       TEXT NOT NULL,
  outcome         TEXT NOT NULL,
  stack           TEXT[] NOT NULL DEFAULT '{}',
  architecture    TEXT[] NOT NULL DEFAULT '{}',
  key_features    TEXT[] NOT NULL DEFAULT '{}',
  challenges      JSONB NOT NULL DEFAULT '[]'::jsonb,
  live_url        TEXT,
  repo_url        TEXT,
  thumbnail_url   TEXT,
  featured        BOOLEAN NOT NULL DEFAULT FALSE,
  sort_order      INTEGER NOT NULL DEFAULT 0,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

DROP TRIGGER IF EXISTS trg_projects_updated_at ON projects;
CREATE TRIGGER trg_projects_updated_at
  BEFORE UPDATE ON projects
  FOR EACH ROW
  EXECUTE FUNCTION set_updated_at();

CREATE INDEX IF NOT EXISTS idx_projects_category_sort ON projects (category, sort_order);

CREATE TABLE IF NOT EXISTS experiences (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  type            experience_type NOT NULL,
  organization    TEXT NOT NULL,
  role            TEXT NOT NULL,
  location        TEXT NOT NULL,
  period_label    TEXT NOT NULL,
  is_current      BOOLEAN NOT NULL DEFAULT FALSE,
  meta_label      TEXT,
  highlights      TEXT[] NOT NULL DEFAULT '{}',
  coursework      TEXT[] NOT NULL DEFAULT '{}',
  sort_order      INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS certifications (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title           TEXT NOT NULL,
  issuer          TEXT NOT NULL,
  issued_label    TEXT NOT NULL,
  detail          TEXT,
  credential_id   TEXT,
  credential_url  TEXT,
  sort_order      INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS services (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  key             TEXT NOT NULL UNIQUE,
  title           TEXT NOT NULL,
  summary         TEXT NOT NULL,
  deliverables    TEXT[] NOT NULL DEFAULT '{}',
  sort_order      INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS inquiries (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name            VARCHAR(100) NOT NULL CHECK (char_length(trim(name)) >= 2),
  email           VARCHAR(160) NOT NULL CHECK (position('@' in email) > 1),
  phone           VARCHAR(30),
  company         VARCHAR(120),
  inquiry_type    inquiry_type NOT NULL DEFAULT 'freelance',
  services        TEXT[] NOT NULL DEFAULT '{}',
  message         TEXT NOT NULL CHECK (char_length(trim(message)) BETWEEN 10 AND 3000),
  status          inquiry_status NOT NULL DEFAULT 'new',
  email_delivered BOOLEAN NOT NULL DEFAULT FALSE,
  ip_hash         CHAR(64),
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_inquiries_status_created ON inquiries (status, created_at DESC);
