#!/bin/bash
# Setup script for GigCredit development environment

echo "🚀 GigCredit Development Setup"
echo "==============================="

# Check prerequisites
echo "Checking prerequisites..."

# Check Flutter
if ! command -v flutter &> /dev/null; then
    echo "❌ Flutter not found. Install from https://flutter.dev"
    exit 1
fi
echo "✅ Flutter $(flutter --version | head -n 1)"

# Check Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js not found. Install from https://nodejs.org"
    exit 1
fi
echo "✅ Node.js $(node --version)"

# Check Python
if ! command -v python3 &> /dev/null; then
    echo "❌ Python 3 not found. Install from https://python.org"
    exit 1
fi
echo "✅ Python $(python3 --version)"

echo ""
echo "Setup Flutter app..."
cd flutter_app
flutter pub get
cd ..
echo "✅ Flutter dependencies installed"

echo ""
echo "Setup Backend..."
cd backend
npm install
cd ..
echo "✅ Backend dependencies installed"

echo ""
echo "Setup ML environment..."
cd ml
if command -v conda &> /dev/null; then
    conda env create -f environment.yml
    echo "✅ Conda environment created (gigcredit)"
else
    pip3 install -r requirements.txt
    echo "✅ Python packages installed"
fi
cd ..

echo ""
echo "✨ Setup complete!"
echo ""
echo "Next steps:"
echo "1. Configure Firebase (see docs/development/setup-guide.md)"
echo "2. Copy .env.example to .env in backend/"
echo "3. Run 'flutter run' to start the app"
echo "4. Run 'npm run dev' in backend/ to start API"
