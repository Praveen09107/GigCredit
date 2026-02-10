# GigCredit Deployment Guide

## Overview

GigCredit deployment consists of three main components:
1. Flutter Mobile App (Android/iOS)
2. Backend API (Google Cloud Run)
3. ML Model (bundled in app)

---

## Flutter App Deployment

### Android Deployment

#### 1. Build APK (for testing)
```bash
cd flutter_app

# Debug APK
flutter build apk --debug

# Release APK
flutter build apk --release

# Output: build/app/outputs/flutter-apk/app-release.apk
```

#### 2. Build App Bundle (for Play Store)
```bash
# Generate signing key (first time only)
keytool -genkey -v -keystore ~/gigcredit-release-key.jks \
  -keyalg RSA -keysize 2048 -validity 10000 \
  -alias gigcredit

# Configure in android/key.properties
storePassword=<password>
keyPassword=<password>
keyAlias=gigcredit
storeFile=~/gigcredit-release-key.jks

# Build AAB
flutter build appbundle --release

# Output: build/app/outputs/bundle/release/app-release.aab
```

#### 3. Upload to Google Play Console
1. Go to https://play.google.com/console
2. Create app "GigCredit"
3. Upload AAB file
4. Fill app details, screenshots
5. Submit for review

**Play Store Requirements**:
- Min SDK: 21 (Android 5.0)
- Target SDK: 34 (Android 14)
- Privacy Policy URL
- App icon (512x512)
- Screenshots (phone, tablet)

---

### iOS Deployment

#### 1. Configure Xcode
```bash
cd flutter_app

# Open iOS project
open ios/Runner.xcworkspace
```

In Xcode:
1. Select Runner target
2. Set Team and Bundle ID
3. Configure signing certificates
4. Set deployment target: iOS 12.0+

#### 2. Build IPA
```bash
# Build iOS release
flutter build ios --release

# Archive in Xcode
# Product → Archive
# Distribute App → App Store Connect
```

#### 3. Upload to App Store Connect
1. Go to https://appstoreconnect.apple.com
2. Create app "GigCredit"
3. Upload IPA via Xcode
4. Fill app metadata
5. Submit for review

**App Store Requirements**:
- Min iOS: 12.0
- App icon (1024x1024)
- Screenshots (iPhone, iPad)
- Privacy Policy
- App Store description

---

## Backend Deployment

### Google Cloud Run

#### 1. Setup Google Cloud
```bash
# Install gcloud CLI
# https://cloud.google.com/sdk/docs/install

# Login
gcloud auth login

# Set project
gcloud config set project gigcredit-prod

# Enable APIs
gcloud services enable run.googleapis.com
gcloud services enable cloudbuild.googleapis.com
```

#### 2. Configure Environment
Create `backend/.env.production`:
```bash
NODE_ENV=production
PORT=8080

FIREBASE_PROJECT_ID=gigcredit-prod
FIREBASE_PRIVATE_KEY=...
FIREBASE_CLIENT_EMAIL=...

BAJAJ_API_KEY=...
BAJAJ_API_SECRET=...
BAJAJ_BASE_URL=https://api.bajajfinserv.in/v1

INDIFI_API_KEY=...
INDIFI_API_SECRET=...
INDIFI_BASE_URL=https://api.indifi.com/v1
```

#### 3. Deploy to Cloud Run
```bash
cd backend

# Build and deploy
gcloud run deploy gigcredit-backend \
  --source . \
  --platform managed \
  --region asia-south1 \
  --allow-unauthenticated \
  --set-env-vars NODE_ENV=production \
  --set-secrets FIREBASE_PRIVATE_KEY=firebase-key:latest \
  --memory 512Mi \
  --cpu 1 \
  --min-instances 0 \
  --max-instances 100

# Get URL
gcloud run services describe gigcredit-backend \
  --region asia-south1 \
  --format 'value(status.url)'
```

**Output**: `https://gigcredit-backend-xxxxx-as.a.run.app`

#### 4. Configure Custom Domain
```bash
# Map domain
gcloud run domain-mappings create \
  --service gigcredit-backend \
  --domain api.gigcredit.com \
  --region asia-south1

# Add DNS records (provided by gcloud)
```

#### 5. Setup Secrets
```bash
# Create secrets
echo -n "your-firebase-key" | \
  gcloud secrets create firebase-key --data-file=-

echo -n "your-bajaj-key" | \
  gcloud secrets create bajaj-key --data-file=-

# Grant access to Cloud Run
gcloud secrets add-iam-policy-binding firebase-key \
  --member='serviceAccount:...' \
  --role='roles/secretmanager.secretAccessor'
```

