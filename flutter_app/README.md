# GigCredit Flutter App

Credit scoring application for gig workers using on-device ML.

## Features

- 🔐 OTP-based authentication
- 📄 Bank statement OCR processing
- 🤖 On-device ML credit scoring
- 📊 Interactive score visualization
- 💼 Lender integration
- 🔒 Privacy-first architecture

## Tech Stack

- **Framework**: Flutter 3.x
- **State Management**: GetX
- **Architecture**: Clean Architecture
- **Local DB**: Hive
- **ML**: TFLite
- **OCR**: PaddleOCR

## Setup

1. Install Flutter SDK
2. Clone the repository
3. Copy `.env.example` to `.env` and configure
4. Run `flutter pub get`
5. Run `flutter run`

## Project Structure

```
lib/
├── app/           # App configuration
├── core/          # Core utilities
├── data/          # Data layer
├── domain/        # Domain layer
├── presentation/  # UI layer
└── ml/            # ML integration
```

## Code Generation

Generate necessary files:
```bash
flutter pub run build_runner build --delete-conflicting-outputs
```

## Testing

```bash
# Unit tests
flutter test

# Integration tests
flutter test integration_test/
```

## License

Proprietary - All rights reserved
