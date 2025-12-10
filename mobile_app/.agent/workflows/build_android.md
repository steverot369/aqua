---
description: Build the AquaSmart Android APK
---

# Build Android APK

Follow these steps to generate a release APK for your Android device.

1.  **Open Terminal**
    Ensure you are in the root directory: `aqua/mobile_app`

2.  **Clean Project** (Optional but recommended)
    ```bash
    flutter clean
    flutter pub get
    ```

3.  **Build APK**
    Run the build command:
    ```bash
    flutter build apk --release
    ```
    *This may take a few minutes.*

4.  **Locate APK**
    Once finished, your file will be at:
    `build/app/outputs/flutter-apk/app-release.apk`

5.  **Install**
    Transfer this file to your phone or use `adb install` if connected.
