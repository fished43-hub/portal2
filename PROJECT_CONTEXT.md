# Project Context

> This file is read at the start of each session to avoid repetitive orientation.
> Keep it current as decisions are made and the project evolves.

---

## Project Overview

- **Name:** Veonics® EcoSystem — NEXUS Portal (new platform)
- **Purpose / Goal:** Replace the legacy Veonics® Portal with a modern, modular identity platform powered by Veonics® NEXUS. The new platform establishes a common control plane for subscription management, organization context, identity records, user enablement, rights/governance, and integrations — before any product-specific functionality is built.
- **Target Users:** Internal eXpress badging staff, development contractors, integration partners, and customer organizations using VerifyMyBADGE™, Veonics® MyBADGING, MyTRACK, and future products.
- **Current Status:** Active development — NEXUS Portal shell built. Epic 1 modules (Subscription, Organizations, Identity Records, Onboarding Wizard, Security & Audit) are live with Supabase persistence. TFB Identity Store integration is the next priority.

---

## Tech Stack

- **Frontend:** React 18 + TypeScript + Vite + Tailwind CSS + Lucide React icons
- **Backend / Database:** Supabase (Postgres + RLS + Edge Functions)
- **Auth:** Supabase Auth (email/password)
- **Hosting / Deployment:** TBD
- **Other tools / services:** Lovable (used for a reference design — to be reviewed next session)

---

## Team

| Name | Role | Notes |
|------|------|-------|
| (TBD) | Product / Leadership | Provided SOW and requirements doc |

---

## Key Decisions Made

- **Foundation-first build order:** Products do not come first. The build sequence is: Subscription → Organization → Identity Record → User → Rights/Roles → Onboarding Wizard → Product Modules.
- **Cardholder ≠ User by default:** An Identity Record (Cardholder) is a person-centric record that exists independently of platform login. A User is an identity that has been explicitly elevated to have authenticated system access.
- **NEXUS is the control plane:** Veonics® NEXUS is the identity core and source-of-truth. All products (VerifyMyBADGE™, MyBADGING, MyTRACK, etc.) sit on top of it — not beside it.
- **Legacy Portal transition strategy:** Do NOT replace the legacy Portal all at once. Build NEXUS as the superior control plane, activate modern products through shared services, and let the legacy Portal age out as modules are proven.
- **Subscription is an entitlement gateway, not just billing:** Subscription class determines module access, rights model, support assumptions, and administrative paths — not just payment state.
- **Security and PII metering are foundational, not later-phase:** Audit logging, lifecycle states, exposure scoring, and photo storage risk tiering must be built as part of the initial foundation.
- **Role groups first, granular permissions later:** Start with role families (Org Admin, Identity Manager, Photo Validator, Print Operator, View Only, Internal Manufacturer Admin, Developer Admin, Integration Admin) — decompose into finer privileges in later phases.
- **CHU Rule for VerifyMyBADGE™:** Any person in a VerifyMyBADGE™ subscription must also be enabled as a Card Holder User (CHU) by default.
- **Photo storage risk tiering:** Badge photos are biometric-adjacent PII. Three risk tiers apply based on storage architecture (embedded → separately stored linked → separately stored encrypted application-layer only).

---

## Terminology (Use Exactly as Written)

| Term | Meaning |
|------|---------|
| eXpress badging | The company name (lowercase "e") |
| Veonics® | The platform/brand |
| Veonics® NEXUS | The identity core database and control plane |
| VerifyMyBADGE™ | Two-factor badging / mobile badge validation product |
| Veonics® MyBADGING | Next-gen identity issuance, design, print, and credential orchestration product |
| MyTRACK | Identity-linked presence, event, or transaction monitoring product |
| MyCELLfie | Future remote photo capture service |
| MySUBSCRIPTION | Integration/connector framework (cross-platform) |
| CHU | Card Holder User — an identity enabled for VerifyMyBADGE™ mobile validation |
| Identity Record | The authoritative person-centric record; exists before login is granted |
| User | An Identity Record elevated to have authenticated platform access |
| OEM / VAR | Channel partner types (future phases) |

---

## Subscription Classes

