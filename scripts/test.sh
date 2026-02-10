#!/bin/bash
# Test script for all components

echo "Running GigCredit tests..."

FAILED=0

# Test Flutter
echo "Testing Flutter app..."
cd flutter_app
flutter test
if [ $? -ne 0 ]; then
    echo "❌ Flutter tests failed"
    FAILED=1
else
    echo "✅ Flutter tests passed"
fi
cd ..

# Test Backend
echo "Testing Backend..."
cd backend
npm test
if [ $? -ne 0 ]; then
    echo "❌ Backend tests failed"
    FAILED=1
else
    echo "✅ Backend tests passed"
fi
cd ..

# Test ML
echo "Testing ML..."
cd ml
python -m pytest tests/
if [ $? -ne 0 ]; then
    echo "❌ ML tests failed"
    FAILED=1
else
    echo "✅ ML tests passed"
fi
cd ..

if [ $FAILED -eq 0 ]; then
    echo "✨ All tests passed!"
    exit 0
else
    echo "❌ Some tests failed"
    exit 1
fi
