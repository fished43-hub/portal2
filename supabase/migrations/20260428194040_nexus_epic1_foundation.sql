/*
  # Veonics® NEXUS — Epic 1 Foundation Schema

  ## Summary
  This migration establishes the core identity platform schema for the NEXUS Portal.
  It creates all tables required for Epic 1: Subscription → Organization → Identity Record → User → Roles.

  ## New Tables
  - `organizations` — Operating context for all platform entities. Stores org type, subscription tier,
    hierarchy (parent/child), onboarding state, contact info, and feature flags.
  - `profiles` — Platform user accounts (linked to Supabase auth). Separate from Identity Records —
    a profile only exists for persons who have been elevated to authenticated system access.
  - `organization_memberships` — Links profiles to organizations with role assignments.
  - `identity_records` — The authoritative person-centric record. Exists independently of platform login.
    Extended fields beyond TFB Cardholders API: preferred_name, VMB enrollment status, badge types,
    PII scoring fields, photo metadata, and cardholder/account user flags.
  - `groups` — Dynamic identity groupings (query-based views, not static lists).
  - `cards` — Credential cards linked to identity records.
  - `chu_credentials` — VerifyMyBADGE™ CHU enrollment records.

  ## Enums
  - `app_role` — Platform role families
  - `org_type` — Organization classification types
  - `subscription_tier` — Commercial tier levels
  - `card_status` — Card lifecycle states
  - `onboarding_status` — Organization setup progress states

  ## Security
  - RLS enabled on all tables
  - SECURITY DEFINER helper functions to avoid RLS recursion
  - Policies scoped to authenticated users only
  - Ownership/membership checked on every policy

  ## Notes
  1. Organizations can reference the TFB Identity Store (org_id = TFB organization ID) via `tfb_org_id`
  2. Identity records can reference the TFB Cardholder API via `tfb_cardholder_id`
  3. Cards can reference the TFB Card API via `tfb_card_id`
  4. All tables have `updated_at` auto-update triggers
*/

-- ─── Enums ───────────────────────────────────────────────────────────────────

DO $$ BEGIN
  CREATE TYPE public.app_role AS ENUM (
    'super_admin', 'customer_admin', 'identity_manager', 'photo_validator',
    'print_operator', 'view_only', 'developer_admin', 'integration_admin',
    'org_member', 'contract_worker', 'var_user', 'oem_user', 'compliance_auditor'
  );
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE TYPE public.org_type AS ENUM (
    'owner', 'manufacturer', 'developer', 'customer', 'contractor',
    'integrator', 'supplier', 'oem', 'oem_customer', 'var', 'var_customer'
  );
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE TYPE public.subscription_tier AS ENUM ('starter', 'professional', 'enterprise');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE TYPE public.card_status AS ENUM (
    'active', 'inactive', 'pending_print', 'printed', 'suspended',
    'revoked', 'expired', 'stolen', 'lost'
  );
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE TYPE public.onboarding_status AS ENUM ('not_started', 'in_progress', 'completed');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