1. Owner Subscription — eXpress badging employees / internal leadership
2. Development Contractor Subscription — ecosystem builders
3. Integration Subscription — source/requesting system owners
4. Customer Product Subscriptions — VerifyMyBADGE™, MyBADGING, MyTRACK users
5. Future Channel Subscriptions — OEM, OEM Customer, VAR, VAR Customer

## Organization Types

Manufacturer/Internal, Developer, Customer, OEM, OEM Customer, VAR, VAR Customer, Hybrid/Future

---

## Build Sequence (Module Dependency Order)

| Step | Module | Purpose |
|------|--------|---------|
| 1 | Subscription Management | Commercial and entitlement gateway |
| 2 | Organization | Operating context for everything else |
| 3 | Identity Record / Cardholder | Authoritative person record |
| 4 | User | Authenticated access for selected identities |
| 5 | Rights / Roles / Privileges | Access constraints |
| 6 | Onboarding Wizard | Guided setup orchestration layer |
| 7 | Product Modules | VerifyMyBADGE™, MyBADGING, MyTRACK, etc. |

## Agile Epic Structure

| Epic | Goal |
|------|------|
| Epic 1 — Platform Foundation & Control Plane | Subscription, Org, Identity, User, Roles, Auth, Audit |
| Epic 2 — Security, Governance & PII Metering | Audit logs, lifecycle states, exposure scoring, photo tiering |
| Epic 3 — Onboarding Orchestration | Progress tracking, readiness gating, conditional setup flows |
| Epic 4 — Integration & MySUBSCRIPTION | Connector registry, field mapping, sync rules, event logs |
| Epic 5 — VerifyMyBADGE™ Enablement | CHU rules, credential enablement, token status, workflows |
| Epic 6 — Veonics® MyBADGING Enablement | Identity workspace, photos, cards, templates, print, virtual ID |
| Epic 7 — Legacy Bridge & Transition Governance | API bridge, deprecation rules, migration checkpoints |

---

## Open Design Decisions (Unresolved)

- Whether organization creation should technically precede subscription in some user journeys
- How deeply to model OEM/VAR channel relationships in release one
- How far to decompose role families into granular permissions in phase one
- Which sync patterns to support first: API, file exchange, webhook, or hybrid
- Which customer-facing dashboard views to expose in phase one vs. internal-only

---

## Current Phase & Active Work

- **Phase:** Epic 1 — Platform Foundation & Control Plane (in progress)
- **What we're building right now:** Epic 1 shell is complete. Next priority is wiring the TFB Identity Store API into Organizations and Identity Records pages so they show live data.
- **Blockers / open questions:**
  - TFB API token needs to be available in the UI for Identity Store calls (currently stored in `src/api/client.ts` session state — was used in the old explorer app)
  - Auth is intentionally skipped for now; RLS policies are temporarily broad (anon + authenticated = full access) — will be tightened in Epic 2
  - GitHub not yet set up — all work lives in the session file system only

## Key File Locations

| File | Purpose |
|------|---------|
| `src/api/client.ts` | TFB proxy API client (preserved from Session 2) |
| `src/api/types.ts` | TypeScript types for all TFB API entities |
| `supabase/functions/tfb-proxy/index.ts` | Deployed Edge Function proxy to `api.staging.tfb.tsl.io` |
| `src/integrations/supabase/client.ts` | Supabase JS client singleton |
| `src/hooks/useOrganizations.ts` | React Query hooks for Supabase organizations table |
| `src/hooks/useIdentityRecords.ts` | React Query hooks for Supabase identity_records table |
| `src/components/Sidebar.tsx` | Collapsible nav with all product sections |
| `src/components/AppLayout.tsx` | Shell layout with header + sidebar |
| `PROJECT_CONTEXT.md` | This file — read at start of every session |

## Database Tables (Supabase — Epic 1 Schema)

