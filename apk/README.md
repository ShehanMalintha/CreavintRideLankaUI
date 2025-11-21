# RideLanka - Vehicle Rental App

A React Native mobile application for vehicle rentals in Sri Lanka.

## Features

- Splash Screen with app branding
- Home screen with vehicle listings
- Search functionality with filters
- Vehicle details view
- Contact details screen
- Post vehicle listing form
- Navigation between all screens

## Quick Start Guide for Beginners

### Prerequisites

Before starting, install:

1. Node.js (Download from https://nodejs.org/) - Choose LTS version
2. Git (Download from https://git-scm.com/)
3. Android Studio (Download from https://developer.android.com/studio)

### Step 1: Install React Native CLI

Open Command Prompt (Windows) or Terminal (Mac/Linux) and run:
```bash
npm install -g react-native-cli
```

### Step 2: Create New Project
```bash
npx react-native@latest init RideLanka
cd RideLanka
```

### Step 3: Replace App.js

1. Navigate to your project folder
2. Open the App.js file
3. Delete all existing code
4. Copy and paste the entire code from the App.js file provided
5. Save the file

### Step 4: Setup Android Studio

1. Open Android Studio
2. Go to: Tools → SDK Manager
3. Install:
   - Android SDK Platform 34
   - Android SDK Build-Tools
   - Android Emulator

4. Create Virtual Device:
   - Tools → Device Manager
   - Click "Create Device"
   - Select "Pixel 5"
   - Download and select Android 13 (API 33)
   - Click "Finish"

### Step 5: Run the App

Option A: Run on Emulator

1. Start Android Emulator from Android Studio
2. In project folder, open terminal and run:
```bash
npm start
```

3. Open a new terminal in the same folder and run:
```bash
npm run android
```

Option B: Run on Physical Device

1. Enable Developer Options on your phone:
   - Go to Settings → About Phone
   - Tap "Build Number" 7 times
   
2. Enable USB Debugging:
   - Settings → Developer Options → USB Debugging

3. Connect phone via USB
4. Run:
```bash
npm start
npm run android
```

## Building APK

To generate an APK file:

### Step 1: Generate Signing Key
```bash
cd android/app
keytool -genkeypair -v -storetype PKCS12 -keystore ridelanka.keystore -alias ridelanka -keyalg RSA -keysize 2048 -validity 10000
```

Enter a password when prompted (remember this!)

### Step 2: Configure Gradle

1. Create file: android/gradle.properties
2. Add these lines:
```properties
MYAPP_UPLOAD_STORE_FILE=ridelanka.keystore
MYAPP_UPLOAD_KEY_ALIAS=ridelanka
MYAPP_UPLOAD_STORE_PASSWORD=your_password_here
MYAPP_UPLOAD_KEY_PASSWORD=your_password_here
```

3. Edit android/app/build.gradle and find the signingConfigs section and add:
```gradle
signingConfigs {
    release {
        if (project.hasProperty('MYAPP_UPLOAD_STORE_FILE')) {
            storeFile file(MYAPP_UPLOAD_STORE_FILE)
            storePassword MYAPP_UPLOAD_STORE_PASSWORD
            keyAlias MYAPP_UPLOAD_KEY_ALIAS
            keyPassword MYAPP_UPLOAD_KEY_PASSWORD
        }
    }
}
```

### Step 3: Build APK
```bash
cd android
./gradlew assembleRelease
```

For Windows:
```bash
cd android
gradlew assembleRelease
```

Your APK will be at: android/app/build/outputs/apk/release/app-release.apk

## Project Structure
```
RideLanka/
├── App.js              # Main application file with all screens
├── android/            # Android specific files
├── ios/                # iOS specific files (optional)
├── node_modules/       # Dependencies
├── package.json        # Project configuration
└── README.md          # This file
```

## Screens Included

1. Splash Screen - App loading screen
2. Home Screen - Vehicle listings with search
3. Search Screen - Advanced filters
4. Details Screen - Vehicle information
5. Contact Screen - Owner contact details
6. Post Screen - List new vehicle

## Troubleshooting

### Common Issues:

1. "Command not found: npm"
   Solution: Install Node.js from nodejs.org

2. "SDK location not found"
   Solution: Create android/local.properties and add:
```
   sdk.dir = C:\\Users\\YourUsername\\AppData\\Local\\Android\\Sdk
```
   (Replace with your actual Android SDK path)

3. "Unable to load script"
   Solution: Run npm start -- --reset-cache

4. Build fails
   Solution: 
```bash
   cd android
   ./gradlew clean
   cd ..
   npm run android
```

5. Metro bundler issues
   Solution:
```bash
   npm start -- --reset-cache
```

## Testing the App

After running the app, you can:
- Tap anywhere on splash screen to continue
- Browse vehicle listings
- Click on vehicles to see details
- Use the + button to post vehicles
- Navigate using back buttons
- Test search functionality

## Navigation Flow
```
Splash Screen
    ↓
Home Screen ←→ Search Screen
    ↓              
Details Screen
    ↓
Contact Screen

Home Screen → Post Vehicle Screen
```

## Important Notes

- No Backend: This is a UI-only app. No data is saved.
- No API: All data is hardcoded for demonstration.
- Navigation: Uses simple state management, not React Navigation.
- Styling: All styles are inline using StyleSheet.

## Screenshots

The app includes 6 screens matching the provided designs:
1. Blue splash screen with RideLanka logo
2. Vehicle listing home screen
3. Search screen with filters
4. Vehicle details with features
5. Contact details with map placeholder
6. Post vehicle form

## Need Help?

If you encounter issues:

1. Make sure Node.js is installed: node --version
2. Make sure npm is working: npm --version
3. Check Android SDK is installed in Android Studio
4. Try cleaning the project: cd android && ./gradlew clean
5. Reset Metro bundler: npm start -- --reset-cache

## License

This is a demo project for educational purposes.

## Development

Built with:
- React Native 0.73+
- JavaScript (ES6+)
- React Hooks (useState)
- No external dependencies

## Command Reference
```bash
# Create new project
npx react-native@latest init RideLanka

# Navigate to project
cd RideLanka

# Start Metro bundler
npm start

# Run on Android
npm run android

# Run on iOS (Mac only)
npm run ios

# Clean cache
npm start -- --reset-cache

# Clean Android build
cd android && ./gradlew clean

# Build release APK
cd android && gradlew assembleRelease

# Check connected devices
adb devices
```

## Success Checklist

Before running, make sure:
- Node.js is installed (v18 or higher)
- Android Studio is installed
- Android SDK is downloaded
- Emulator is created OR phone is connected
- App.js has been replaced with provided code

## Quick Tips

1. First build takes 2-3 minutes - be patient!
2. Keep Metro bundler running in one terminal
3. Use another terminal for android commands
4. If stuck, try: npm start -- --reset-cache
5. Close and restart emulator if app crashes

