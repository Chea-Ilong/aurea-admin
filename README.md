# AUREA Admin Panel

## Overview

The AUREA Admin Panel is a React-based administration dashboard built with [React Admin](https://marmelab.com/react-admin/) and [Supabase](https://supabase.com/). It provides full CRUD (Create, Read, Update, Delete) management for all database tables in the AUREA platform, along with a visual dashboard showing platform metrics.

## Tech Stack

| Technology | Purpose |
|---|---|
| **React Admin** (v5) | Admin UI framework with List, Show, Create, Edit views |
| **ra-supabase** | Supabase data provider and auth integration |
| **Supabase** | Database (PostgreSQL), Authentication, Storage |
| **Recharts** | Dashboard charts and data visualizations |
| **MUI (Material UI)** | UI component library with custom Supabase-inspired theme |
| **Vite** | Build tool and dev server |
| **TypeScript** | Type safety |

## Getting Started

### Prerequisites
- Node.js (v18+)
- A Supabase project with the AUREA schema applied

### Installation

```bash
cd admin-panel
npm install
```

### Environment Variables

Create a `.env` file in the `admin-panel/` directory:

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

### Running

```bash
npm run dev
```

The admin panel runs on `http://localhost:5173` by default.

---

## Authentication & Authorization

### Login

The admin panel uses **Supabase Auth** for login. Users sign in with email and password through the `ra-supabase` `LoginPage` component.

> **Important:** The admin panel authenticates against Supabase's `auth.users` table, NOT the application's `public.users` table. Users must exist in both systems.

### Role-Based Access Control

Access to the admin panel is restricted to users with the `admin` role:

| Role | Access |
|---|---|
| `admin` | Full access to the admin panel and all resources |
| `user` | **Blocked** — login is rejected with "Access denied" |

The role is stored in the `public.users` table in the `role` column (default: `'user'`).

### How It Works

1. **Login** — User authenticates via Supabase Auth. After successful auth, the `authProvider` checks `public.users.role`. If not `admin`, the session is immediately terminated.
2. **checkAuth** — On every page navigation, the role is re-verified. If the role was changed to non-admin, the user is logged out.
3. **getPermissions** — Returns the user's role, accessible in components via `usePermissions()`.

### Setting Up an Admin User

1. Create the user in **Supabase Auth** (Dashboard → Authentication → Users → Add user)
2. Ensure a matching row exists in `public.users` with the same email
3. Set the role:
```sql
UPDATE users SET role = 'admin' WHERE email = 'your-email@example.com';
```

---

## Dashboard

The main dashboard displays six summary cards and four chart sections:

### Summary Cards (Top Row)

| Card | Source Table | Metric |
|---|---|---|
| Total Users | `users` | Total count |
| Projects Extracted | `project_price` | Total count |
| Market Benchmarks | `market_benchmarks` | Total count |
| Invoices Created | `invoice` | Total count |
| Onboarding Sessions | `onboarding_sessions` | Total count |
| Pricing Profiles | `pricing_profiles` | Total count |

### Charts

| Chart | Type | Description |
|---|---|---|
| **Average Market Rates** | Bar Chart | Median hourly rates grouped by seniority level (junior, mid, senior, expert) from `market_benchmarks` |
| **Recent Project Pricing** | Area Chart | Calculated UREA rates for the 15 most recent projects from `project_price` |
| **Onboarding Funnel** | Donut/Pie Chart | Breakdown of onboarding sessions by status (completed, in progress, abandoned) |
| **User Registrations** | Line Chart | New user signups aggregated by month |
| **Top Categories** | Horizontal Bar Chart | Most popular portfolio categories based on `user_category` join counts |
| **Recent Activity** | Feed/List | Latest 10 events across users, projects, invoices, and onboarding sessions, sorted by time |

---

## Resource Management

The admin panel provides full CRUD for 12 database resources:

### Users & Profiles

| Resource | DB Table | Primary Key | Description |
|---|---|---|---|
| **Users** | `users` | `user_id` | User accounts with auth data, email verification, role |
| **Profiles** | `user_profile` | `profile_id` | Extended profile: bio, skills, location, seniority, avatar |

### Portfolios & Categories

| Resource | DB Table | Primary Key | Description |
|---|---|---|---|
| **Portfolios** | `portfolio` | `portfolio_id` | User portfolio with PDF URL and public visibility toggle |
| **Categories** | `category` | `category_id` | Freelance service categories (e.g., "UI/UX Design") |
| **User Categories** | `user_category` | `(portfolio_id, category_id)` | Join table linking portfolios to categories |

### Projects & Deliverables

| Resource | DB Table | Primary Key | Description |
|---|---|---|---|
| **Projects** | `project_price` | `project_id` | Client projects with Gemini-extracted data and calculated UREA rate |
| **Deliverables** | `project_deliverable` | `deliverable_id` | Project deliverables with item arrays (from Gemini extraction) |

### Pricing

| Resource | DB Table | Primary Key | Description |
|---|---|---|---|
| **Base Pricing** | `base_price` | `base_price_id` | Legacy base rate calculation (salary, costs, margins) |
| **Pricing Profiles** | `pricing_profiles` | `pricing_profile_id` | UREA calculator: fixed/variable costs, income, billable hours |

### Market Data

| Resource | DB Table | Primary Key | Description |
|---|---|---|---|
| **Market Benchmarks** | `market_benchmarks` | `benchmark_id` | Cambodia freelance market rates by category, seniority, and region |

### Billing & Onboarding

| Resource | DB Table | Primary Key | Description |
|---|---|---|---|
| **Invoices** | `invoice` | `invoice_id` | Generated invoices linked to projects |
| **Onboarding** | `onboarding_sessions` | `session_id` (UUID) | AI-driven onboarding conversation state and collected data |

### Features Per Resource

Each resource supports:
- **List** — Paginated table with sortable columns
- **Show** — Read-only detail view of a single record
- **Create** — Form to add a new record
- **Edit** — Form to modify an existing record

Some resources also include:
- **Search filters** (Users, Projects, Benchmarks, Invoices, Onboarding)
- **Dropdown filters** (Users by auth_provider, Projects by client_type/region, Benchmarks by seniority/region, Onboarding by status)
- **Bulk actions** (Export, Delete)
- **Reference fields** linking to related records (e.g., Projects → Users, Benchmarks → Categories, Invoices → Projects)

---

## Project Structure

```
admin-panel/
├── .env                          # Supabase credentials
├── index.html                    # Entry HTML
├── package.json                  # Dependencies
├── vite.config.ts                # Vite configuration
├── public/                       # Static assets
└── src/
    ├── App.tsx                   # Main app — registers all Resources
    ├── authProvider.ts           # Supabase auth + admin role check
    ├── dataProvider.ts           # Supabase data provider with primary key mappings
    ├── Dashboard.tsx             # Dashboard with summary cards and charts
    ├── supabase.ts               # Supabase client initialization
    ├── theme.ts                  # Light and dark theme (Supabase-inspired)
    ├── main.tsx                  # React entry point
    └── resources/                # One file per database table
        ├── users.tsx
        ├── user_profile.tsx
        ├── portfolio.tsx
        ├── projects.tsx
        ├── project_deliverable.tsx
        ├── base_price.tsx
        ├── pricing_profiles.tsx
        ├── benchmarks.tsx
        ├── categories.tsx
        ├── user_category.tsx
        ├── invoice.tsx
        └── onboarding_sessions.tsx
```

---

## Key Configuration

### Data Provider (`dataProvider.ts`)

Uses `ra-supabase`'s `supabaseDataProvider` with custom primary key mappings since the database uses named PKs (e.g., `user_id`, `project_id`) instead of the default `id`:

| Table | Primary Key(s) |
|---|---|
| `users` | `user_id` |
| `user_profile` | `profile_id` |
| `portfolio` | `portfolio_id` |
| `project_price` | `project_id` |
| `project_deliverable` | `deliverable_id` |
| `base_price` | `base_price_id` |
| `pricing_profiles` | `pricing_profile_id` |
| `market_benchmarks` | `benchmark_id` |
| `category` | `category_id` |
| `user_category` | `portfolio_id`, `category_id` (composite) |
| `invoice` | `invoice_id` |
| `onboarding_sessions` | `session_id` |

### Theme (`theme.ts`)

Custom light and dark themes inspired by Supabase's design system:
- Primary brand color: `#24b47e` (Supabase Green)
- Clean borders, no box shadows
- Inter font family
- Rounded buttons and cards

---

## Security Notes

- Authentication is **required** (`requireAuth` prop on `<Admin>`)
- Only users with `role = 'admin'` in `public.users` can access the panel
- Role is verified on login **and** on every subsequent page navigation
- Non-admin users are immediately signed out if they attempt access
- For production, enable **Row Level Security (RLS)** on all Supabase tables to prevent direct API access with the anon key