| Table | Purpose |
|-------|---------|
| `organizations` | Org hierarchy, type, tier, onboarding state. Has `tfb_org_id` for Identity Store link. |
| `identity_records` | Person-centric records. Has `tfb_cardholder_id` for Identity Store link. |
| `profiles` | Platform user accounts (linked to Supabase auth — not yet activated) |
| `organization_memberships` | Links profiles to orgs with role assignments |
| `groups` | Dynamic identity groupings (query-based) |
| `cards` | Credential cards. Has `tfb_card_id` for Identity Store link. |
| `chu_credentials` | VerifyMyBADGE™ CHU enrollment records |

---

## Session Log

### 2026-04-19 — Session 1
- Reviewed the Master SOW & Module Requirements Framework PDF (13 pages)
- Established project context, terminology, build sequence, and subscription/org frameworks
- No code written — pure orientation and planning session
- Next session plan: (1) Review legacy Portal UI, (2) Review Lovable reference design, (3) Share additional design documents

### 2026-04-21 — Session 2
**TFB API Explorer app — full build + proxy fix**

#### What was built
A complete API Explorer / admin console for the TFB (Token-based) staging API at `api.staging.tfb.tsl.io`. The app is a dark-themed React + TypeScript + Tailwind SPA served via Vite.

#### App pages
| Page | Description |
|------|-------------|
| Login | Token auth — enter API key, validates against `/v1/users/me` |
| Dashboard | Summary tiles (cardholders, cards, locations, resource groups, resources, recent attempts) |
| Cardholders | Full CRUD — list, create, edit (PUT), delete |
| Cards | Full CRUD — list, issue card (linked to cardholder + resource groups), edit, delete |
| Locations | Full CRUD |
| Resource Groups | Full CRUD (filtered by location) |
| Resources | Full CRUD (filtered by resource group) |
| Card Attempts | POST-only authorization attempt form; read-only results log |
| API Logs | Client-side log of every API call made this session (method, path, status, duration, response) |
| CRUD Stress Test | 21-step automated test runner — creates full hierarchy (Location → RG → Resource → Cardholder → Card → Auth Attempt), verifies each step, then deletes everything in reverse order |

#### Key technical decisions
- **Supabase Edge Function proxy (`tfb-proxy`):** All API calls route through `/functions/v1/tfb-proxy` rather than directly to the upstream. The browser preview environment blocks outbound fetch to external domains; the proxy solves this and also keeps the token server-side. Deployed with `verify_jwt: false` (public proxy — auth is the TFB token itself).
- **No trailing slash on detail endpoints:** The TFB API returns 404 on detail routes (`/v1/cardholders/{id}`, etc.) if a trailing slash is included. List endpoints (`/v1/cardholders/`) require a trailing slash. All page code already follows this correctly.
- **Token passed via `X-TFB-Token` header:** The proxy receives the token in `X-TFB-Token` and rewrites it as `Authorization: Token <value>` on the upstream request.
- **API client (`src/api/client.ts`):** Singleton with `setApiToken`/`getApiToken`/`clearApiToken` helpers. All methods (`get`, `post`, `put`, `patch`, `delete`) route through the proxy.

