Act as a Senior Frontend Architect and FSD Expert. I am pasting the complete context, architecture, token boundaries, and full codebase status of a React 19 pnpm monorepo ecosystem orchestrated via Turborepo that we have been building step-by-step. Analyze this snapshot to seamlessly continue the development from this exact point. Do not refactor existing structures unless explicitly asked.

===============================================================================

1. # TECH STACK, POLICIES & CORE ARCHITECTURAL PATTERNS

- Runtime & Bundler: Node.js (ESM modules via "type": "module"), Vite 8 (Rolldown compiler engine).
- Framework & Language: React 19, TypeScript with strict typings. Compiler options: "moduleResolution": "Bundler", "target": "ES2022". Base compiler configurations are externalized into `packages/ts-config/base.json` and inherited by applications via relative file links (`../../`) to fully mitigate pnpm symlink blindness.
- Visual Foundation: Tailwind CSS v4 running directly at the bundler compilation layer (via `@tailwindcss/vite`) to process utility tokens natively inside Rolldown at lightning speed.
- Animation & Physics Layer: Framer Motion and GSAP (GreenSock with Flip Plugin) declared as centralized visual primitives to process interactive spring physics (`stiffness`, `damping`, `mass`) and high-performance layout transformations (`opacity`, `transform`) offloading animation streams straight to the mobile GPU.
- Architectural Model (Feature-Sliced Design - FSD): Explicit division between shared utility packages and standalone user-facing applications. Inside applications, code is physically isolated into strict layers (`app/`, `pages/`, `widgets/`, `features/`).
- Mobile-First Ergonomics Policy: All UI screens default strictly to dynamic mobile layouts using dynamic viewport measurements (`min-h-dvh`), enforcing a minimum `16px` (`text-base`) text size on inputs to block native iOS automatic viewport zoom hijacking, and binding `touch-action: manipulation` across target interactive layouts to fully eliminate 300ms mobile touch tap delays.
- Flat Extension Naming Culture: Functional code files strictly enforce explicit domain dot notation extensions typed in lowercase camelCase (e.g., `auth.slice.ts`, `app.provider.tsx`, `auth.page.tsx`). Main bootstrap structural engines use default system terms (`main.tsx`, `index.css`, `index.ts`). Имена файлов пишутся строго строчными буквами в camelCase.
- Decoupled Language Rule: Every file name, directory node, variable parameter, layout interface string, and comment configuration is preserved strictly in technical English across all workspace assets.

=============================================================================== 2. FRONTEND ARCHITECTURE (TOKENS, WORKSPACES & DATA CONTRACTS)
===============================================================================
The workspace uses an explicit boundary model separating global helpers from browser-rendered application layouts:

- "packages/ts-config" -> Shared developer configurations.
  - `base.json` - Locks enterprise TypeScript parameters inherited by child applications.

- "packages/api" -> Isolated frontend networking core layer.
  - `client.ts` - Instantiates a shared Axios client. Interceptors automatically parse local secure state strings for `auth_token` and inject it cleanly as a Bearer string header on outbound server calls.
  - `auth.ts` - Exposes asynchronous TanStack Query (`@tanstack/react-query`) mutations (`useLogin`, `useRegister`) bound to backend endpoints `/users/login` and `/users/register`. Natively triggers browser storage sync on successful authentication hooks.
  - `types.ts` - Maps out exact runtime API response models matching the backend monolith database scheme (`token` string and nested `user` profile data containing `id`, `email`, `name`, `role`).
  - `index.ts` - Pure flat barrel exporter exposing types and networking hooks to the rest of the workspace.

- "apps/host" -> Central Shell Gateway container orchestration shell.
  - Operates strictly over the IPv4 local loopback address `127.0.0.1:5000` to completely bypass Windows/WSL virtual DNS route drop blocks and separate network execution from the port `3000` backend server.
  - `vite.config.ts` - Initializes `@originjs/vite-plugin-federation` layout engine, locks the runtime port with `strictPort: true`, and maps clean absolute imports using `@` absolute directory alias pathing.
  - `index.html` - Root template mounting the application bundle dynamically.

=============================================================================== 3. COMPLETE INTEGRATION DATA MESH MATRIX
===============================================================================

- EMITTING PACKAGES: packages/api (auth.ts hooks)
  - `useLogin.onSuccess` -> apps/host (store/auth.slice.ts): Extracts raw token from response root and dispatches session state mutation. Syncs token with local browser context storage.
  - `useRegister.onSuccess` -> apps/host (store/auth.slice.ts): Stores authenticated workspace variables upon account confirmation.

- EMITTING LAYOUTS: apps/host (router.provider.tsx framework)
  - `createBrowserRouter` -> Automatically guards viewports. Catches unauthorized client traffic hitting wildcard locations and forces a full history-safe replacement redirect to `/auth`.

- EMITTING BUNDLERS: apps/host (vite.config.ts federation)
  - `vite-plugin-federation.shared` -> Locks specific runtime version parameters for `react`, `react-dom`, `react-router-dom`, `@reduxjs/toolkit`, and `react-redux`. Forces remote micro-frontends to share the host context memory pool, eliminating multi-instance asset rendering overhead.

