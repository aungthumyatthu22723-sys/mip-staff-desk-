# MIP Staff Desk — Build Audit

Audit date: 2026-12-04  
Branch: `setup/blueprint-v1`

## Results

- The original Library upload `untitled (2).zip` was inspected, along with the saved `mip-staff-desk-netlify-ready.zip`, `mip-staff-desk-render-ready.zip`, `mip-staff-desk-rechecked.zip`, and `mip-staff-desk-ready-to-push.zip` archives.
- The source archives contain `src/App.tsx` and `src/components/LawsTab.tsx`, but none contains `src/data/lawsData.ts`.
- `src/App.tsx` imports `./data/lawsData.ts`.
- `src/components/LawsTab.tsx` imports the following exports from the missing module: `CITIZENSHIP_GUIDE_AI_NOTE`, `COMPENDIUM_SOURCES`, `LAWS_COMPENDIUM`, `LEGAL_TERMS_GLOSSARY`, and `OFFICIAL_SOURCES`.
- The first CI install also exposed a peer-dependency mismatch: Vite 8 requires an esbuild peer in the `^0.27.0 || ^0.28.0` range, while the archived app requested `^0.25.0`. The build helper now updates the extracted package manifest to `esbuild ^0.28.2` before dependency installation. This removes the install-time conflict, but does not restore the missing legal-data module.
- After dependency installation succeeds, Vite stops on the unresolved `src/data/lawsData.ts` import.

## Required owner input

Please provide either:

1. The missing `src/data/lawsData.ts` file from the original project; or
2. A complete source ZIP that includes `src/data/lawsData.ts` and its intended legal compendium data.

Do not replace the missing module with invented law summaries or empty placeholder exports. The Laws feature depends on those legal records, and silently omitting them would make the app incomplete and potentially misleading.

## Release impact

- Netlify deployment: blocked until the missing module is restored and the production build passes.
- Firebase validation: after a successful deploy, validate sign-in, Firestore access, and protected API endpoints on the Netlify hostname.
- Android APK: blocked until the site builds, deploys to HTTPS, and the PWA/TWA manifest, icons, package identity, Digital Asset Links, and signing setup are verified.
