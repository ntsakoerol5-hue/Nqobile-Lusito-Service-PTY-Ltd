# Android application (Java)

This Android Studio project is a native Java WebView shell for the NQOBILE LUSITO SERVICES responsive website.

## Website URL

The app is configured to open:

`https://ntsakoerol5-hue.github.io/Nqobile-Lusito-Service-PTY-Ltd/`

If the GitHub Pages project URL changes, update `app/src/main/java/za/co/nqobilelusito/MainActivity.java` and rebuild.

## Build

1. Open the `android` folder in Android Studio.
2. Allow Gradle sync to complete.
3. Connect an Android device or start an emulator.
4. Select **Build > Build Bundle(s) / APK(s) > Build APK(s)** for a debug APK.

The app requires internet access to load the hosted website. The website's PWA service worker manages core offline content in supported browser/WebView environments. Test calls, WhatsApp handoff, navigation, forms and back-button behaviour on physical Android devices.

A signed release APK and Play Store publication are not included or verified by this source update. Create a signed release build in Android Studio before distribution.