---

### Alternative: Docker Deployment

#### 1. Build Docker Image
```bash
cd backend

# Build
docker build -t gigcredit-backend:1.0.0 .

# Run locally
docker run -p 3000:3000 \
  --env-file .env \
  gigcredit-backend:1.0.0
```

#### 2. Push to Container Registry
```bash
# Tag for GCR
docker tag gigcredit-backend:1.0.0 \
  gcr.io/gigcredit-prod/backend:1.0.0

# Push
docker push gcr.io/gigcredit-prod/backend:1.0.0
```

#### 3. Deploy from Registry
```bash
gcloud run deploy gigcredit-backend \
  --image gcr.io/gigcredit-prod/backend:1.0.0 \
  --platform managed \
  --region asia-south1
```

---

## ML Model Deployment

### Model Update Process

#### 1. Train & Convert Model
```bash
cd ml

# Train
./scripts/train_model.sh

# Evaluate
./scripts/evaluate_model.sh

# Convert to TFLite
./scripts/convert_to_tflite.sh
```

#### 2. Copy to Flutter App
```bash
# Copy model
cp models/production/gigcredit_v1.0.0.tflite \
   ../flutter_app/assets/ml_models/

# Copy metadata
cp models/metadata/model_metadata.json \
   ../flutter_app/assets/ml_models/
```

#### 3. Update App Version
Edit `flutter_app/pubspec.yaml`:
```yaml
version: 1.1.0+2  # Increment version
```

#### 4. Rebuild & Redeploy App
```bash
cd flutter_app
flutter build appbundle --release
# Upload new version to Play Store
```

**Note**: ML model updates require app update. No hot-reload possible.

---

## CI/CD Pipeline

### GitHub Actions

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy-backend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup gcloud
        uses: google-github-actions/setup-gcloud@v1
        with:
          service_account_key: ${{ secrets.GCP_SA_KEY }}
      
      - name: Deploy to Cloud Run
        run: |
          cd backend
          gcloud run deploy gigcredit-backend \
            --source . \
            --region asia-south1

  build-flutter:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Flutter
        uses: subosito/flutter-action@v2
        with:
          flutter-version: '3.10.0'
      
      - name: Build APK
        run: |
          cd flutter_app
          flutter pub get
          flutter build apk --release
      
      - name: Upload APK
        uses: actions/upload-artifact@v3
        with:
          name: app-release.apk
          path: flutter_app/build/app/outputs/flutter-apk/app-release.apk
```

---

## Monitoring

### Cloud Logging
```bash
# View logs
gcloud logging read "resource.type=cloud_run_revision" \
  --limit 50 \
  --format json

# Stream logs
gcloud logging tail "resource.type=cloud_run_revision"
```

### Cloud Monitoring
1. Go to https://console.cloud.google.com/monitoring
2. Create dashboard
3. Add metrics:
   - Request count
   - Latency
   - Error rate
   - CPU/Memory usage

### Firebase Analytics
- Install Firebase Analytics in Flutter app
- View metrics in Firebase Console
- Track custom events (score_generated, lender_shared)

---

## Rollback

### Backend Rollback
```bash
# List revisions
gcloud run revisions list \
  --service gigcredit-backend \
  --region asia-south1

# Rollback to previous
gcloud run services update-traffic gigcredit-backend \
  --to-revisions <previous-revision>=100 \
  --region asia-south1
```

### App Rollback
- In Play Console, promote previous version
- Users will auto-update

---

## Security Checklist

- [ ] Enable HTTPS only
- [ ] Configure CORS properly
- [ ] Set rate limiting
- [ ] Enable Cloud Armor (DDoS protection)
- [ ] Rotate API keys regularly
- [ ] Enable Firebase App Check
- [ ] Configure security headers
- [ ] Enable audit logging
- [ ] Set up alerts for API errors
- [ ] Review IAM permissions

---

## Cost Estimation

### Google Cloud Run
- Requests: 1M/month → $0.40
- Memory: 512Mi → $4.00
- CPU: 1 vCPU → $2.00
- **Total**: ~$6.50/month

### Firebase
- Authentication: 10K users → Free
- Firestore: 50K reads/day → $1.50
- **Total**: ~$1.50/month

### Google Play / App Store
- Google Play: $25 one-time
- App Store: $99/year

**Total Monthly Cost**: ~$10/month (for 10K users)
