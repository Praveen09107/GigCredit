#!/bin/bash
# Clean script for all build artifacts

echo "Cleaning GigCredit build artifacts..."

# Clean Flutter
echo "Cleaning Flutter..."
cd flutter_app
flutter clean
rm -rf .dart_tool/
rm -rf build/
cd ..
echo "✅ Flutter cleaned"

# Clean Backend
echo "Cleaning Backend..."
cd backend
rm -rf node_modules/
rm -rf dist/
cd ..
echo "✅ Backend cleaned"

# Clean ML
echo "Cleaning ML..."
cd ml
rm -rf __pycache__/
rm -rf .pytest_cache/
rm -rf models/checkpoints/*
cd ..
echo "✅ ML cleaned"

echo "✨ Clean complete!"
