# GigCredit API Documentation

## Base URL
```
Production:  https://api.gigcredit.com/v1
Development: http://localhost:3000/api/v1
```

## Authentication
All endpoints (except /auth/*) require Firebase Auth token:

```bash
Authorization: Bearer <firebase-auth-token>
```

---

## Endpoints

### Authentication

#### Send OTP
```http
POST /auth/send-otp
Content-Type: application/json

{
  "phoneNumber": "+919876543210"
}
```

**Response**:
```json
{
  "success": true,
  "message": "OTP sent successfully"
}
```

---

#### Verify OTP
```http
POST /auth/verify-otp
Content-Type: application/json

{
  "phoneNumber": "+919876543210",
  "otp": "123456"
}
```

**Response**:
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "userId": "user_abc123",
  "user": {
    "id": "user_abc123",
    "phoneNumber": "+919876543210",
    "name": null,
    "kycVerified": false
  }
}
```

---

### Score Management

#### Save Score
```http
POST /score/save
Authorization: Bearer <token>
Content-Type: application/json

{
  "userId": "user_abc123",
  "score": 750,
  "grade": "A",
  "features": {
    "avg_monthly_income": 45000,
    "income_stability": 5000,
    ...
  }
}
```

**Response**:
```json
{
  "success": true,
  "scoreId": "score_xyz789"
}
```

---

#### Get Score History
```http
GET /score/history/:userId
Authorization: Bearer <token>
```

**Response**:
```json
{
  "success": true,
  "data": [
    {
      "id": "score_xyz789",
      "userId": "user_abc123",
      "score": 750,
      "grade": "A",
      "createdAt": "2024-01-15T10:30:00Z"
    },
    {
      "id": "score_abc456",
      "userId": "user_abc123",
      "score": 720,
      "grade": "B",
      "createdAt": "2024-01-01T08:20:00Z"
    }
  ]
}
```

---

### Lender Integration

#### Share Score with Lender (CRITICAL)
```http
POST /lender/share-score
Authorization: Bearer <token>
Content-Type: application/json

{
  "userId": "user_abc123",
  "lenderId": "bajaj",
  "scoreData": {
    "score": 750,
    "grade": "A",
    "features": {
      "avg_monthly_income": 45000,
      ...
    }
  },
  "consent": true
}
```

**Response**:
```json
{
  "success": true,
  "sharingId": "sharing_def456",
  "lenderApplicationId": "BAJAJ_APP_123456",
  "timestamp": "2024-01-15T10:35:00Z"
}
```

---

#### Get Loan Offers
```http
GET /lender/offers/:userId
Authorization: Bearer <token>
```

**Response**:
```json
{
  "success": true,
  "offers": [
    {
      "lenderId": "bajaj",
      "lenderName": "Bajaj Finance",
      "amount": 100000,
      "interestRate": 14.5,
      "tenure": 12,
      "emiAmount": 9042
    },
    {
      "lenderId": "indifi",
      "lenderName": "Indifi",
      "amount": 75000,
      "interestRate": 16.0,
      "tenure": 12,
      "emiAmount": 6883
    }
  ]
}
```

---

## Error Responses

### 400 Bad Request
```json
{
  "success": false,
  "error": {
    "code": "INVALID_INPUT",
    "message": "Phone number is required"
  }
}
```

### 401 Unauthorized
```json
{
  "success": false,
  "error": {
    "code": "UNAUTHORIZED",
    "message": "Invalid or expired token"
  }
}
```

### 404 Not Found
```json
{
  "success": false,
  "error": {
    "code": "NOT_FOUND",
    "message": "User not found"
  }
}
```

### 500 Internal Server Error
```json
{
  "success": false,
  "error": {
    "code": "INTERNAL_ERROR",
    "message": "An unexpected error occurred"
  }
}
```

---

## Rate Limiting

- **Auth endpoints** (/auth/*): 5 requests/minute per IP
- **Other endpoints**: 100 requests/minute per user

---

## Testing

### Using cURL

```bash
# Send OTP
curl -X POST http://localhost:3000/api/v1/auth/send-otp \
  -H "Content-Type: application/json" \
  -d '{"phoneNumber": "+919876543210"}'

# Verify OTP
curl -X POST http://localhost:3000/api/v1/auth/verify-otp \
  -H "Content-Type: application/json" \
  -d '{"phoneNumber": "+919876543210", "otp": "123456"}'

# Save Score
curl -X POST http://localhost:3000/api/v1/score/save \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{"userId": "user_abc", "score": 750, "grade": "A", "features": {}}'
```

### Using Postman

Import the OpenAPI spec:
```
shared/api-contracts/openapi.yaml
```

---

## WebSocket Support (Future)

For real-time loan offer updates:

```javascript
const socket = io('wss://api.gigcredit.com');

socket.on('loan-offer', (offer) => {
  console.log('New offer:', offer);
});
```

*(Not implemented in current version)*
