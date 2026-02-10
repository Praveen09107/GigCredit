# GigCredit

[![CI/CD](https://github.com/gigcredit/gigcredit/workflows/CI%2FCD%20Pipeline/badge.svg)](https://github.com/gigcredit/gigcredit/actions)
[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

Credit scoring platform for gig workers using ML-based bank statement analysis.

## 📱 Overview

GigCredit helps gig workers (Rapido, Swiggy, Uber, Ola drivers) get instant credit scores and loan offers from NBFCs based on their bank statement analysis - all processed on-device for maximum privacy.

### Key Features
- 📄 **OCR Document Upload** - Upload bank statements, auto-extract transactions
- 🧠 **ML-Based Scoring** - On-device credit score (300-900) using TFLite
- 🏦 **NBFC Integration** - Share scores with Bajaj Finance, Indifi for loans
- 🔒 **Privacy-First** - Bank statements never leave your device
- 📊 **Score Explainability** - Understand why you got your score (SHAP)
- 📈 **Score History** - Track your credit progress over time

## 🏗️ Architecture

```
GigCredit/
├── flutter_app/       # Flutter mobile app (Android/iOS)
├── backend/           # Node.js/Express API (Google Cloud Run)
├── ml/               # Python ML pipeline (XGBoost → TFLite)
├── shared/           # API contracts, types, documentation
├── docs/             # Architecture, deployment, compliance docs
└── scripts/          # Automation scripts
```

**Tech Stack**:
- Frontend: Flutter 3.10 + GetX + Hive + TFLite
- Backend: Node.js 18 + Express + Firebase + Firestore
- ML: Python 3.10 + XGBoost + TensorFlow Lite + SHAP

## 🚀 Quick Start

### Prerequisites
- Flutter 3.10+
- Node.js 18+
- Python 3.10+
- Firebase account

### Setup

```bash
# Clone repository
git clone <repo-url>
cd GigCredit

# Run setup script
./scripts/setup.sh

# Configure Firebase
# 1. Create Firebase project
# 2. Add google-services.json to flutter_app/android/app/
# 3. Add GoogleService-Info.plist to flutter_app/ios/Runner/

# Configure backend
cd backend
cp .env.example .env
# Edit .env with your Firebase credentials

# Run!
cd ../flutter_app
flutter run
```

## 🧑‍💻 Development

### Flutter App
```bash
cd flutter_app
flutter run
flutter test
flutter build apk --release
```

### Backend API
```bash
cd backend
npm run dev      # Development server
npm test         # Run tests
npm run build    # Build for production
```

### ML Pipeline
```bash
cd ml
conda activate gigcredit
jupyter notebook notebooks/  # Explore data
./scripts/train_model.sh     # Train model
./scripts/convert_to_tflite.sh  # Convert to mobile
```

## 📚 Documentation

- [System Overview](docs/architecture/system-overview.md)
- [Feature Specifications](docs/architecture/feature-specs.md)
- [Setup Guide](docs/development/setup-guide.md)
- [API Reference](docs/development/api-reference.md)
- [Deployment Guide](docs/deployment/deployment-guide.md)
- [Privacy & Compliance](docs/compliance/privacy-compliance.md)

## 🔐 Security & Privacy

- **On-Device Processing**: Bank statements never leave the device
- **End-to-End Encryption**: All API calls use HTTPS
- **Explicit Consent**: User consent required before lender sharing
- **RBI Compliant**: Transparent scoring with explainability
- **Data Minimization**: Only aggregated features stored on server

See [Privacy Compliance](docs/compliance/privacy-compliance.md) for details.

## 🤝 Contributing

This is a private project for a 3-person team:
- **Flutter Developer**: Mobile app + ML integration
- **Backend Developer**: API + NBFC integrations
- **ML Engineer**: Feature engineering + model training

See [CONTRIBUTING.md](CONTRIBUTING.md) for contribution guidelines.

## 📄 License

MIT License - see [LICENSE](LICENSE) file.

## 🆘 Support

- **Email**: support@gigcredit.com
- **Issues**: [GitHub Issues](https://github.com/gigcredit/gigcredit/issues)
- **Docs**: [Documentation](docs/)

## 🗺️ Roadmap

### Phase 1 (MVP - Month 1-2) ✅
- [x] Flutter app with Clean Architecture
- [x] OCR document upload (PaddleOCR)
- [x] On-device ML scoring (TFLite)
- [x] Backend API (Node.js + Firebase)
- [x] Bajaj Finance integration

### Phase 2 (Month 3-4)
- [ ] Indifi integration
- [ ] Score history & analytics
- [ ] SHAP explainability UI
- [ ] Consent management

### Phase 3 (Month 5-6)
- [ ] Multi-language support (Hindi)
- [ ] Credit improvement tips
- [ ] Referral system
- [ ] Advanced analytics

## 📊 Project Status

**Current Version**: 1.0.0 (MVP)

**Components**:
- Flutter App: ✅ Complete
- Backend API: ✅ Interface ready (implementation in progress)
- ML Pipeline: ✅ Structure ready (training in progress)

**Team Members**: 3
- Flutter Dev: @flutter-dev
- Backend Dev: @backend-dev
- ML Engineer: @ml-engineer

---

Made with ❤️ for gig workers in India
