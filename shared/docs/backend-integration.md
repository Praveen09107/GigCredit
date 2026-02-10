# Backend API Integration Guide

## Overview
Node.js/Express backend for GigCredit API.

## Prerequisites
- Node.js 18+
- Firebase Admin SDK credentials
- Lender API credentials (Bajaj, Indifi)

## Setup

### 1. Install Dependencies
```bash
cd backend
npm install
```

### 2. Environment Configuration
Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

Configure:
```env
NODE_ENV=production
PORT=3000

# Firebase
FIREBASE_PROJECT_ID=your_project_id
FIREBASE_PRIVATE_KEY=...
FIREBASE_CLIENT_EMAIL=...

# Bajaj Finance
BAJAJ_API_KEY=...
BAJAJ_API_SECRET=...
BAJAJ_BASE_URL=https://api.bajajfinserv.in/v1

# Indifi
INDIFI_API_KEY=...
INDIFI_API_SECRET=...
INDIFI_BASE_URL=https://api.indifi.com/v1
```

### 3. Run Server
```bash
# Development
npm run dev

# Production
npm run build
npm start
```

## API Endpoints

### Authentication
- `POST /api/v1/auth/send-otp` - Send OTP
- `POST /api/v1/auth/verify-otp` - Verify OTP

### Scoring
- `POST /api/v1/score/save` - Save credit score
- `GET /api/v1/score/history/:userId` - Get score history

### Lenders (CRITICAL)
- `POST /api/v1/lender/share-score` - Share with NBFC
- `GET /api/v1/lender/offers/:userId` - Get loan offers

## Implementation Guide

### 1. Implement Controllers
See `src/controllers/` for TODO sections.

Example:
```typescript
export const saveScore = async (req: Request, res: Response) => {
  const { userId, score, features } = req.body;
  
  // Validate
  if (!userId || !score) {
    return res.status(400).json({ error: 'Missing fields' });
  }
  
  // Save to Firestore
  await db.collection('scores').add({
    userId,
    score,
    features,
    createdAt: new Date(),
  });
  
  res.json({ success: true });
};
```

### 2. Implement Services
Business logic goes in `src/services/`.

### 3. NBFC Integration (CRITICAL)
Implement `src/integrations/bajaj/bajaj.client.ts`:

```typescript
export class BajajClient {
  async shareScore(data) {
    // 1. Authenticate
    const token = await this.authenticate();
    
    // 2. POST to Bajaj API
    const response = await axios.post(
      `${BAJAJ_BASE_URL}/applications`,
      {
        name: data.name,
        phone: data.phone,
        creditScore: data.score,
      },
      {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      }
    );
    
    return { applicationId: response.data.id };
  }
}
```

## Database Schema

### Users Collection
```typescript
{
  id: string,
  phoneNumber: string,
  name: string,
  platform: 'rapido' | 'swiggy' | 'uber' | 'ola',
  kycVerified: boolean,
  createdAt: Date,
}
```

### Scores Collection
```typescript
{
  id: string,
  userId: string,
  score: number,
  grade: 'A' | 'B' | 'C' | 'D' | 'E',
  features: object,
  createdAt: Date,
}
```

### Consents Collection
```typescript
{
  id: string,
  userId: string,
  lenderId: string,
  purpose: string,
  grantedAt: Date,
  revokedAt?: Date,
  isActive: boolean,
}
```

## Deployment

### Google Cloud Run
```bash
gcloud run deploy gigcredit-backend \
  --source . \
  --platform managed \
  --region asia-south1 \
  --allow-unauthenticated
```

### Docker
```bash
docker build -t gigcredit-backend .
docker run -p 3000:3000 gigcredit-backend
```

## Testing

```bash
npm test
```

## Security

- All endpoints require Firebase Auth token (except /auth/*)
- Use helmet.js for security headers
- CORS enabled for Flutter app domain
- Rate limiting on /auth/ endpoints

## Team Notes

**Backend teammate**:
- Implement all TODO sections
- Focus on `/lender/share-score` endpoint (CRITICAL)
- Follow TypeScript types strictly
- Add proper error handling
- Write unit tests for all services
