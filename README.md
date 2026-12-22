# FSUDO Institute

Full-stack [Next.js 16](https://nextjs.org/) (App Router) + React 19 + TypeScript application.

## Scripts

- `npm run dev` — Start the Next.js development server
- `npm run build` — Create a production build
- `npm run start` — Start the production server
- `npm run lint` — Run ESLint (`eslint-config-next`)
- `npm run typecheck` — Run TypeScript type checking (`tsc --noEmit`)

## Project Structure

```text
app/
├── (public)/              # Public-facing routes, layout, and error boundary
├── admin/
│   ├── (dashboard)/       # Admin dashboard route group (layout, loading, pages)
│   └── login/             # Admin login route
├── api/
│   └── health/            # Full-stack API Route Handler
├── globals.css
├── layout.tsx
└── not-found.tsx
components/
├── layout/                # Shared layout shells (public-shell, admin-shell)
└── ui/                    # Reusable UI primitives
features/                  # Feature-based domain modules
lib/
└── env/                   # Public & server environment helpers
public/                    # Static assets
instrumentation.ts         # Next.js server instrumentation hook
```
