# DAMYRA programme: Web audit

**Audit date:** 2026-11-07. Read-only source review; no application source or configuration changed.

## Architecture

The Web app is a React 19 / TypeScript 6 / Vite 8 SPA using React Router 7 and Tailwind 4. Its package name is oyoconnect. src/App.tsx owns route declarations; shared AuthContext, layout, page and service modules provide the existing feature architecture. Backend requests use fetch-based API services; the configured API origin is a build-time Vite setting. LiveKit Web components and Socket.IO are included.

The Web app is one client of the shared Express API; it does not own identity, wallets or authoritative records. Backend route groups relevant to its current product include auth, businesses, jobs, community, help, marketplace, wallet, services/VTU, notifications, messaging, properties, uploads and admin. Exact availability depends on the corresponding backend route and authorization, not on a frontend screen alone.

## Authentication and OTP

- src/pages/Signup.tsx collects email and phone, stores the challenge ID in UI state, accepts separate six-digit email and SMS codes, and offers resend.
- src/services/auth/backendAuthRepository.ts calls /auth/register, /auth/verify-registration and /auth/resend-registration.
- Login calls /auth/login. Password recovery is the existing /auth/forgot-password and /auth/reset-password token flow, not OTP.
- src/services/authService.ts can select a backend or a local development repository. The repository selection is configuration-dependent; verify the production build cannot use development auth or auth bypass.
- The backend issues no session until both registration channels verify, but the browser token/session storage design and remaining recovery flows require a security review.

The Web client does not call generic OTP send/status/purpose endpoints because none are exposed by the backend. It has no email/phone change OTP flow.

## Branding and compatibility

A source scan found OyoConnect in at least 81 files under src. index.html title and description name OyoConnect and specifically position the service across Oyo State. src/assets contains logo.svg and logo.jpeg; public contains favicon.svg. Existing theme/auth/storage keys and links are compatibility concerns.

Proposed visible edits: wordmark, title, metadata, user-facing copy, email/social sharing content and approved graphics/colors. Preserve real Oyo locations and historical records. Do not rename package identity, URLs, API origins, OAuth/deep-link identifiers or browser storage keys as part of a visual-only change without a migration plan. Review local/dev auth selection and all pages that still use backend-independent/demo repositories before declaring the production brand release complete.

## Dependencies and current checks

The package manifest lists React, React DOM, Router, Vite, TypeScript, Tailwind, Lucide, LiveKit and Socket.IO. No build, typecheck, lint or browser flow was run in this audit; existing stored logs are historical evidence only, not current verification.

## Review focus for the branding stage

1. Consolidate existing green design tokens before introducing DAMYRA values.
2. Review the logo assets visually and confirm ownership/source before replacement.
3. Update Oyo State-only positioning where it incorrectly describes national service coverage, while preserving true location-specific content.
4. Keep auth, service, wallet, messaging and navigation behavior unchanged during the text/asset pass.
5. Test production auth configuration and routes separately from brand review.


