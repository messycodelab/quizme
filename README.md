# QuizMe

Full-stack quiz generator aligned with the February 16, 2026 PRD. Users choose a topic, difficulty, and a quiz length between **1 and 50** questions; the backend enforces the cap while orchestrating OpenAI-powered quiz creation.

## Repository layout

```
/ (workspace root)
├── backend   # Node.js + Express + TypeScript API
└── frontend  # React + Vite SPA
```

## Getting started

1. **Install dependencies**
   ```bash
   npm install
   ```
   > If the install step fails inside this environment due to restricted network access, rerun it once you have internet connectivity.

2. **Environment variables**
   - Copy `backend/.env.example` to `backend/.env` and set:
     - `OPENAI_API_KEY` – server-side OpenAI API key (required)
     - `PORT` – optional (defaults to `4000`)
     - `MOCK_OPENAI` – set to `true` to use the deterministic fallback generator (no API calls), useful for local development or CI environments without OpenAI access.

3. **Development servers**
   ```bash
   # Run backend and frontend concurrently
   npm run dev
   ```
   - Backend listens on `http://localhost:4000` by default (`/health`, `/api/quiz/generate`).
   - Frontend runs via Vite on `http://localhost:5173` and proxies `/api` requests to the backend.

4. **Workspace-specific commands**
   ```bash
   npm run dev:backend      # Express server with tsx watcher
   npm run dev:frontend     # Vite dev server
   npm run lint             # Lints backend + frontend
   npm run typecheck        # TypeScript checks across workspaces
   npm run test             # Placeholder (Vitest) commands per workspace
   ```

## Backend highlights (`backend/`)

- Express server with `/api/quiz/generate` endpoint.
- Input validation via Zod (topic, difficulty, **1–50 question limit**).
- OpenAI client wrapper plus retry-friendly prompt template and schema validation on responses.
- Deterministic mock generator toggled with `MOCK_OPENAI=true` to unblock local/dev usage without an API key.
- Health route and centralized error handling.

## Frontend highlights (`frontend/`)

- React + Vite + TypeScript SPA.
- Quiz builder form with validation matching backend contract (topic, difficulty, `1–50` question slider/number input).
- Quiz runner view with progress indicator, answer selection, and submission gating until every question is answered.
- Dedicated results screen summarizing score + explanations per question.
- React Query handles quiz generation requests; Zustand stores quiz/answer state across routes.

## Testing & linting

- Vitest + Testing Library dependencies are declared for both workspaces (add suites as features stabilize).
- ESLint + Prettier configs live alongside each workspace (`backend/eslintrc.cjs`, `frontend/eslintrc.cjs`).

## Next steps

- Implement persistence (saved sessions) and pagination for large quizzes per PRD future enhancements.
- Add API retries/backoff and streaming progress indicators for 30–50 question quizzes.
