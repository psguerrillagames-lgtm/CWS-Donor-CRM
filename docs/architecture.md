# CWS Donor CRM — Architecture & Database Design

## 1. Frontend Architecture
- **Framework**: React 19 + TypeScript + Vite + React Router (`frontend/`)
- **Styling**: Tailwind CSS v3 with custom CWS design tokens (`forest-deep`, `champagne-gold`, `gutter-*`, `display-*`, `headline-*`, etc.) and custom Liquid Glass CSS effects (`.glass-panel`, `.liquid-btn`, SVG `#liquid-distortion`, custom magnetic cursor & 3D tilt, and WebGL `EdgeBlurMarqueeHero` with CSS fallback).
- **Routes**:
  - `/` — Conservation Stewardship Dashboard (`DashboardHomePage`)
  - `/donors/individual` — Individual Donors Directory & Profile (`IndividualDonorsPage`)
  - `/donors/institutional` — Institutional Donors & Grants (`InstitutionalDonorsPage`)
  - `/ai-assistant` — AI Assistant Call Notes & Human-in-the-Loop Review (`AiAssistantPage`)

## 2. Backend Architecture (Pending Phase 2 Approval)
- **Layout**: `backend/src/{routes,models,controllers,middleware}/` + `backend/src/server.ts`, listening on port `5000` (`/api/v1/*`, matching `REACT_APP_API_URL=http://localhost:5000/api`).
- **Stack**: Node.js + TypeScript + Fastify (or Express) + Zod + PostgreSQL + Prisma.
- **Security**: Argon2 password hashing, JWT access + HttpOnly rotating refresh tokens, RBAC (`admin`, `stewardship_lead`, `staff`, `viewer`), Helmet, CORS allowlist, rate limiting, and HMAC-SHA256 webhook verification.

## 3. Centralized Database Domains
1. `users`, `refresh_tokens`, `audit_logs`
2. `donors`, `donor_contacts`, `donor_relationships`, `duplicate_candidates`
3. `donor_preferences`
4. `campaigns`, `donations`, `grants`, `grant_milestones`
5. `donation_receipts` (80G / FCRA sequential numbering)
6. `events`, `event_participations`
7. `communications`, `ai_call_reviews`, `follow_up_tasks`
8. `impact_updates`
9. `import_batches`