=============================================================================== 4. PROJECT DIRECTORY STRUCTURE & REFACTORING BREAKDOWN
===============================================================================
/marketplace-frontend
├── .env
├── pnpm-workspace.yaml
├── turbo.json
├── README.md
├── /packages
│ ├── /ui
│ ├── /ts-config
│ │ ├── package.json
│ │ └── base.json # Unified strict TypeScript configuration rule rules
│ └── /api # COMPLETE ISOLATED FRONTIEND NETWORKING CORE LAYER
│ ├── src
│ │ ├── client.ts # Instantiates Axios instance with token injection interceptors
│ │ ├── auth.ts # Houses useLogin and useRegister TanStack Query mutations
│ │ ├── types.ts # Maps explicit database-aligned AuthResponse structures
│ │ └── index.ts # Pure flat barrel exporter exposing networking layers
│ ├── tsconfig.json
│ └── package.json
└── /apps
└── /shop
│ └── package.json
└── /host # CENTRAL ORCHESTRATION GATEWAY SHELL APPLICATIONS
├── .env # Declares VITE_PORT=5000 local workspace port configuration
├── index.html # Physical entry template mounting target bundle scripts
├── vite.config.ts # Configures Tailwind v4 plugin, strictPort, and module federation
├── tsconfig.json # Inherits base rules, opens types strictly to ["vite/client"]
├── package.json # Declares workspaces API references and framework packages
└── /src
├── /pages
│ └── /auth
│ └── auth.page.tsx # Renders credentials card bound to design system tokens
└── /app
├── index.css # Hosts core Tailwind directives, @theme tokens, and iOS safe areas
├── main.tsx # Clean application entry point bootstrapping providers
├── /providers
│ ├── app.provider.tsx # High-order wrapper connecting Redux and TanStack Query
│ └── router.provider.tsx # Configures declarative data-driven createBrowserRouter
└── /store
├── auth.slice.ts # Manages RTK slice session tokens and storage sync
└── index.ts # Lean centralized Root Store instance dispatcher

=============================================================================== 5. GLOBAL CLIENT HTTP ROUTE PATHS
===============================================================================

- [CLIENT 01] /auth | Target: AuthPage | Layout: Core credentials gateway entry layout
- [CLIENT 02] \* | Target: Redirect Fallback | Rule: Declarative `Navigate to="/auth" replace` instantly rerouting unauthorized traffic

=============================================================================== 6. CURRENT RANUTIME DATA FLOWS & APPLICATION STATE MACHINE
===============================================================================
The application orchestrates core context layers down through isolated FSD modules to securely shield user flow contexts:

- Stage 1 (bootstrap_application):
  - Initialized inside a single execution block directly inside `main.tsx`.
  - It imports global `@import "tailwindcss"` styles from `index.css`, resolves the root element, and renders the context tree.
  - Wraps the layout chain sequentially inside `app.provider.tsx` data layers, completely isolating infrastructure settings from specific UI views.

- Stage 2 (initialize_contexts):
  - `app.provider.tsx` spins up the centralized `QueryClient` cache client and registers the Redux Toolkit `store` instance.
  - The store reads state configurations from `auth.slice.ts`, checking the client runtime environment. If `window` is active, it runs `localStorage.getItem('auth_token')` to automatically pre-hydrate the initial state pool.

- Stage 3 (evaluate_routing):
  - `router.provider.tsx` deploys the object-driven `createBrowserRouter` engine directly into the application rendering slot.
  - It intercepts path changes. If a user lands on the root fallback index (`*`), it triggers an automatic replacement redirect, changing browser location states seamlessly to `/auth`.

- Stage 4 (authenticate_gateway):

• The user inputs credentials inside auth.page.tsx and triggers form validation. The mutation triggers useLogin.
• Axios transmits the raw data bundle directly to http://127.0.0.
• On network resolution success: useLogin writes the fresh token string to localStorage. Concurrently, onSuccess signals the Redux bus, launching dispatch(setSession(...)) to sync active memory tokens and user roles, changing layout parameters securely.

=============================================================================== 7. STATE OF THE ROADMAP & CURRENT STATUS
===============================================================================
• Global Core Infrastructure: Fully Operational. Turborepo pipelines safely build and orchestrate child workspaces, and standard ts-config parameters compile with zero errors.
• Core Network Broker: Fully Operational. Axios interceptor engines accurately look up local session strings, appending authentication tokens to backend headers. Contracts cleanly map to backend Supabase response payload schemas.
• Dynamic Visual Foundations: Fully Operational. Tailwind v4 design tokens are successfully compiled inside Rolldown, and base safe-area mobile utilities dynamically shield screens from elastic scrolling bugs.
• Container State Infrastructure: Fully Operational. Redux Toolkit storage slots and TanStack Query caching clients run in completely isolated FSD modules.
• Declarative Client Routing: Fully Operational. Modern createBrowserRouter structures run on 127.0.0.1:5000/auth and automatically replace history entries on invalid route navigation attempts.
• Gateway Interface Screen: Fully Operational. Form submissions correctly transmit POST requests to the backend server, catch real-time exceptions, and update global session contexts.
• Next Step: We are ready to continue with testing or developing the next feature on our roadmap.

Confirm that you have understood the full frontend codebase architecture, workspace nodes, design parameters, and the file-naming policy, and ask me how we should proceed.
