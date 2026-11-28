# PRISM landing page

Responsive React + Vite product site for PRISM. The page is intentionally separate from the Flutter/Android application.

## Run locally

```powershell
cd landing-page
npm install
npm run dev
```

Vite prints the local URL after startup. Create a production build with `npm run build`.

## Configure links

Edit `src/config.js`:

- `apkUrl`: direct APK URL
- `playStoreUrl`: Google Play listing
- `githubUrl`: project repository
- `resumeUrl`: public resume URL used by both resume actions
- `contactUrl`: website or `mailto:` URL

Unset destinations are rendered as disabled controls rather than fake links.

## Product accuracy

The site describes the current app as it exists: Android notification capture, six pilot classification labels, transaction parsing, app-private SQLite storage, and Flutter screens backed by `sqflite` and Riverpod. The agentic question-answering pipeline is clearly marked as planned and not implemented. Screen designs are concepts, not screenshots from an APK.
