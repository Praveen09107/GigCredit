#!/bin/bash
# Deploy script for production

echo "Deploying GigCredit to production..."

# Check if on main branch
BRANCH=$(git rev-parse --abbrev-ref HEAD)
if [ "$BRANCH" != "main" ]; then
    echo "❌ Must be on main branch to deploy"
    exit 1
fi

# Check for uncommitted changes
if [ -n "$(git status --porcelain)" ]; then
    echo "❌ Uncommitted changes detected. Commit first."
    exit 1
fi

echo "Running tests..."
./scripts/test.sh
if [ $? -ne 0 ]; then
    echo "❌ Tests failed. Fix before deploying."
    exit 1
fi

# Deploy Backend
echo "Deploying Backend to Cloud Run..."
cd backend
gcloud run deploy gigcredit-backend \
  --source . \
  --platform managed \
  --region asia-south1 \
  --allow-unauthenticated

if [ $? -ne 0 ]; then
    echo "❌ Backend deployment failed"
    exit 1
fi
echo "✅ Backend deployed"
cd ..

# Build Flutter App
echo "Building Flutter app for release..."
cd flutter_app
flutter build appbundle --release

echo "✅ App bundle built: build/app/outputs/bundle/release/app-release.aab"
echo ""
echo "Manual steps:"
echo "1. Upload AAB to Google Play Console"
echo "2. Submit for review"
echo "3. Monitor rollout"
cd ..

echo "✨ Deployment complete!"
