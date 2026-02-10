# GigCredit Compliance & Privacy Documentation

## Overview

GigCredit handles sensitive financial data and must comply with:
1. **RBI Guidelines** for credit scoring
2. **Data Protection Act** (India)
3. **GDPR** (if applicable for EU users)
4. **NBFC Partnership Agreements**

---

## Data Collection

### User Data Collected

#### Personal Information
- Phone number (for authentication)
- Name
- Platform affiliation (Rapido/Swiggy/Uber/Ola)
- KYC status

#### Financial Data
- Bank statement transactions (processed locally only)
- Computed financial features (30 features)
- Credit scores
- Loan application history

#### Technical Data
- Device information
- App version
- Usage analytics
- Error logs

---

## Data Processing

### On-Device Processing
**What stays on device**:
- Raw bank statement PDF/images
- OCR extracted text
- All transaction details

**Why**: Privacy by design - sensitive transaction data never leaves device

### Server-Side Processing
**What goes to server**:
- Aggregated financial features (30 numerical values)
- Computed credit score
- User profile information
- Consent records

**Why**: Backend needs these for:
- Score history storage
- Lender API integration
- Analytics & improvement

---

## Data Storage

### Local Storage (Hive)
```dart
// Encrypted local database
@HiveType(typeId: 0)
class TransactionEntity {
  @HiveField(0) String id;
  @HiveField(1) DateTime date;
  @HiveField(2) double amount;
  // ... stored locally only
}
```

**Retention**: Until user deletes document or app

### Cloud Storage (Firestore)
```typescript
// Users collection
{
  id: string,
  phoneNumber: string,  // Hashed
  name: string,
  createdAt: Date
}

// Scores collection
{
  userId: string,
  score: number,
  grade: string,
  features: object,  // Aggregated only
  createdAt: Date
}
```

**Retention**: 
- Active users: Indefinite
- Inactive users (>2 years): Deleted automatically

---

## User Consent

### Consent Types

#### 1. Terms of Service
**When**: On first app launch
**Content**: 
- General app usage terms
- Credit scoring methodology
- Data collection practices

#### 2. Privacy Policy
**When**: During onboarding
**Content**:
- What data is collected
- How it's processed
- Where it's stored
- Who it's shared with

#### 3. Lender Data Sharing
**When**: Before sharing score with lender
**Content**:
- Specific lender name
- What data is shared
- Purpose of sharing
- Right to revoke

### Consent Implementation

```dart
// Consent dialog before lender sharing
showDialog(
  context: context,
  builder: (context) => ConsentDialog(
    lenderName: 'Bajaj Finance',
    dataShared: [
      'Credit score',
      'Name',
      'Phone number',
      'Financial features',
    ],
    onAccept: () => shareScore(),
    onDecline: () => Navigator.pop(context),
  ),
);
```

### Consent Storage

```typescript
// Firestore consents collection
{
  id: string,
  userId: string,
  lenderId: string,
  purpose: 'loan_application',
  dataShared: ['score', 'name', 'phone'],
  grantedAt: Date,
  revokedAt: Date | null,
  isActive: boolean
}
```

---

## RBI Compliance

### Credit Scoring Transparency

**RBI Requirement**: Users must understand how their score is calculated

**Implementation**:
1. **Feature Breakdown**: Show which features impact score
2. **SHAP Values**: Explain contribution of each feature
3. **Grade Explanation**: Clear definition of A-E grades
4. **Improvement Tips**: Suggest how to improve score

```dart
// Score detail screen
ScoreDetailScreen(
  score: 750,
  grade: 'A',
  explanation: {
    'Income Stability': +45,  // Positive impact
    'Spending Behavior': -12,  // Negative impact
    'Financial Health': +38,
    // ... SHAP values
  },
  improvement_tips: [
    'Reduce discretionary spending by 10%',
    'Maintain higher average balance',
  ],
);
```

### Fair Lending Practices

**Requirements**:
- No discrimination (race, gender, religion)
- Transparent scoring criteria
- Right to contest score

**Implementation**:
- ML model trained on financial data only (no demographic data)
- Feature definitions publicly documented
- Support channel for score disputes

---

## Data Security

### Encryption

#### In Transit
```dart
// All API calls use HTTPS
final dio = Dio(
  BaseOptions(
    baseUrl: 'https://api.gigcredit.com',
    // TLS 1.2+ enforced
  ),
);
```

