# Flutter App Integration Guide

## Overview
This guide explains how to integrate with the GigCredit Flutter app.

## Prerequisites
- Flutter 3.10+
- Android Studio / Xcode
- Firebase project configured

## Setup

### 1. Clone Repository
```bash
git clone <repo-url>
cd GigCredit/flutter_app
```

### 2. Install Dependencies
```bash
flutter pub get
```

### 3. Configure Firebase
1. Add `google-services.json` to `android/app/`
2. Add `GoogleService-Info.plist` to `ios/Runner/`

### 4. Environment Variables
Create `.env` file:
```
API_BASE_URL=https://api.gigcredit.com/v1
FIREBASE_PROJECT_ID=your_project_id
```

### 5. Run App
```bash
flutter run
```

## Architecture

The app follows Clean Architecture with 4 layers:

1. **Presentation** (`lib/presentation/`)
   - UI screens and widgets
   - GetX controllers for state management
   - Navigation and bindings

2. **Domain** (`lib/domain/`)
   - Business logic (UseCases)
   - Repository interfaces
   - Pure Dart entities

3. **Data** (`lib/data/`)
   - Repository implementations
   - Data sources (remote API, local Hive DB)
   - Models with JSON serialization

4. **ML** (`lib/ml/`)
   - On-device TFLite inference
   - OCR with PaddleOCR
   - Feature extraction

## Key Features

### OCR & Document Upload
```dart
// Upload bank statement
final file = await FilePicker.platform.pickFiles();
final document = await uploadDocument(file);

// Process with OCR
final transactions = await extractTransactions(document);
```

### Credit Score Generation
```dart
// Calculate features
final features = await calculateFeatures(transactions);

// Generate score (on-device ML)
final score = await generateScore(features);

// Save to backend
await saveScore(score);
```

### Lender Integration
```dart
// Share score with lender
await shareScoreWithLender(
  userId: userId,
  lenderId: 'bajaj',
  scoreData: scoreData,
);

// Get loan offers
final offers = await getLoanOffers(userId);
```

## API Integration

Base URL: `https://api.gigcredit.com/v1`

All requests require Firebase Auth token:
```dart
headers: {
  'Authorization': 'Bearer $token',
  'Content-Type': 'application/json',
}
```

See [API Contracts](../../shared/api-contracts/openapi.yaml) for full spec.

## ML Model

- **TFLite Model**: `assets/ml_models/gigcredit_v1.0.0.tflite`
- **Input**: 30 features (float32)
- **Output**: Credit score (300-900)
- **Inference**: On-device (< 100ms)

## Testing

```bash
# Unit tests
flutter test

# Integration tests
flutter test integration_test/
```

## Deployment

### Android
```bash
flutter build apk --release
flutter build appbundle --release
```

### iOS
```bash
flutter build ios --release
```

## Team Notes

- Use GetX for state management
- Follow feature-first folder structure
- All API calls go through repository pattern
- ML inference is 100% on-device
- Hive for offline data storage
