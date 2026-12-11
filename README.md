# ECOSPARK NEXUS — Milestone 2

A Next.js + TypeScript enterprise workspace prototype prepared for GitHub and Vercel.

## Included in this milestone

- Responsive ERP-style dashboard with light/dark mode and module navigation.
- 120+ mapped capability areas across Overview, HR, Finance, Projects, Inventory, CRM, AI, Analytics, Command Centre, Reports and Settings.
- Browser-persisted create, list, search, status-update and delete workflows for HR, Finance, Projects, Inventory and Customers.
- CSV export for individual modules and all available workspace records.
- Local analytics and a rule-based assistant that summarizes the records in the current browser.
- Demo command-centre visualization, language selector, status filters and resettable sample data.
- Supabase client configuration and starter SQL schema retained for the next backend milestone.

## Run locally

Requirements: Node.js 20.9+ and npm.

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Data and security status — read before use

This milestone is a functional front-end prototype, not a production ERP. Records are saved in the current browser's `localStorage`; they do not sync between users or devices and are not a secure database. The charts include illustrative demo data. The assistant is rule-based and does not call an AI model. The command centre is a 2D visual, not a live 3D environment. The language selector records a preference but does not yet translate every screen. CSV export is implemented; PDF export, QR camera scanning, payroll calculations, real attendance capture, real-time notifications, email delivery, and connected authentication are not yet implemented.

Do not enter real employee, customer, financial, password, or other sensitive information into this demo. Before production use, connect Supabase Auth and database CRUD, add server-side validation and per-role Row Level Security policies, implement audit logging, and test authorization. A service-role key must never be exposed in browser code or committed to GitHub.

## Supabase preparation

1. Create a Supabase project.
2. Run `supabase/schema.sql` in its SQL Editor.
3. Copy `.env.example` to `.env.local` and fill in the public project URL and anon key.
4. Implement and test authenticated server-side data access before using real records. Merely setting environment variables does not connect the current local-storage workflows to Supabase.

## Deploy

Push the project contents to a GitHub repository, import that repository in Vercel, and deploy as a Next.js application. Add environment variables in Vercel only when the backend integration is implemented. Never commit `.env.local`.

## Next engineering milestones

1. Supabase Auth, profiles, organizations and secure role-based access.
2. Database-backed CRUD for all modules with audit history and validation.
3. Finance workflows: invoices, payments, budgets and cash flow.
4. HR workflows: attendance, leave approvals, payroll and documents.
5. Project tasks, Kanban, milestones and notifications.
6. Inventory suppliers, purchase orders, QR scanning and stock movements.
7. CRM pipeline, interactions and follow-ups.
8. AI provider integration through protected server routes, with user consent and rate limits.
9. PDF reports, scheduled backups, automated tests, monitoring and production security review.