#### At Rest
```dart
// Hive encryption
await Hive.openBox(
  'transactions',
  encryptionCipher: HiveAesCipher(secureKey),
);
```

#### On Backend
```typescript
// Firebase Firestore automatic encryption
// Google-managed encryption keys
```

### Authentication
```dart
// Firebase Auth with phone OTP
final credential = await FirebaseAuth.instance.verifyPhoneNumber(
  phoneNumber: phoneNumber,
  verificationCompleted: (credential) {},
  verificationFailed: (error) {},
  codeSent: (verificationId, forceResendingToken) {},
  codeAutoRetrievalTimeout: (verificationId) {},
);
```

### API Security
```typescript
// JWT token validation middleware
export const authMiddleware = async (req, res, next) => {
  const token = req.headers.authorization?.split('Bearer ')[1];
  
  const decodedToken = await admin.auth().verifyIdToken(token);
  req.user = decodedToken;
  
  next();
};
```

---

## User Rights

### Right to Access
**Implementation**: Settings → Download My Data
```dart
// Export user data as JSON
final userData = await getUserData(userId);
await shareFile('my_data.json', userData);
```

### Right to Deletion
**Implementation**: Settings → Delete Account
```dart
// Permanent account deletion
await deleteUserAccount(userId);
// Deletes:
// - Firestore user document
// - All scores
// - All consents
// - Firebase Auth account
```

### Right to Portability
**Implementation**: Export score history as PDF
```dart
await generateScorePDF(userId);
```

### Right to Revoke Consent
**Implementation**: Settings → Consent Management
```dart
// Revoke lender consent
await revokeConsent(consentId);
// - Marks consent as revoked
// - Notifies lender API (if supported)
// - Stops future data sharing
```

---

## Third-Party Data Sharing

### Lender APIs (Bajaj, Indifi)

**What is shared**:
- User name
- Phone number
- Credit score
- Grade
- Financial features (aggregated)

**What is NOT shared**:
- Raw bank statements
- Individual transactions
- Device information
- Location data

**Legal Basis**: User consent (explicit opt-in)

**Data Processor Agreement**: Required with each lender

---

## Privacy Policy (Summary)

### Information Collection
We collect:
- Phone number (for login)
- Name and platform (for profile)
- Bank statement data (processed locally)
- Credit score features (computed from transactions)

### How We Use Information
- Generate credit scores
- Facilitate loan applications
- Improve our services
- Provide customer support

### Information Sharing
We share data with:
- **Lenders** (with your consent): Score and profile
- **Service Providers** (Firebase, Google Cloud): Infrastructure
- **Law Enforcement** (if legally required)

We DO NOT:
- Sell your data
- Share with advertisers
- Use for purposes other than stated

### Data Retention
- Active users: Until account deletion
- Inactive users (>2 years): Auto-deleted
- Deleted accounts: Purged within 30 days

### Your Rights
- Access your data
- Delete your account
- Revoke consent
- Export your data

### Contact
Email: privacy@gigcredit.com
Phone: +91-1800-XXX-XXXX

---

## Compliance Checklist

### Pre-Launch
- [ ] Privacy Policy published
- [ ] Terms of Service agreed by users
- [ ] Consent flows implemented
- [ ] Data encryption enabled
- [ ] HTTPS enforced
- [ ] Firebase Security Rules configured
- [ ] Rate limiting enabled
- [ ] Error logging (without PII)

### Post-Launch
- [ ] Regular security audits
- [ ] Third-party pen testing
- [ ] User data deletion requests handled
- [ ] Consent records maintained
- [ ] Privacy policy updated (if changes)
- [ ] Compliance officer designated
- [ ] Incident response plan ready

### Ongoing
- [ ] Monthly security reviews
- [ ] Quarterly compliance audits
- [ ] Yearly third-party audit
- [ ] User privacy requests tracked
- [ ] Lender agreements renewed

---

## Incident Response

### Data Breach Procedure

1. **Detection**: Automated monitoring + user reports
2. **Containment**: Isolate affected systems
3. **Assessment**: Determine scope and impact
4. **Notification**:
   - Affected users (within 72 hours)
   - RBI (if applicable)
   - Data protection authority
5. **Remediation**: Fix vulnerability
6. **Review**: Post-mortem and prevention

### Contact
**Security Team**: security@gigcredit.com
**Emergency Hotline**: +91-1800-XXX-XXXX (24/7)

---

## Version History

- **v1.0** (2024-01-01): Initial privacy policy
- Updates announced via in-app notifications
