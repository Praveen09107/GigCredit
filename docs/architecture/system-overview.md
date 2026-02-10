# GigCredit Architecture Documentation

## System Overview

GigCredit is a credit scoring platform for gig workers that uses ML-based analysis of bank statements to generate credit scores and facilitate NBFC loan applications.

## High-Level Architecture

```
┌─────────────┐
│  Flutter    │  ← User Interface (Mobile App)
│   App      │
└──────┬──────┘
       │
       ├─── On-device ML (TFLite)
       │     └─ Credit Score Generation
       │
       ├─── Backend API (Node.js/Express)
       │     ├─ Authentication (Firebase)
       │     ├─ Score Storage (Firestore)
       │     └─ NBFC Integration (Bajaj, Indifi)
       │
       └─── ML Pipeline (Python)
             ├─ Feature Engineering
             ├─ Model Training
             └─ TFLite Conversion
```

## Component Architecture

### Flutter App (Clean Architecture)

```
lib/
├── presentation/     ← UI Layer (GetX controllers)
│   ├── screens/
│   └── widgets/
│
├── domain/          ← Business Logic Layer
│   ├── entities/
│   ├── repositories/  (interfaces)
│   └── usecases/
│
├── data/            ← Data Layer
│   ├── models/
│   ├── datasources/  (remote API, local Hive)
│   └── repositories/  (implementations)
│
└── ml/              ← ML Integration Layer
    ├── ocr/         (PaddleOCR)
    ├── scoring/     (TFLite)
    └── features/
```

### Backend API

```
src/
├── config/          ← Configuration
│   ├── firebase.config.ts
│   └── lender.config.ts
│
├── routes/          ← API Routes
│   ├── auth.routes.ts
│   ├── score.routes.ts
│   └── lender.routes.ts
│
├── controllers/     ← Request Handlers
│   ├── auth.controller.ts
│   ├── score.controller.ts
│   └── lender.controller.ts
│
├── services/        ← Business Logic
│   ├── auth.service.ts
│   ├── score.service.ts
│   └── lender.service.ts
│
├── integrations/    ← NBFC APIs
│   ├── bajaj/
│   └── indifi/
│
└── middleware/      ← Auth, Validation
```

### ML Pipeline

```
ml/
├── notebooks/       ← Jupyter notebooks
│   ├── 1_data_exploration.ipynb
│   ├── 2_feature_engineering.ipynb
│   ├── 3_model_training.ipynb
│   └── 4_model_evaluation.ipynb
│
├── src/
│   ├── features/    ← Feature engineering (30 features)
│   ├── models/      ← Training & evaluation
│   └── conversion/  ← TFLite conversion
│
└── models/
    └── production/  ← Deployed model (.tflite)
```

## Data Flow

### 1. User Onboarding
```
User → Phone OTP → Profile Setup → Platform Selection
  ↓
Backend (Firebase Auth) → User Document Created
```

### 2. Document Upload & OCR
```
User uploads bank statement
  ↓
Flutter (on-device) → PaddleOCR extraction
  ↓
Transactions extracted → Local storage (Hive)
```

### 3. Credit Score Generation
```
Transactions → Feature calculator (30 features)
  ↓
TFLite model inference (on-device)
  ↓
Score (300-900) + Grade (A-E) + SHAP values
  ↓
Backend API → Firestore storage
```

### 4. Lender Integration (CRITICAL)
```
User selects lenders → Consent granted
  ↓
Backend → NBFC API (Bajaj/Indifi)
  ↓
Score shared → Loan offers received
  ↓
User views offers in app
```

## Technology Stack

### Frontend
- **Framework**: Flutter 3.10+
- **State Management**: GetX
- **Local Storage**: Hive
- **Network**: Dio
- **ML**: TFLite for Flutter
- **OCR**: PaddleOCR

### Backend
- **Runtime**: Node.js 18+
- **Framework**: Express.js
- **Database**: Firebase Firestore
- **Auth**: Firebase Auth
- **Deployment**: Google Cloud Run

### ML
- **Language**: Python 3.10
- **Framework**: TensorFlow 2.13
- **Training**: XGBoost/LightGBM
- **Deployment**: TFLite (quantized)
- **Explainability**: SHAP

## Security Architecture

### Authentication
- Firebase Auth with phone OTP
- JWT tokens for API requests
- Token refresh mechanism

### Data Privacy
- Bank statements processed on-device only
- No raw statement data sent to backend
- Only computed features stored
- User consent before lender sharing

### API Security
- HTTPS only
- Rate limiting on auth endpoints
- Input validation middleware
- CORS configuration

## Deployment Architecture

### Flutter App
- **Android**: APK/AAB via Google Play
- **iOS**: IPA via App Store
- **Minimum SDK**: Android 21, iOS 12

### Backend
- **Platform**: Google Cloud Run
- **Region**: asia-south1 (Mumbai)
- **Scaling**: Auto-scaling (0-100 instances)
- **CDN**: Cloud CDN for static assets

### ML Model
- **Development**: Local training
- **Conversion**: TFLite conversion
- **Deployment**: Bundled in app assets
- **Updates**: App update required for new models

## Monitoring & Observability

### App Analytics
- Firebase Analytics for user events
- Crashlytics for error tracking
- Performance monitoring

### Backend Monitoring
- Cloud Logging
- Error reporting
- API latency metrics

### ML Monitoring
- Model inference time
- Prediction distribution
- Feature importance tracking

## Scalability Considerations

### Current Scale (MVP)
- Users: 10,000
- Daily scores: 1,000
- Lender integrations: 2 (Bajaj, Indifi)

### Future Scale (1 year)
- Users: 1,000,000
- Daily scores: 100,000
- Lender integrations: 10+

### Scaling Strategies
1. **Backend**: Cloud Run auto-scaling
2. **Database**: Firestore sharding by user
3. **ML**: On-device inference (no backend load)
4. **Lender APIs**: Request batching & caching

## Compliance & Regulations

### RBI Guidelines
- Explicit user consent before lender sharing
- Transparent credit score calculation
- Explainability via SHAP values
- Data retention policies

### Data Protection
- GDPR-compliant data handling
- User data deletion on request
- Consent revocation mechanism

## Team Structure

### 3-Person Team
1. **Flutter Developer**: Frontend + ML integration
2. **Backend Developer**: API + NBFC integrations
3. **ML Engineer**: Feature engineering + model training

### Handoff Points
- **Shared Contracts**: API & ML specifications
- **Type Definitions**: Shared TypeScript types
- **Documentation**: Integration guides for each layer
