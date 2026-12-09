# Android application (Java)

This Android Studio project is a native Java WebView shell for the NQOBILE LUSITO SERVICES responsive website.

## Configure before build
Edit `app/src/main/java/za/co/nqobilelusito/MainActivity.java` and replace `https://YOUR-WEBSITE-DOMAIN.example/` with the final HTTPS website URL.

## Build
Open the `android` folder in Android Studio and let Gradle sync. Build the debug APK using **Build > Build Bundle(s) / APK(s) > Build APK(s)**.

The project requires network access to load the hosted website. Offline website content is managed by the PWA service worker when supported by the WebView/browser environment. Test on physical Android devices before release. A signed release APK and Play Store publication are not included in this source commit.
