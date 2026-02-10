# GigCredit Backend

Node.js/Express backend for GigCredit API.

## Setup

1. Install Node.js 18+
2. Copy `.env.example` to `.env` and configure
3. Run `npm install`
4. Run `npm run dev`

## API Endpoints

### Authentication
- `POST /api/v1/auth/send-otp` - Send OTP
- `POST /api/v1/auth/verify-otp` - Verify OTP

### Scoring
- `POST /api/v1/score/save` - Save score
- `GET /api/v1/score/history/:userId` - Get history

### Lenders
- `POST /api/v1/lender/share-score` - Share with lender
- `GET /api/v1/lender/offers/:userId` - Get loan offers

## Development

```bash
npm run dev    # Start dev server
npm run build  # Build for production
npm start      # Run production server
npm test       # Run tests
```

## Deployment

Deploy to Google Cloud Run:
```bash
gcloud run deploy gigcredit-backend --source .
```

## Integration Points

### Flutter App
- API base URL: `https://api.gigcredit.com/v1`
- Auth: Firebase Auth tokens (Bearer)

### NBFCs
- Bajaj Finance: See `src/integrations/bajaj/`
- Indifi: See `src/integrations/indifi/`

## Team Notes

**Backend teammate**: Implement the `TODO` sections in:
- Controllers (`src/controllers/`)
- Services (`src/services/`)
- NBFC clients (`src/integrations/`)

All interfaces are defined. Follow the TypeScript types strictly.
