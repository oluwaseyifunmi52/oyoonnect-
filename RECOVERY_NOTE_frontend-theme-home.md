# DAMYRA frontend theme and home recovery note

This note records the frontend gap implementation phase. No commit was created.

## Changed files

- `index.html` — pre-paint system theme selection and dark background.
- `src/context/ThemeContext.tsx` — the shared `damyra.theme` provider, guarded storage, old-key migration and system resolution.
- `src/styles/theme.css` — light/dark tokens, surface alias and font tokens.
- `src/components/layout/DashboardSidebar.tsx` — desktop Light/Dark/System controls.
- `src/styles/dashboard-home.css` — sidebar theme switch styling and 44px controls.
- `src/components/layout/MobileBottomNav.tsx` — More menu navigation and theme control behavior.
- `src/components/layout/MobileBottomNav.css` — token-based mobile menu surfaces and overlay.
- `src/pages/Home.tsx` — six service chips, live-location retry notice, explainer, states and empty/error copy, theme switch.
- `src/pages/HomeDashboard.css` — Home theme surfaces, responsive additions, footer token use and contrast states.
- `src/utils/savedState.ts` — shared safe read/write for the saved state.
- `src/pages/jobs/JobsListing.tsx` — applies the saved state to job results and the state picker.
- `src/pages/businesses/BusinessesPage.tsx` — applies the saved state to business results and directory counts.
- `src/pages/community/CommunityHome.tsx` — filters reports and open reports by saved state; hides nationwide totals for a specific state.
- `src/pages/HomeBrowsePages.tsx` — uses the shared saved-state helper and imports the existing event model.
- `RECOVERY_NOTE_frontend-theme-home.md` — this recovery note.
- Deleted ` ConversationPage_backup.tsx` — stale backup file (the filename had a leading space).

`ConversationPage_clean.tsx` and `src/index.css.bak2` were already absent when checked; they were not changed in this phase.

## State endpoint limits

- `GET /businesses/search` has no `state` field in `BusinessFilters`; this phase filters its returned businesses in the browser.
- `GET /community/reports`, `GET /community/reports/paginated`, `GET /community/reports/recent`, and `GET /community/reports/stats` do not accept a state filter. The community page currently fetches the first 15 paginated reports, then filters those locally; state results can therefore omit matching reports beyond that page. Nationwide stats are hidden when a specific state is selected.
- The public JobsListing currently calls the in-memory `jobService` and has no public jobs API endpoint. Its returned data is filtered in the browser. The separate admin `GET /admin/jobs` accepts `JobFilters`, which has `location` but no `state` field.

## Checks and known limits

- `npm.cmd run typecheck` and `npm.cmd run build` both stop on existing errors in `src/pages/ResetPassword.tsx`, `src/pages/SettingsLocation.tsx`, and `src/services/professionalServices.ts`. The project instructions prohibit changing password/auth or service/API behavior in this phase.
- `npm.cmd run lint` fails on 16 existing `no-explicit-any` errors in `src/services/professionalServices.ts`, alongside existing warnings elsewhere.
- The computer-use browser failed to initialize. I could not visually inspect 360px, 768px, or 1440px screenshots, or measure rendered contrast/focus states. The dev server starts at `http://127.0.0.1:5175/`.
- Existing legacy color literals remain outside the tokenized Home footer and the new/updated theme-switch and state/error styles in `src/pages/HomeDashboard.css`, `src/styles/dashboard-home.css`, and `src/components/layout/MobileBottomNav.css`. A full conversion of those legacy styles remains open.

Targeted ESLint with `--quiet` on the changed TypeScript files passed. The dev-server root returned HTTP 200. The full visual pass remains unverified because the computer-use runtime could not initialize.

## Latest approved redesign pass (2026-12-03)

Snapshot: `C:\Users\USER\OneDrive\Desktop\DAMYRA_Backup_20261202_01` (verified before this pass; see status note below).

Additional files changed in this pass:

