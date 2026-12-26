# NTUBE (Android)

Native Kotlin + Jetpack Compose + Material 3 Android companion application for **NTUBE (YouMod v2.0)** by **NOMAN OFFICIAL 01**.

> **Note:** The existing Vite + React Web Studio at the repository root remains intact. This Android Studio project lives independently inside `android/`.

## Implemented Features

- **Native Kotlin / Jetpack Compose / Material 3 UI** with pure AMOLED (`#000000`) and standard dark (`#0F0F0F`) themes.
- **Persistent Settings via Jetpack DataStore Preferences** — all toggles, pickers, sliders, SponsorBlock category rules/colors, recent video IDs, Tab Bar order, and Overlay Button order persist across app restarts.
- **Real SponsorBlock API Client** (`https://sponsor.ajay.app/api/skipSegments`) built with OkHttp + kotlinx.serialization, including offline detection, HTTP 404/429 handling, colored timeline visualization, net-duration calculation, and tap-to-open at exact timestamp.
- **Android Integration**:
  - Receives YouTube links via Android Share Sheet (`ACTION_SEND`) and deep links (`ACTION_VIEW` for `youtube.com`, `www.youtube.com`, `m.youtube.com`, `youtu.be`).
  - Opens videos/timestamps and search queries via official YouTube app intents with browser fallback.
  - Shares video/timestamp links and `.plist` XML via Android Share Sheet.
- **Full YouMod Configuration Editors**:
  - All 10 SponsorBlock categories with per-category actions (`Disable`, `Auto-skip`, `Ask before skipping`, `Show on seek bar only` / `Skip to segment`) and hex color picker.
  - All 22 Tabs with original migrated icons (`drawable-xxhdpi/ic_tab_*.png`), up/down reordering, live preview, and enforced 1–6 active tab limit.
  - All 8 Player Overlay Buttons with reordering, toggles, and preview strip.
  - Settings hub with live global search and conditional visibility rules across Appearance, Navigation Bar, Feed, Player, Shorts, and Miscellaneous sections.
- **9 Migrated Language Packs** (`en`, `fr`, `it`, `ko`, `ru`, `th`, `tr`, `vi`, `zh-CN`) backed by Android `res/values*/strings.xml`, `locales_config.xml`, and `AppCompatDelegate.setApplicationLocales`.
- **Storage Access Framework `.plist` Import/Export** — real Apple XML Property List export (`CreateDocument`) and validated import (`OpenDocument`) compatible with iOS YouMod and the Web Studio.

## Platform & Policy Limitations

Standard non-root Android apps cannot inject hooks into the official YouTube app binary. The following are intentionally **not** implemented:
- Patching the official YouTube Android app
- Ad blocking or DRM bypass
- Unauthorized video/audio downloading or muxing
- Unofficial background playback of YouTube streams

## Building APKs

### Option 1: GitHub Actions (Automatic)

Push this repository to GitHub and open **Actions → Build NTUBE Android APKs** (triggers automatically on changes under `android/` or manually via **Run workflow**).

Artifacts uploaded:
- `ntube-debug-apk` (`app-debug.apk`)
- `ntube-release-apk` (`app-release-unsigned.apk`, or signed `app-release.apk` if signing secrets are configured)

To produce a **signed** Release APK in GitHub Actions, add these repository secrets:
- `KEYSTORE_BASE64` — base64-encoded `.jks`/`.keystore` file
- `KEYSTORE_PASSWORD`
- `KEY_ALIAS`
- `KEY_PASSWORD`

### Option 2: Android Studio (Local)

1. Open the `android/` directory in **Android Studio Ladybug (2024.2+)** or newer.
2. Ensure **JDK 17** and **Android SDK Platform 35** are installed.
3. Wait for Gradle Sync (uses Gradle `8.11.1`, AGP `8.7.3`, Kotlin `2.0.21`).
4. Select **Build → Build Bundle(s) / APK(s) → Build APK(s)**.

### Option 3: Command Line

With JDK 17, Android SDK 35, and Gradle `8.11.1` installed:

```bash
cd android
gradle assembleDebug
gradle assembleRelease
```

## Toolchain Versions

- **JDK:** 17 (Temurin)
- **Gradle:** 8.11.1
- **Android Gradle Plugin:** 8.7.3
- **Kotlin:** 2.0.21
- **compileSdk / targetSdk / minSdk:** 35 / 35 / 24
- **Compose BOM:** 2024.12.01