#### API findings (staging environment)
- Organization ID for this account: **5**
- User ID for this account: **8**
- Confirmed live data: cardholder "Nick Prat" (ID 4), 2 cards, 2 locations
- Authorization attempts always return `succeeded: false` with `failure_reason: "missing certificate"` — certificates must be issued separately for cards before access is granted. This is expected API behavior, not a bug.
- `GET /v1/cardattempt/` returns 405 — the endpoint is POST-only (write an attempt, don't read history via this endpoint)

#### Files of note
- `src/api/client.ts` — API client (proxy-routed)
- `src/api/types.ts` — TypeScript types for all API entities
- `src/pages/StressTestPage.tsx` — CRUD stress test runner
- `supabase/functions/tfb-proxy/index.ts` — Edge Function proxy

#### Notes on the TFB Explorer app
The TFB API Explorer pages (CardholdersPage, CardsPage, LocationsPage, etc.) were **intentionally deleted** in Session 3 when the NEXUS Portal replaced the explorer. However, all the underlying infrastructure is preserved:
- `src/api/client.ts` — proxy-routed API client
- `src/api/types.ts` — full TypeScript types
- `supabase/functions/tfb-proxy/index.ts` — deployed proxy
The explorer pages could be rebuilt from these in ~30 minutes if needed.

#### GitHub archive — TFB API Explorer
- **Repository:** `fished43-hub/apitest` (private) — https://github.com/fished43-hub/apitest
- **Repo ID:** 1217499197 — created 2026-04-22, TypeScript
- **Status:** The repo was later reused and overwritten with the NEXUS Portal files (Session 3 pushes). The **original explorer code lives in the initial commit** `1fb9519dbe` and can be restored at any time.

Explorer source files recoverable from commit `1fb9519dbe`:

| File | Description |
|------|-------------|
| `src/pages/LoginPage.tsx` | Token auth screen |
| `src/pages/DashboardPage.tsx` | Summary tiles (cardholders, cards, locations, etc.) |
| `src/pages/CardholdersPage.tsx` | Full CRUD cardholder list + forms |
| `src/pages/CardsPage.tsx` | Full CRUD card list + issue form |
| `src/pages/LocationsPage.tsx` | Full CRUD locations |
| `src/pages/ResourceGroupsPage.tsx` | Full CRUD resource groups (filtered by location) |
| `src/pages/ResourcesPage.tsx` | Full CRUD resources (filtered by resource group) |
| `src/pages/CardAttemptsPage.tsx` | POST auth attempt form + read-only results log |
| `src/pages/APILogsPage.tsx` | Client-side log of every API call this session |
| `src/pages/StressTestPage.tsx` | 21-step automated CRUD stress test runner |
| `src/api/client.ts` | Proxy-routed API client (same file carried forward) |
| `src/api/types.ts` | TypeScript types (same file carried forward) |
| `src/components/Sidebar.tsx` | Explorer sidebar nav |
| `src/components/ui.tsx` | Shared UI primitives for the explorer |
| `supabase/functions/tfb-proxy/index.ts` | Edge Function proxy (same, still deployed) |

To resurrect the explorer: clone `fished43-hub/apitest`, checkout commit `1fb9519dbe`, and run `npm install && npm run dev`.

### 2026-04-28 — Session 3
**NEXUS Portal — Epic 1 shell built**

#### Decisions made this session
- **Use TFB Identity Store as primary data source** for Organizations and Identity Records — Supabase stores extended NEXUS fields not supported by TFB (VMB status, badge types, PII scoring, etc.)
- **Skip authentication** for now — RLS policies temporarily allow anon + authenticated full access; will tighten in Epic 2
- **Follow SOW build sequence** — Subscription (1) → Organizations (2) → Identity Records (3) → Users (4) → Roles (5) → Onboarding (6) → Products (7)
- **Design system** matches Lovable prototype: Inter + JetBrains Mono, blue primary, clean light theme, collapsible sidebar

#### What was built
| Module | Status | Notes |
|--------|--------|-------|
| Design system | Complete | Tailwind config, CSS vars, fonts, color ramps |
| App shell + Sidebar | Complete | Collapsible nav with all product sections, section labels |
| Dashboard | Complete | KPI tiles, activity feed, security posture panel, module grid |
| Subscription & Feature Gates | Complete | Tier selector, feature flag toggles by category, photo retention policy |
| Organizations | Complete | List (search + type filter), Create form, Detail view with tabs |
| Identity Records | Complete | List (search + org filter + VMB status), Detail view with tabs |
| Onboarding Wizard | Complete | 4-step guided setup with Supabase write on step 1 |
| Security & Audit | Complete | PII Metering™ hero, self-audit findings, compliance posture |
| Placeholder pages | Complete | All remaining modules stubbed with COMING SOON state |

#### Database migrations applied
1. `nexus_epic1_foundation` — Full Epic 1 schema (7 tables, enums, RLS, indexes, triggers)
2. `nexus_allow_anon_org_crud` — Temporary anon-role policies for pre-auth development

#### What to do next session
1. Wire TFB Identity Store API into Organizations page (populate from `/v1/organizations/` + merge with Supabase extended fields)
2. Wire TFB Cardholders API into Identity Records page (populate from `/v1/cardholders/` + merge with Supabase)
3. Test organization creation, detail view, and identity record flows end-to-end
4. Set up GitHub repository
