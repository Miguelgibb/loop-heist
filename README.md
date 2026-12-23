# Loop Heist

The phone app version of Loop Heist, for iPhone and Android. The game is one web page, wrapped as a native app with Capacitor. It works offline, shows no ads and collects no data.

## Try it on an Android phone

1. Send `loop-heist-1.2-test.apk` to the phone and open it.
2. Android asks to allow installs from that app (your browser or Files). Allow it, then tap Install.

This is a test build. It can't be uploaded to Google Play. Uninstall it before installing the Play version, because the two are signed differently.

## Set up the project

You need Node 24 or newer.

    npm install
    npm run build

`npm run build` copies the game into both apps. Run it after every change.

## iPhone (needs a Mac)

1. Install Xcode, then run `npm run ios`.
2. In Xcode, select **App**, then **Signing & Capabilities**, and choose your team. A free Apple ID is enough for your own phone.
3. Plug in the iPhone, choose it at the top of the window and press Run.
4. For TestFlight and the App Store you need the Apple Developer Program. Then use **Product > Archive**.

## Android

Install Android Studio, then run `npx cap open android`.

- Test build: `npm run android:test`. The APK lands in `android/app/build/outputs/apk/debug/`.
- Google Play: **Build > Generate Signed App Bundle** in Android Studio. It helps you create an upload key. Back that key up and never share it.

## Before the first store upload

- **App ID.** It is `com.loopheist.game`. It can never change after the first upload, so decide now. It appears in `capacitor.config.json`, `android/app/build.gradle`, the folder of `MainActivity` and the Xcode project.
- **Name.** Check that "Loop Heist" is free in both stores and as a trademark.
- **Privacy.** Both stores want a privacy policy link and a data form. The answer is that no data is collected. Progress stays on the phone, and in the owner's own phone backup if they use one.
- **Screenshots, description and age rating.** Cartoon stealing, no violence, no purchases.

For each later upload, raise `versionCode` and `versionName` in `android/app/build.gradle`, and the build and version numbers in Xcode.

## Where things are

- `src/index.html`: the whole game, the same page as the web version
- `src/native.js`: vibration, sharing, saves and Android's back button
- `src/app.css`: built-in fonts and spacing around the notch
- `build.mjs`: makes `www/` from `src/`
- `assets/`: icon and splash screen artwork

Fonts: Bowlby One and Jost, both under the SIL Open Font License.
