# CWS Donor CRM

**Centre for Wildlife Studies — Donor Customer Relationship Management**

A full-stack donor stewardship and conservation grant management platform built with a Liquid Glass React + TypeScript + Tailwind CSS frontend and a TypeScript + PostgreSQL backend.

## Repository Structure

```text
CWS-Donor-CRM/
├── frontend/                 # React + TypeScript + Vite + Tailwind CSS
│   ├── public/images/        # Wildlife & donor avatar assets
│   └── src/
│       ├── components/       # UI primitives, dashboard, donor, and AI assistant components
│       ├── pages/            # Route page components
│       ├── hooks/            # Custom React hooks (Liquid Glass cursor, tilt, magnetic)
│       ├── lib/              # Utilities and formatters
│       ├── types/            # TypeScript domain interfaces
│       └── App.tsx
├── backend/                  # REST API server (routes, models, controllers, middleware)
├── docs/                     # Architecture, database schema, and integration documentation
├── .env.example              # Safe environment variable template
└── .gitignore                # Excludes secrets, dependencies, and build outputs
```

## Quick Start (Frontend)

```bash
cd frontend
npm install
npm run dev
```

## Security Notes

- Never commit `.env` files, API keys, certificates (`*.pem`, `*.key`), or donor PII exports.
- All external integration secrets (Razorpay, Flodesk, AI providers) belong strictly on the backend.
