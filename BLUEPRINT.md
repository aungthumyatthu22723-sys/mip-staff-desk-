# MIP Staff Desk — Technical Blueprint v1.0

## Goal
Deliver a working Android APK while keeping recurring infrastructure spend at $0. Do not provision paid services, enter payment details, enable auto-recharge, or store secrets in Git.

## Existing repository facts
- The default branch is `main`.
- The application source is stored in `mip-staff-desk-verified.zip` at the repository root.
- `netlify.toml` extracts that archive into `app/`, installs dependencies, builds the Vite app, publishes `app/dist`, and maps `/api/*` to Netlify Functions.
- `netlify/functions/api.mjs` imports the app's Firebase auth and AI server modules from the extracted `app/` directory.
- The API currently requires Firebase Authentication before serving API routes. Removing Firebase without replacing authentication and data access would change security and application behavior.

## Target architecture
1. **GitHub (public repository):** source of truth and version control.
2. **Netlify Free:** host the HTTPS web app and Netlify Functions. Keep within the Free plan's hard monthly credit limit. Do not upgrade or enable any paid usage.
3. **Firebase Spark (if compatible with current project configuration):** retain the existing Auth/Firestore integration unless audit results show it is broken or unusable. Do not create a billing-linked project or upgrade to Blaze.
4. **Gemini API:** server-side only, supplied through Netlify environment variables. Never commit API keys.
5. **GitHub Actions:** audit, web build, and Android package build on standard Ubuntu runners. The repository is public; use only standard hosted runners, not larger runners.
6. **Bubblewrap / Trusted Web Activity:** package the deployed HTTPS PWA as an Android app after the site, web manifest, icons, and Digital Asset Links are ready.

## Release gates
- **Gate A — Source audit:** inspect ZIP contents, package scripts, runtime, PWA assets, Firebase config placement, and Netlify Function dependencies.
- **Gate B — Web build:** `npm install` and production build must pass on Node 22.16.0.
- **Gate C — Deployment:** Netlify deployment must return a working HTTPS URL. Add that hostname to Firebase Auth authorized domains and the relevant OAuth allowlist.
- **Gate D — PWA/TWA readiness:** valid web manifest and icons; service worker/offline behavior as appropriate; Digital Asset Links file published at `/.well-known/assetlinks.json`.
- **Gate E — Android build:** generate and sign APK in GitHub Actions. Keep signing keys/passwords in GitHub Actions secrets, never in the repository. Preserve the keystore securely because future updates must use the same signing identity.
- **Gate F — Device test:** install the APK and verify sign-in, data access, navigation, AI endpoints, and behavior after a cold start.

## Cost and security guardrails
- Netlify Free has a hard monthly credit limit; do not activate paid plans or automatic top-ups.
- GitHub standard-hosted runner usage in public repositories is free; do not select larger runners.
- Firebase must remain on Spark unless the owner explicitly decides otherwise; never silently upgrade billing.
- Do not commit `.env`, Firebase service-account credentials, Gemini keys, OAuth client secrets, or Android keystores.
- Use least-privilege GitHub Actions permissions and pin third-party actions to reviewed versions/SHAs when finalizing release automation.
- A successful CI build is not proof of working authentication. Test the live deployed service separately.

## Current status
- Blueprint recorded on branch `blueprint/v1-bootstrap`.
- Netlify configuration and Firebase-protected API function are present.
- The uploaded ZIP does not contain `src/data/lawsData.ts`, although both the Laws tab and App import it. A reconstructed, source-linked module now lives at `overrides/src/data/lawsData.ts`; the original ZIP is left unchanged.
- The reconstructed dataset has 19 historical/current reference entries. Repeal claims are tied to cited repeal sections; uncertain current effect is labelled for verification. Some English copies are archival or unofficial translations.
- Vite 8.4.1 required a compatible esbuild 0.27/0.28 peer; the branch build commands align esbuild to `^0.28.2` before install.
- The PWA manifest is already configured in `vite.config.ts` through `vite-plugin-pwa`, with 192px, 512px and maskable icon assets present.
- GitHub Actions source audit passed on 2026-12-04: dependency install, TypeScript `tsc --noEmit`, Vite production build and PWA precache completed successfully. A subsequent security-hardening change is being revalidated separately.
- The PWA build generated a service worker/precache (11 entries, approx. 1.2 MiB) and app icon assets are present.
- The Netlify Functions Firebase Admin handler was corrected for non-Google hosting: it now requires a Firebase service-account JSON secret and the matching project ID. The API also fails closed if `ALLOWED_STAFF_EMAILS` is missing.
- Firestore rules were added at the repository root and changed to fail closed when `appConfig/accessControl` is missing. The client access check follows the same default-deny behavior. These rules still need to be published in the actual Firebase project; committing the file does not deploy it.
- Gemini AI is disabled by default through an explicit `ENABLE_GEMINI_AI=true` opt-in. The app can transmit applicant photos/audio/case descriptions to Gemini; Free-tier content may be used to improve Google's products, so production personal data must not be sent without approved data terms and owner authorization.
- No Netlify site URL, live Firebase sign-in/Firestore test, Android signing key, or APK has been confirmed yet. TWA packaging must wait for a live HTTPS origin and Digital Asset Links.
- Deployment instructions are in `NETLIFY_DEPLOY_MY.md` and `FIREBASE_SETUP_MY.md`.

## Next action
Run the source-audit workflow on this branch. Use its report to determine whether the existing app is already PWA-ready and whether the web build succeeds before adding TWA packaging.