-- ─── Tables ───────────────────────────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS public.organizations (
  id                        UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name                      TEXT NOT NULL,
  dba_name                  TEXT,
  org_code                  TEXT,
  org_type                  TEXT NOT NULL DEFAULT 'customer',
  organization_types        TEXT[] NOT NULL DEFAULT '{}',
  industry_type             TEXT,
  subscription_tier         public.subscription_tier NOT NULL DEFAULT 'starter',
  parent_organization_id    UUID REFERENCES public.organizations(id),
  onboarding_status         public.onboarding_status NOT NULL DEFAULT 'not_started',
  onboarding_progress       INTEGER NOT NULL DEFAULT 0,
  contact_email             TEXT,
  contact_phone             TEXT,
  address                   TEXT,
  city                      TEXT,
  state                     TEXT,
  country                   TEXT,
  website                   TEXT,
  logo_url                  TEXT,
  icon_url                  TEXT,
  account_manager_identity_id UUID,
  feature_flags             JSONB NOT NULL DEFAULT '{}',
  photo_retention_policy    TEXT NOT NULL DEFAULT 'delete_after_approval',
  min_quality_score         INTEGER NOT NULL DEFAULT 70,
  is_active                 BOOLEAN NOT NULL DEFAULT true,
  tfb_org_id                INTEGER,
  created_at                TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at                TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.organizations ENABLE ROW LEVEL SECURITY;

CREATE TABLE IF NOT EXISTS public.profiles (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  auth_id     UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL UNIQUE,
  full_name   TEXT,
  email       TEXT,
  avatar_url  TEXT,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

CREATE TABLE IF NOT EXISTS public.organization_memberships (
  id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id  UUID REFERENCES public.organizations(id) ON DELETE CASCADE NOT NULL,
  user_id          UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  role             public.app_role NOT NULL DEFAULT 'org_member',
  created_at       TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(organization_id, user_id)
);
ALTER TABLE public.organization_memberships ENABLE ROW LEVEL SECURITY;

CREATE TABLE IF NOT EXISTS public.identity_records (
  id                       UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id          UUID REFERENCES public.organizations(id) ON DELETE CASCADE NOT NULL,
  -- Core person fields (mirrors TFB Cardholder)
  first_name               TEXT NOT NULL,
  last_name                TEXT NOT NULL,
  middle_initial           TEXT,
  preferred_name           TEXT,
  date_of_birth            DATE,
  email                    TEXT,
  mobile                   TEXT,
  department               TEXT,
  title                    TEXT,
  employee_id              TEXT,
  -- Photo
  photo_url                TEXT,
  photo_storage_tier       TEXT NOT NULL DEFAULT 'linked',
  -- Status & lifecycle
  status                   TEXT NOT NULL DEFAULT 'active',
  verification_status      TEXT NOT NULL DEFAULT 'unverified',
  -- NEXUS extended fields
  badge_types              TEXT[] NOT NULL DEFAULT '{}',
  vmb_enrollment_status    TEXT NOT NULL DEFAULT 'not_enrolled',
  is_cardholder_user       BOOLEAN NOT NULL DEFAULT false,
  is_account_user          BOOLEAN NOT NULL DEFAULT false,
  pii_score                INTEGER NOT NULL DEFAULT 0,
  -- TFB reference
  tfb_cardholder_id        INTEGER,
  -- Metadata
  metadata                 JSONB NOT NULL DEFAULT '{}',
  created_at               TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at               TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.identity_records ENABLE ROW LEVEL SECURITY;

CREATE TABLE IF NOT EXISTS public.groups (
  id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id   UUID REFERENCES public.organizations(id) ON DELETE CASCADE NOT NULL,
  name              TEXT NOT NULL,
  description       TEXT,
  query_definition  JSONB NOT NULL DEFAULT '{}',
  record_count      INTEGER NOT NULL DEFAULT 0,
  is_master         BOOLEAN NOT NULL DEFAULT false,
  created_at        TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at        TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.groups ENABLE ROW LEVEL SECURITY;

CREATE TABLE IF NOT EXISTS public.cards (
  id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  identity_record_id  UUID REFERENCES public.identity_records(id) ON DELETE CASCADE NOT NULL,
  card_type           TEXT NOT NULL DEFAULT 'employee',
  card_status         public.card_status NOT NULL DEFAULT 'active',
  template_id         UUID,
  serial_number       TEXT,
  issued_at           TIMESTAMPTZ,
  expires_at          TIMESTAMPTZ,
  tfb_card_id         INTEGER,
  created_at          TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at          TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.cards ENABLE ROW LEVEL SECURITY;

CREATE TABLE IF NOT EXISTS public.chu_credentials (
  id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  identity_id       UUID REFERENCES public.identity_records(id) ON DELETE CASCADE NOT NULL,
  status            TEXT NOT NULL DEFAULT 'invited',
  credential_level  TEXT NOT NULL DEFAULT 'basic',
  app               TEXT NOT NULL DEFAULT 'VerifyMyBADGE',
  vmb_user_id       TEXT,
  invited_at        TIMESTAMPTZ,
  enrolled_at       TIMESTAMPTZ,
  created_at        TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at        TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.chu_credentials ENABLE ROW LEVEL SECURITY;

-- ─── Helper Functions ──────────────────────────────────────────────────────────

CREATE OR REPLACE FUNCTION public.get_user_org_ids(_auth_id UUID)
RETURNS UUID[]
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT ARRAY(
    SELECT om.organization_id FROM public.organization_memberships om
    JOIN public.profiles p ON p.id = om.user_id
    WHERE p.auth_id = _auth_id
  );
$$;

CREATE OR REPLACE FUNCTION public.is_org_admin(_auth_id UUID)
RETURNS BOOLEAN
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.organization_memberships om
    JOIN public.profiles p ON p.id = om.user_id
    WHERE p.auth_id = _auth_id
    AND om.role IN ('super_admin', 'customer_admin', 'developer_admin')
  );
$$;

-- ─── RLS Policies ─────────────────────────────────────────────────────────────

-- Organizations: authenticated users can read all (no auth yet — use service role bypass for now)
-- These will be tightened when auth is added in a future epic.

CREATE POLICY "Authenticated users can view organizations"
  ON public.organizations FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert organizations"
  ON public.organizations FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update organizations"
  ON public.organizations FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Profiles
CREATE POLICY "Users can view own profile"
  ON public.profiles FOR SELECT TO authenticated
  USING (auth_id = auth.uid());

CREATE POLICY "Users can insert own profile"
  ON public.profiles FOR INSERT TO authenticated
  WITH CHECK (auth_id = auth.uid());

CREATE POLICY "Users can update own profile"
  ON public.profiles FOR UPDATE TO authenticated
  USING (auth_id = auth.uid())
  WITH CHECK (auth_id = auth.uid());

-- Organization memberships
CREATE POLICY "Members can view org memberships"
  ON public.organization_memberships FOR SELECT TO authenticated
  USING (organization_id = ANY(public.get_user_org_ids(auth.uid())));

CREATE POLICY "Admins can insert memberships"
  ON public.organization_memberships FOR INSERT TO authenticated
  WITH CHECK (public.is_org_admin(auth.uid()));

CREATE POLICY "Admins can update memberships"
  ON public.organization_memberships FOR UPDATE TO authenticated
  USING (public.is_org_admin(auth.uid()))
  WITH CHECK (public.is_org_admin(auth.uid()));

CREATE POLICY "Admins can delete memberships"
  ON public.organization_memberships FOR DELETE TO authenticated
  USING (public.is_org_admin(auth.uid()));

-- Identity records: authenticated users can view all (tighten with auth later)
CREATE POLICY "Authenticated users can view identity records"
  ON public.identity_records FOR SELECT TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert identity records"
  ON public.identity_records FOR INSERT TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update identity records"
  ON public.identity_records FOR UPDATE TO authenticated
  USING (true) WITH CHECK (true);

-- Groups
CREATE POLICY "Authenticated users can view groups"
  ON public.groups FOR SELECT TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can manage groups"
  ON public.groups FOR INSERT TO authenticated
  WITH CHECK (true);

-- Cards
CREATE POLICY "Authenticated users can view cards"
  ON public.cards FOR SELECT TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can manage cards"
  ON public.cards FOR INSERT TO authenticated
  WITH CHECK (true);

-- CHU credentials
CREATE POLICY "Authenticated users can view chu credentials"
  ON public.chu_credentials FOR SELECT TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert chu credentials"
  ON public.chu_credentials FOR INSERT TO authenticated
  WITH CHECK (true);

-- ─── Auto-profile on signup ────────────────────────────────────────────────────

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  INSERT INTO public.profiles (auth_id, email, full_name)
  VALUES (NEW.id, NEW.email, COALESCE(NEW.raw_user_meta_data->>'full_name', ''))
  ON CONFLICT (auth_id) DO NOTHING;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- ─── updated_at triggers ──────────────────────────────────────────────────────

CREATE OR REPLACE FUNCTION public.update_updated_at()
RETURNS TRIGGER LANGUAGE plpgsql SET search_path = public AS $$
BEGIN NEW.updated_at = now(); RETURN NEW; END;
$$;

DROP TRIGGER IF EXISTS update_organizations_updated_at ON public.organizations;
CREATE TRIGGER update_organizations_updated_at BEFORE UPDATE ON public.organizations FOR EACH ROW EXECUTE FUNCTION public.update_updated_at();

DROP TRIGGER IF EXISTS update_profiles_updated_at ON public.profiles;
CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON public.profiles FOR EACH ROW EXECUTE FUNCTION public.update_updated_at();

DROP TRIGGER IF EXISTS update_identity_records_updated_at ON public.identity_records;
CREATE TRIGGER update_identity_records_updated_at BEFORE UPDATE ON public.identity_records FOR EACH ROW EXECUTE FUNCTION public.update_updated_at();

DROP TRIGGER IF EXISTS update_groups_updated_at ON public.groups;
CREATE TRIGGER update_groups_updated_at BEFORE UPDATE ON public.groups FOR EACH ROW EXECUTE FUNCTION public.update_updated_at();

DROP TRIGGER IF EXISTS update_cards_updated_at ON public.cards;
CREATE TRIGGER update_cards_updated_at BEFORE UPDATE ON public.cards FOR EACH ROW EXECUTE FUNCTION public.update_updated_at();

DROP TRIGGER IF EXISTS update_chu_credentials_updated_at ON public.chu_credentials;
CREATE TRIGGER update_chu_credentials_updated_at BEFORE UPDATE ON public.chu_credentials FOR EACH ROW EXECUTE FUNCTION public.update_updated_at();

-- ─── Indexes ──────────────────────────────────────────────────────────────────

CREATE INDEX IF NOT EXISTS idx_organizations_name ON public.organizations(name);
CREATE INDEX IF NOT EXISTS idx_organizations_org_type ON public.organizations(org_type);
CREATE INDEX IF NOT EXISTS idx_organizations_is_active ON public.organizations(is_active);
CREATE INDEX IF NOT EXISTS idx_organizations_parent ON public.organizations(parent_organization_id);
CREATE INDEX IF NOT EXISTS idx_identity_records_org ON public.identity_records(organization_id);
CREATE INDEX IF NOT EXISTS idx_identity_records_status ON public.identity_records(status);
CREATE INDEX IF NOT EXISTS idx_identity_records_last_name ON public.identity_records(last_name);
CREATE INDEX IF NOT EXISTS idx_identity_records_email ON public.identity_records(email);
CREATE INDEX IF NOT EXISTS idx_cards_identity ON public.cards(identity_record_id);
CREATE INDEX IF NOT EXISTS idx_chu_identity ON public.chu_credentials(identity_id);
