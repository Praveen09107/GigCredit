#!/bin/bash
# Build script for all components

echo "Building GigCredit..."

# Build Flutter App
echo "Building Flutter app..."
cd flutter_app
flutter build apk --release
flutter build appbundle --release
cd ..
echo "✅ Flutter app built"

# Build Backend
echo "Building Backend..."
cd backend
npm run build
cd ..
echo "✅ Backend built"

echo "✨ Build complete!"
echo ""
echo "Artifacts:"
echo "- Flutter APK: flutter_app/build/app/outputs/flutter-apk/app-release.apk"
echo "- Flutter AAB: flutter_app/build/app/outputs/bundle/release/app-release.aab"
echo "- Backend: backend/dist/"
