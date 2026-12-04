# MIP Staff Desk — Technical Blueprint v1.0

Status: Approved by project owner on 2026-12-04  
Strategy: Free-first; no paid Render/Railway services and no payment-card requirement.

## Target architecture

- GitHub repository: source of truth and version control.
- Netlify Free: host the Vite frontend and Netlify Functions over HTTPS.
- Firebase Authentication: staff sign-in; preserve the existing auth model until verified.
- Firebase Firestore: preserve existing data access; audit rules and usage before release.
- Gemini API: server-side AI features, configured through the Netlify environment variable `GEMINI_API_KEY`.
- GitHub Actions: build and verify the frontend; later build Android package artifacts.
- Bubblewrap / Trusted Web Activity (TWA): preferred Android packaging route only after a production HTTPS URL and valid PWA manifest are confirmed.

## Verified repository facts

- The application source is stored in `mip-staff-desk-verified.zip`.
- `netlify.toml` extracts the ZIP into `app/`, copies `app/firebase-applet-config.json`, installs dependencies with Node 22.16.0, and runs `npm run build`.
- Netlify publishes `app/dist` and routes `/api/*` to `netlify/functions/api.mjs`.
- The Netlify API imports the existing server-side Firebase authentication middleware.
- The API handler authenticates requests before serving even `GET /api/ai/status`; Firebase Auth must therefore be working for protected API checks.
- AI endpoints use `GEMINI_API_KEY` through the server-side configured API key helper.
- The deployment guide identifies `ALLOWED_STAFF_EMAILS` as optional.

## Security and cost rules

- Never commit Gemini API keys, service-account private keys, Android keystores, or keystore passwords.
- Store secrets in Netlify environment variables or GitHub Actions encrypted secrets only.
- Keep Firebase client configuration in the client as designed; it is not a substitute for Firebase Security Rules.
- Do not enable Netlify auto-recharge or upgrade from Free.
- Do not create paid Render, Railway, database, or hosting resources.
- Test Firebase Authentication, Firestore access rules, and every AI endpoint before production release.

## Delivery phases

1. Source audit and repeatable frontend build.
2. Deploy the site on Netlify Free and record the production HTTPS URL.
3. Configure Firebase Authorized Domains and validate sign-in, Firestore, and API routes.
4. Confirm PWA manifest, icons, service worker, and stable app identity.
5. Configure TWA package identity and Digital Asset Links; generate and protect the Android signing key.
6. Build a signed APK with GitHub Actions, install it on Android, and test all critical workflows.

## Current blockers before APK generation

- A production Netlify URL has not yet been provided/confirmed.
- The contents of the source archive still need a successful CI build audit.
- PWA manifest/service-worker readiness and Android package identity are not yet verified.
- Firebase sign-in and Firestore access have not yet been verified on the deployed hostname.
- Digital Asset Links and Android signing credentials have not yet been configured.

## Current CI scope

The initial GitHub Actions workflow only verifies that the archived app installs and produces `app/dist`. It does not claim to produce an APK. Android packaging is a later phase after the production URL and PWA/TWA requirements are confirmed.
