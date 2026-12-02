# Android release preparation

## Current state

The platform already has a Progressive Web App (PWA) foundation:

- `manifest.webmanifest` defines the app name, project-relative start URL, standalone display mode, and 192px/512px icons.
- `sw.js` caches the local app shell for offline access where the app's data is available locally.
- `assets/js/features/pwa-install.js` exposes the browser's native install prompt through the platform header when the browser supports it.

This is an installable web app. It is **not yet an APK/AAB**, and this project does not claim that a store submission has been completed.

## Install directly on Android

1. Open the published platform URL in Chrome on Android.
2. When the **تثبيت التطبيق** action appears in the header, tap it and confirm the browser's prompt.
3. If the action does not appear, open Chrome's menu and check for **Install app** or **Add to Home screen**.

The browser only exposes its install prompt when its own installation requirements are satisfied.

## Preparing an Uptodown package

Uptodown accepts Android packages, but its publication criteria say that low-quality WebView apps that simply display an existing website may be rejected. Package the PWA as a Trusted Web Activity (TWA) rather than submitting a bare URL or an unmodified WebView wrapper.

The Android TWA packaging flow (for example, with PWABuilder/Bubblewrap) requires:

1. A published HTTPS PWA with a valid manifest.
2. A final Android package ID and signing certificate.
3. The generated Digital Asset Links file, deployed at the **origin root**:
   `https://1ahmednyx-spec.github.io/.well-known/assetlinks.json`
4. The final signed Android package, verified on a real Android device.
5. Store materials: a square app icon (at least 256px recommended by Uptodown), screenshots, description, author, version, and changelog.

### Hosting requirement to resolve

The current GitHub Pages URL is a **project site** under `/ahmed-study-app/`. A TWA's Digital Asset Links file must be reachable from the origin's `/.well-known/assetlinks.json` path, not from the app's project subfolder.

The repository currently does not provide that origin-root path. Before building the final TWA package, use a domain/root host you control that can serve both the platform and `/.well-known/assetlinks.json`, or configure an equivalent root-level hosting location. Do not upload a placeholder asset-links file: it must contain the real package ID and SHA-256 fingerprint for the package's signing certificate.

**Never commit a signing keystore, signing password, API key, or other private credential to this repository.**

## Official references

- [PWABuilder Android packaging guide](https://github.com/pwa-builder/PWABuilder/blob/main/docs/builder/other-android.md)
- [Uptodown publication criteria](https://support.uptodown.com/hc/en-us/articles/360052792972-Uptodown-s-app-publication-criteria)
- [How to publish an app on Uptodown](https://support.uptodown.com/hc/en-us/articles/360053260491-How-to-publish-an-app-on-Uptodown)