- `index.html` ? first-paint system theme background and color-scheme.
- `src/context/ThemeContext.tsx` ? update theme attributes immediately when selection changes; avoid rewriting the preference from the effect.
- `src/styles/theme.css` ? dark palette aligned to brief and removed mobile light palette overrides.
- `src/pages/Home.tsx` ? solid search-first hero, one search/state picker, compact mobile brand header, labelled sample News/Gatherings, error retry action, and shared mobile nav on Home.
- `src/pages/HomeDashboard.css` ? responsive Home layout, shared token surfaces, desktop rail, phone header/nav spacing, accessible targets and visible focus.
- `src/components/layout/MobileBottomNav.tsx` ? More menu close action and theme choices.
- `src/components/layout/MobileBottomNav.css` ? More sheet controls and mobile tab sizing.
- `src/App.tsx` ? removed the global duplicate mobile nav; Home owns the shared nav because it has its own shell.

Checks after this pass: TypeScript and production build still stop on baseline errors in `ResetPassword.tsx`, `SettingsLocation.tsx`, and `professionalServices.ts`. Full lint previously reported 16 errors and 1,021 warnings across the existing tree. Browser automation failed to initialize and no server was listening on port 5175, so the viewport/theme matrix could not be visually checked.

Note: the full snapshot was verified before implementation at `DAMYRA_Backup_20261202_01`; it does not contain these later edits. The project directory contains the original pre-change snapshot only. No commit was created.

## Stabilization and responsive completion (2026-12-03)

A new pre-edit snapshot was created at `C:\Users\USER\OneDrive\Desktop\DAMYRA_Stabilization_Backup_20261203_01`. Before editing, it contained 21,082 files / 230,279,187 bytes; SHA-256 checks for `package.json`, `src/App.tsx`, `src/context/ThemeContext.tsx`, `src/pages/Home.tsx`, and `.env` matched the project. The copy was not restored over the active project.

Files changed in this stabilization phase:

- `index.html` — set the initial color scheme before paint, migrate legacy theme keys, persist `system` as the default, and resolve system preference.
- `src/context/ThemeContext.tsx` — persist default system mode, safely read/write the shared theme key, and synchronize the system preference.
- `src/index.css` — convert existing Windows-1252 bytes to UTF-8 after Vite failed to decode the stylesheet; CSS text was retained.
- `src/App.tsx` — mount the shared five-tab mobile navigation across app routes.
- `src/components/layout/MobileBottomNav.tsx` — retain five tabs and More destinations/theme menu; clean up destinations.
- `src/components/layout/MobileBottomNav.css` — make each mobile tab 20% wide with minimum 54px height.
- `src/pages/Home.tsx` — use the existing DAMYRA Nigeria hero image; remove duplicate mobile navigation and unused empty suggestion/activity scaffolding.
- `src/pages/HomeDashboard.css` — display the hero image and overlay; make the Home-owned desktop shell avoid duplicate public sidebar/footer.
- `src/services/authService.ts` — expose the repository's existing reset-password operation to the reset form.
- `src/services/professionalServices.ts` — replace implicit `any` API responses with typed envelopes and preserve endpoint paths/payloads and 404 behavior.
- `src/pages/SettingsLocation.tsx` — save the state/LGA preference locally without changing the auth profile API contract.
- `src/utils/savedLocation.ts` — new guarded local location preference helper.
- `RECOVERY_NOTE_frontend-theme-home.md` — append this phase record.

Checks after the final source changes:

- `npm.cmd run typecheck` — passed (exit 0).
- `npm.cmd run build` — passed (exit 0; 2,137 modules transformed).
- `npm.cmd run lint` — 0 errors, 1,010 warnings; exits 1 because the project script sets `--max-warnings 0`. The remaining warnings are in the existing broad codebase; no lint rules were disabled.
- Development server — started at `http://127.0.0.1:5173/`; root returned HTTP 200 with the DAMYRA title and theme pre-paint script. Server was stopped after the check.
- No test/spec files or test script were found.
- Visual browser checks could not run: the CUA browser runtime exited during startup with a Windows sandbox helper error. All requested screen/viewport/theme combinations and rendered contrast/focus checks remain to be visually verified. Build success is not treated as visual verification.

No commit, push, or deployment was made.

Final follow-up: the authenticated Home shell also hides the inherited dashboard sidebar/top bar so it does not duplicate the Home navigation. Home's fixed message badge, mock guest avatar and hard-coded profile percentage were removed. The latest `npm.cmd run build` completed successfully. Targeted ESLint over changed TypeScript files reports 0 errors and 29 warnings (unused lazy imports in `App.tsx` plus the existing Fast Refresh export warning in `ThemeContext.tsx`); the repository-wide lint result remains 0 errors / 1,010 warnings.
