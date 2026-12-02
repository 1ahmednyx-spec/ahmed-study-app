# Android release preparation

## Free hosting target

Use the existing Cloudflare Worker hostname as the Android app's web origin:

`https://sparkling-disk-d582ahmed-study-ai.1ahmednyx.workers.dev/`

The repository's `cloudflare/wrangler.toml` already declares the repository root as the Worker static-asset directory:

- `[assets]`
- `directory = "../"`
- `binding = "ASSETS"`
- `run_worker_first = ["/api/*"]`

This lets the Worker serve the web app at the hostname root and route API calls through the Worker. The GitHub Pages URL remains available as the current public web address. No separately purchased domain is required for this hosting approach.

The Worker now allows both the original GitHub Pages origin and its own `workers.dev` origin for the educational-content APIs. The browser tests verify that both trusted origins work and unrelated origins remain blocked.

## Current PWA foundation

- `manifest.webmanifest` defines the app name, relative start URL, standalone display mode, and 192px/512px icons.
- `sw.js` caches the local app shell for offline access where the app's data is available locally.
- `assets/js/features/pwa-install.js` exposes the browser's native install prompt through the platform header when the browser supports it.

This is an installable web app. It is **not yet an APK/AAB**, and no app-store submission has been made.

## Android browser installation

1. Open the Worker hostname above in Chrome on Android.
2. Enter the platform. When the **تثبيت التطبيق** action appears in the header, tap it and accept the browser prompt.
3. If the action does not appear, open Chrome's menu and check for **Install app** or **Add to Home screen**.

The browser decides when its installation prompt is available.

## Packaging a Trusted Web Activity (TWA)

Uptodown accepts Android application packages, but its current publication criteria reject low-quality WebView apps that only display an existing website. A TWA is the preferred packaging path for this PWA, with real platform features such as offline assets and install integration.

Use the Worker root URL above as the PWA origin in PWABuilder/Bubblewrap. The Android package still needs:

1. A valid, publicly reachable HTTPS manifest and service worker on the Worker hostname.
2. A stable Android application ID (proposed: `com.ahmedstudy.platform`).
3. A signing certificate created by the Android package-generation process.
4. The generated Digital Asset Links file at the exact origin-root path:
   `https://sparkling-disk-d582ahmed-study-ai.1ahmednyx.workers.dev/.well-known/assetlinks.json`
5. A signed APK tested on a real Android device.
6. Store information: icon, screenshots, description, author, version, and changelog.

### Asset Links sequence

The Digital Asset Links JSON contains the real Android package ID and SHA-256 fingerprint of the signing certificate. Therefore:

1. Generate the signed Android package first and retain its signing key safely.
2. Copy the exact `assetlinks.json` file generated for that package to the repository root under `.well-known/assetlinks.json`.
3. Deploy the Cloudflare Worker with the repository-root static assets so that the file is served from the Worker hostname root.
4. Verify the URL returns the JSON file (not the app HTML) before testing the TWA.
5. Rebuild/re-sign only with the same retained key for future app updates.

Do not publish a placeholder asset-links file. Do not commit any signing keystore, signing password, API key, or other private credential to this repository.

## Deployment note

The source configuration is present in the repository, but the latest Worker deployment and public root manifest/asset-links paths must be verified in the Cloudflare dashboard before the final store package is submitted. The GitHub Pages deployment does not automatically deploy Worker changes.

## Official references

- [PWABuilder Android packaging guide](https://github.com/pwa-builder/PWABuilder/blob/main/docs/builder/other-android.md)
- [Uptodown publication criteria](https://support.uptodown.com/hc/en-us/articles/360052792972-Uptodown-s-app-publication-criteria)
- [How to publish an app on Uptodown](https://support.uptodown.com/hc/en-us/articles/360053260491-How-to-publish-an-app-on-Uptodown)
