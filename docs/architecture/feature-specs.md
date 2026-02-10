# GigCredit Feature Specifications

## Core Features

### 1. User Authentication
**Description**: Phone-based OTP authentication via Firebase Auth

**User Flow**:
1. User enters phone number
2. Receives OTP via SMS
3. Enters OTP for verification
4. Creates profile (name, platform selection)

**Technical Implementation**:
- Frontend: `lib/presentation/screens/auth/`
- Backend: `src/controllers/auth.controller.ts`
- UseCase: `GenerateOTPUseCase`, `VerifyOTPUseCase`

---

### 2. Document Upload & OCR
**Description**: Upload bank statement PDF and extract transactions using OCR

**User Flow**:
1. User selects "Upload Document"
2. Picks PDF from device storage
3. App processes PDF with PaddleOCR
4. Extracts transactions automatically
5. User reviews and confirms

**Technical Implementation**:
- Frontend: `lib/presentation/screens/document/upload/`
- OCR: `lib/ml/ocr/paddleocr_wrapper.dart`
- Parsing: `lib/ml/parsing/transaction_parser.dart`
- Local Storage: `lib/data/datasources/local/document_local_datasource.dart`

**Supported Formats**: PDF only
**Max File Size**: 10 MB
**Processing Time**: ~30 seconds

---

### 3. Credit Score Generation
**Description**: Generate credit score (300-900) using ML model on-device

**User Flow**:
1. User views extracted transactions
2. Taps "Generate Score"
3. App calculates 30 features
4. TFLite model runs inference
5. Score displayed with grade (A-E)
6. SHAP explanation shown

**Technical Implementation**:
- Features: `lib/ml/features/feature_calculator.dart`
- Inference: `lib/ml/scoring/tflite_inference_engine.dart`
- Explainability: `lib/ml/explainability/shap_calculator.dart`
- UseCase: `GenerateScoreUseCase`

**30 Features** (see `shared/ml-contracts/feature-definitions.json`):
- Income Stability (6)
- Spending Behavior (8)
- Financial Health (7)
- Gig Metrics (5)
- Behavioral Patterns (4)

**Score Grades**:
- A: 750-900 (Excellent)
- B: 650-749 (Good)
- C: 550-649 (Fair)
- D: 450-549 (Poor)
- E: 300-449 (Very Poor)

---

### 4. Lender Integration (CRITICAL)
**Description**: Share credit score with NBFCs to get loan offers

**User Flow**:
1. User views score
2. Selects "Share with Lenders"
3. Chooses lenders (Bajaj, Indifi)
4. Grants consent
5. Backend shares score with lender APIs
6. User receives loan offers

**Technical Implementation**:
- Frontend: `lib/presentation/screens/lender/selection/`
- Backend: `src/integrations/bajaj/`, `src/integrations/indifi/`
- UseCase: `ShareScoreUseCase`, `GetLoanOffersUseCase`

**NBFC Partners**:
1. **Bajaj Finance**
   - API: Custom REST API
   - Loan Range: ₹50,000 - ₹3,00,000
   - Interest: 12-24% p.a.

2. **Indifi**
   - API: REST API
   - Loan Range: ₹25,000 - ₹2,00,000
   - Interest: 14-28% p.a.

---

### 5. Score History
**Description**: View past credit scores and track progress

**User Flow**:
1. User navigates to "Score History"
2. Views list of past scores
3. Can view details of each score
4. See score trend graph

**Technical Implementation**:
- Frontend: `lib/presentation/screens/score/history/`
- Backend: `src/controllers/score.controller.ts` (getScoreHistory)
- UseCase: `GetScoreHistoryUseCase`

---

### 6. Transaction Categorization
**Description**: Automatically categorize bank transactions

**Categories**:
- Income (salary, gig earnings)
- Bills (electricity, rent, phone)
- Food & Dining
- Transportation
- Entertainment
- Shopping
- Healthcare
- Loan EMI
- Other

**Technical Implementation**:
- Parser: `lib/ml/parsing/transaction_categorizer.dart`
- Pattern Matching: `lib/ml/parsing/patterns/`

---

### 7. Consent Management
**Description**: Manage user consent for data sharing

**User Flow**:
1. User grants consent before sharing
2. Can view active consents in Settings
3. Can revoke consent anytime
4. Backend records all consent actions

**Technical Implementation**:
- Frontend: `lib/presentation/screens/settings/consent_management/`
- Backend: `src/services/consent.service.ts`
- UseCase: `GrantConsentUseCase`, `RevokeConsentUseCase`

**Compliance**: RBI guidelines for data sharing

---

### 8. Score Explainability
**Description**: Explain why user got their credit score (SHAP values)

**User Flow**:
1. User views score
2. Taps "Why this score?"
3. See top factors increasing/decreasing score
4. Visual representation of feature impacts

**Technical Implementation**:
- Frontend: `lib/presentation/screens/score/detail/`
- Explainability: `lib/ml/explainability/shap_calculator.dart`

**Compliance**: RBI requires transparent scoring

---

### 9. Profile Management
**Description**: Update user profile and preferences

**User Flow**:
1. User navigates to Settings → Profile
2. Updates name, platform, etc.
3. Changes saved to backend

**Technical Implementation**:
- Frontend: `lib/presentation/screens/settings/profile/`
- Backend: Firestore user document update
- UseCase: `UpdateUserProfileUseCase`

---

### 10. Language Selection
**Description**: Multi-language support (English, Hindi)

**User Flow**:
1. User selects language on first launch
2. Can change in Settings
3. App translations updated

**Technical Implementation**:
- Frontend: `lib/presentation/screens/language_selection/`
- Translations: `assets/translations/` (en.json, hi.json)
- Localization: `lib/core/localization/`

---

## Feature Priority (MVP)

**Critical** (Must have for launch):
1. Authentication (OTP)
2. Document Upload & OCR
3. Credit Score Generation
4. Lender Integration (Bajaj only for MVP)

**Important** (Should have):
5. Score History
6. Transaction Categorization
7. Consent Management
8. Score Explainability

**Nice to have** (Can add later):
9. Profile Management
10. Language Selection

---

## Feature Roadmap

### Phase 1 (MVP - Month 1-2)
- Authentication
- OCR & Document Upload
- Credit Score Generation
- Single Lender Integration (Bajaj)

### Phase 2 (Month 3-4)
- Second Lender (Indifi)
- Score History
- Explainability
- Consent Management

### Phase 3 (Month 5-6)
- Multiple language support
- Advanced analytics
- Credit improvement tips
- Referral system
