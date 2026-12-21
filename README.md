# FieldProBD Frontend

The FieldProBD web client is deployed at **[b7-a07-fieldprobdclient.vercel.app](https://b7-a07-fieldprobdclient.vercel.app/)**.

## 1. Project Overview

FieldProBD Frontend is the browser-facing application for the FieldProBD service marketplace. It contains the public marketing pages, customer and technician account flows, and role-based workspaces for customers, technicians, and administrators.

The frontend communicates with the FieldProBD API. The API service's production URL is **[b7-a06-fieldprobd.vercel.app](https://b7-a06-fieldprobd.vercel.app/)**; API request paths are defined in this repository.

## 2. Project Description

This project uses the Next.js App Router to deliver public pages and authenticated dashboard experiences. Users can register or sign in, browse services, manage marketplace activity, and complete role-specific tasks. Administrators have management views for users, bookings, categories, activity, and technician applications.

Route groups such as `(public)`, `(marketing)`, and `(authentication)` organize the source without becoming URL segments.

## 3. Key Features

- Public home and About Us pages.
- Customer and technician registration, email verification, and sign-in forms.
- Forgot-password and reset-password flows using email verification codes.
- Optional Google sign-in using Google's credential response.
- Public service browsing and featured-service content.
- Customer dashboard pages for services, bookings, payments, reviews, and profile.
- Technician dashboard pages for services, booking requests, availability, payments, profile, and credential applications.
- Administrator dashboard pages for users, bookings, categories, activity, and technician-application review.
- Client-side authentication and role guards around dashboard layouts.
- Responsive UI built with Tailwind CSS and reusable components.

## 4. Technology Stack

| Area | Technology |
| --- | --- |
| Framework | Next.js 16.5.1 App Router |
| UI runtime | React 19.3.1 |
| Language | TypeScript with strict checking |
| Package manager | pnpm 12.8.1 |
| Styling | Tailwind CSS 4.3.3, `tw-animate-css` |
| Component setup | shadcn/ui configuration and project-owned UI components |
| Server-state fetching | TanStack Query |
| Forms and validation | TanStack React Form and Zod |
| HTTP client | ofetch |
| Google sign-in | `@react-oauth/google` |
| Icons | Lucide React |
| Linting and formatting | Biome |

## 5. Project Architecture

- **App Router:** `src/app` defines pages and nested layouts. Route groups keep public marketing and authentication pages organized.
- **API modules:** `src/api` contains typed request functions grouped by feature.
- **HTTP client:** `src/lib/apiClient.ts` configures the API base URL and includes browser credentials with requests.
- **Providers:** `src/providers` sets up TanStack Query, Google OAuth when configured, and the tooltip provider.
- **Hooks:** `src/hooks` wraps API calls with TanStack Query mutations and queries.
- **Authentication and access control:** `src/components/auth` checks the current user and guards dashboard layouts by role.
- **Forms and validation:** `src/components/form` contains account forms; schemas are kept in `src/validation`.
- **Reusable UI:** `src/components/ui` contains the UI primitives used across the application.

The root layout loads the global stylesheet and fonts, and renders the application providers and toast notifications. Pages and components that use browser state, forms, or navigation are client components where needed.

## 6. Folder Structure

```text
.
├── public/                         # Static public assets
├── src/
│   ├── api/                        # Auth, dashboard, service, and application API functions
│   ├── app/
│   │   ├── (public)/
│   │   │   ├── (authentication)/   # Login, registration, verification, and password pages
│   │   │   └── (marketing)/        # Home page and About Us
│   │   ├── dashboard/
│   │   │   ├── admin/              # Administrator workspace routes
│   │   │   ├── customer/           # Customer workspace routes
│   │   │   ├── technician/         # Technician workspace routes
│   │   │   ├── layout.tsx          # Authentication guard for dashboard routes
│   │   │   └── page.tsx            # Redirects to the user's role dashboard
│   │   ├── globals.css             # Tailwind imports and global theme variables
│   │   └── layout.tsx              # Root layout, fonts, providers, and toaster
│   ├── assets/svg/                 # SVG/React assets
│   ├── components/
│   │   ├── auth/                   # Authentication and role guards
│   │   ├── dashboard/              # Dashboard shells and feature components
│   │   ├── form/                   # Authentication and account forms
│   │   ├── layout/public/          # Public navigation and marketing sections
│   │   ├── modules/google-login/   # Google Login button and credential handling
│   │   └── ui/                     # Shared UI primitives
│   ├── hooks/                      # TanStack Query hooks
│   ├── lib/                        # API client and utilities
│   ├── providers/                  # Query, Google OAuth, and UI providers
│   ├── routes/                     # Role-specific dashboard navigation
│   ├── types/                      # Shared API and user types
│   └── validation/                 # Zod form schemas
├── biome.json                      # Biome configuration
├── components.json                 # shadcn/ui configuration
├── next.config.ts                  # Next.js, React Compiler, and Turbopack settings
├── package.json                    # Dependencies and scripts
├── pnpm-lock.yaml                  # Locked dependency graph
└── tsconfig.json                   # TypeScript configuration and @/* alias
```

### Application routes

The route groups in parentheses are organizational and are not part of the URL.

| URL | Page |
| --- | --- |
| `/` | Public home |
| `/about-us` | About Us |
| `/apply` and `/apply/verify-account` | Technician application account flow |
| `/login` | Sign-in |
| `/register` and `/register/verify-account` | Customer registration and verification |
| `/forgot-password` and `/reset-password` | Password recovery |
| `/dashboard` | Role-aware dashboard redirect |
| `/dashboard/admin` and its `activity`, `bookings`, `categories`, `technician-applications`, and `users` routes | Administrator workspace |
| `/dashboard/admin/technician-applications/[id]` | Technician application details |
| `/dashboard/customer` and its `bookings`, `payments`, `profile`, `reviews`, and `services` routes | Customer workspace |
| `/dashboard/customer/payments/cancel` and `/dashboard/customer/payments/success` | Payment return pages |
| `/dashboard/technician` and its `application`, `availability`, `bookings`, `payments`, `profile`, and `services` routes | Technician workspace |

## 7. Prerequisites

- Node.js **20.9.0 or later** (the installed Next.js package declares this minimum).
- pnpm **12.8.1**, as declared by `packageManager` in `package.json`.
- Access to a running FieldProBD API for live authentication and marketplace data.
- A Google OAuth web client ID if Google sign-in is required.

## 8. Installation and Setup

```powershell
git clone https://github.com/Saddam2508/b7-a07-fieldprobdclient.git
Set-Location b7-a07-fieldprobdclient
corepack enable
corepack prepare pnpm@12.8.1 --activate
pnpm install
```

Create or edit the root `.env.local` file and configure the variables described below. If `.env.local` already exists, preserve its other settings.

## 9. Environment Variables

| Variable | Purpose | Example |
| --- | --- | --- |
| `NEXT_PUBLIC_API_BASE_URL` | API origin used by the shared `ofetch` client. The API modules append their `/api/...` or `/api/v1/...` paths. | `http://localhost:5000` |
| `NEXT_PUBLIC_GOOGLE_CLIENT_ID` | Enables the Google OAuth provider and Google Login button. | `your-web-client-id.apps.googleusercontent.com` |

Example local `.env.local`:

```dotenv
NEXT_PUBLIC_API_BASE_URL=http://localhost:5000
NEXT_PUBLIC_GOOGLE_CLIENT_ID=your-web-client-id.apps.googleusercontent.com
```

For production, set `NEXT_PUBLIC_API_BASE_URL` to the API origin, for example `https://b7-a06-fieldprobd.vercel.app`. Set the Google client ID to the web client configured for the frontend's domains.

Both variables begin with `NEXT_PUBLIC_` and are exposed in browser-facing code. They must not contain secrets, private keys, passwords, access tokens, or client secrets. The Google client ID is an identifier intended for browser use; it is not a Google client secret.

Google sign-in is optional at runtime: without `NEXT_PUBLIC_GOOGLE_CLIENT_ID`, the provider is not mounted and the Google button is not rendered.

## 10. Development Server

Start the local development server:

```powershell
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000). Stop the server with `Ctrl+C`.

## 11. Production Build

Build the optimized production application and run it locally:

```powershell
pnpm run build
pnpm start
```

`pnpm start` serves the previously built application; run the build first.

## 12. Available npm Scripts

These are the scripts defined in `package.json`:

| Command | Description |
| --- | --- |
| `pnpm dev` | Start Next.js in development mode. |
| `pnpm run build` | Create the production build. |
| `pnpm start` | Serve the production build. |
| `pnpm run lint` | Run `biome check`. |
| `pnpm run format` | Format files in place with Biome. |

There is no dedicated test or type-check script in `package.json`. Run the TypeScript compiler directly when needed:

```powershell
pnpm exec tsc --noEmit
```

## 13. Authentication System

The frontend uses the API for authentication and current-user data:

1. The login and registration forms send requests through functions in `src/api/auth.api.ts`.
2. After successful login, the auth hook requests `/api/auth/me` and stores the returned profile in the TanStack Query cache.
3. `AuthGuard` checks for a current user and redirects unauthenticated users to `/login`.
4. `RoleGuard` limits each dashboard layout to its configured role set.
5. Logout calls the API and clears cached user and dashboard queries.

The frontend does not implement its own token-signing or session system. Its shared API client uses `credentials: "include"` so browser credentials can accompany API requests.

## 14. Google Social Login

Google sign-in uses `@react-oauth/google` and the Google `GoogleLogin` component:

1. `src/providers/google-auth.provider.tsx` wraps the application in `GoogleOAuthProvider` when `NEXT_PUBLIC_GOOGLE_CLIENT_ID` is set.
2. `src/components/modules/google-login/GoogleLogin.tsx` receives the Google credential response.
3. The component sends the credential as `{ idToken }` through `googleOAuth` in `src/api/auth.api.ts` to `POST /api/auth/google`.
4. On success, the auth hook refreshes the current-user query and the component navigates to `/dashboard`.
5. The same Google Login component is used in the login and registration forms when configured.

The frontend does not persist the ID token itself, and it currently has no account-linking screen or client API function.

### Google Cloud Console

For local and production Google sign-in:

1. Configure an OAuth client for a **Web application** in Google Cloud Console.
2. Add the exact frontend origins under **Authorized JavaScript origins**, such as `http://localhost:3000` and `https://b7-a07-fieldprobdclient.vercel.app`.
3. Set the resulting client ID as `NEXT_PUBLIC_GOOGLE_CLIENT_ID` in the relevant environments.
4. Do not put a Google client secret in this frontend project.

The frontend uses the credential callback rather than implementing a separate OAuth redirect flow.

## 15. Role-Based Dashboards

`/dashboard` reads the current user's role and redirects to the matching workspace:

| Role | Dashboard |
| --- | --- |
| `ADMIN` or `SUPER_ADMIN` | `/dashboard/admin` |
| `CUSTOMER` | `/dashboard/customer` |
| `TECHNICIAN` | `/dashboard/technician` |

Each role dashboard has its own layout, navigation configuration, and `RoleGuard`. These guards control the frontend experience; API authorization must still be enforced by the API service.

## 16. API Integration

`src/lib/apiClient.ts` creates a shared ofetch client with `NEXT_PUBLIC_API_BASE_URL` and `credentials: "include"`. Feature-specific request functions live in `src/api`:

- `auth.api.ts`: login, registration, account verification, password recovery, logout, current-user lookup, and Google sign-in.
- `service.api.ts`: public service listing.
- `dashboard.api.ts`: role-specific dashboard statistics and booking lists.
- `technician-application.api.ts`: technician application submission, document upload, administrator review, and document download.

The modules use both `/api/...` and `/api/v1/...` request paths. Configure the base URL as the API origin rather than duplicating a path prefix used by the request function.

## 17. State Management and Data Fetching

- TanStack Query manages API queries, mutations, caching, and query invalidation.
- `src/providers/query.provider.tsx` creates a shared QueryClient with a default query stale time of one minute.
- Feature hooks in `src/hooks` provide query and mutation access to components.
- React component state handles local UI state such as password visibility and OTP countdowns.
- No separate Redux or Zustand store is configured.

## 18. Form Validation

Forms use TanStack React Form with Zod schemas from `src/validation/auth.validation.ts`. Login, registration, forgot-password, and reset-password forms validate at submission. Account verification uses the `input-otp` component and local state.

Client-side validation improves feedback but is not a substitute for API-side validation.

## 19. UI Components and Design System

- Tailwind CSS v4 is imported from `src/app/globals.css`, along with `tw-animate-css` and shadcn's Tailwind stylesheet.
- Theme colors and component tokens are defined as CSS variables in the global stylesheet.
- `components.json` records the shadcn/ui setup (`base-rhea` style, Lucide icons, CSS variables, and source aliases).
- Shared controls and primitives are in `src/components/ui`; feature-specific UI remains in the relevant `form`, `dashboard`, and `layout` folders.
- `src/lib/utils.ts` re-exports the `cn` utility.
- `next.config.ts` enables the React Compiler and configures the Tailwind Turbopack CSS loader.

There is no separate Tailwind configuration file in the project root; styling is configured through the CSS entry point and the Next.js configuration.

## 20. Deployment on Vercel

The production frontend is available at **[https://b7-a07-fieldprobdclient.vercel.app](https://b7-a07-fieldprobdclient.vercel.app/)**.

For a Vercel deployment:

1. Import the frontend repository as a Next.js project.
2. Set `NEXT_PUBLIC_API_BASE_URL` and, if Google sign-in is enabled, `NEXT_PUBLIC_GOOGLE_CLIENT_ID` in the Vercel project's environment settings.
3. Include the production frontend origin in the Google OAuth client's authorized JavaScript origins.
4. Confirm the API service accepts requests from the deployed frontend origin with browser credentials enabled.
5. Deploy or redeploy after changing environment variables; `NEXT_PUBLIC_` values are included in the frontend build.

The API service is deployed separately at **[https://b7-a06-fieldprobd.vercel.app](https://b7-a06-fieldprobd.vercel.app/)**. This README covers only the frontend repository.

## 21. Troubleshooting

### API requests fail or time out

- Confirm `NEXT_PUBLIC_API_BASE_URL` points to the API origin and is available to the current environment.
- Check that the API service is reachable and allows the deployed frontend origin.
- Because browser credentials are included, verify the API's cross-origin credential policy is compatible with the frontend origin.

### Google Login is missing

- Set `NEXT_PUBLIC_GOOGLE_CLIENT_ID` and restart the development server or redeploy.
- The Google provider and button are intentionally omitted when this value is missing.

### Google sign-in is rejected

- Confirm the configured client ID matches the Google Cloud web OAuth client.
- Check the browser origin against the OAuth client's authorized JavaScript origins.
- Ensure the client ID is available in the active environment and rebuild after changing a `NEXT_PUBLIC_` variable.

### Dashboard redirects to Login

- Check the API base URL and the `/api/auth/me` request in the browser's network panel.
- Confirm the API request can send and receive browser credentials and that the API is reachable.

### Install, lint, or build failures

- Use the package manager version declared in `package.json` and reinstall with `pnpm install`.
- Confirm Node.js is version 20.9.0 or later.
- Run `pnpm exec tsc --noEmit` to check TypeScript independently from the production build.

## 22. Security Considerations

- Treat every `NEXT_PUBLIC_` value as public. Never put secrets in frontend environment variables or source files.
- Do not store Google ID tokens, passwords, or other credentials in browser storage.
- Use HTTPS for production frontend and API origins.
- Keep account access checks on the API; client-side guards are not a security boundary.
- Do not ship demo or privileged account credentials as form defaults or in repository files.
- Ensure environment variables are set per deployment environment and review changes before publishing.
