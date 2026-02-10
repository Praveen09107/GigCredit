# GigCredit Development Guide

## Getting Started

### Prerequisites
- Flutter 3.10+ with Dart SDK
- Node.js 18+
- Python 3.10+
- Git
- Android Studio / Xcode
- Firebase account

### Repository Setup

```bash
# Clone repository
git clone <repo-url>
cd GigCredit

# Setup Flutter app
cd flutter_app
flutter pub get
flutter run

# Setup Backend
cd ../backend
npm install
npm run dev

# Setup ML
cd ../ml
conda env create -f environment.yml
conda activate gigcredit
```

---

## Development Workflow

### Flutter Development

#### 1. Create New Feature
```bash
cd flutter_app

# Feature structure
lib/presentation/screens/my_feature/
├── my_feature_screen.dart
├── controllers/
│   └── my_feature_controller.dart
├── bindings/
│   └── my_feature_binding.dart
└── widgets/
    └── my_feature_widget.dart
```

#### 2. Add Route
Edit `lib/app/routes.dart`:
```dart
class Routes {
  static const MY_FEATURE = '/my-feature';
}

GetPage(
  name: Routes.MY_FEATURE,
  page: () => MyFeatureScreen(),
  binding: MyFeatureBinding(),
)
```

#### 3. Create UseCase
```dart
// lib/domain/usecases/my_feature/do_something_usecase.dart
class DoSomethingUseCase {
  final MyRepository repository;
  
  Future<Result> call() async {
    return await repository.doSomething();
  }
}
```

#### 4. Run Tests
```bash
flutter test
flutter test integration_test/
```

---

### Backend Development

#### 1. Add New Route
```typescript
// src/routes/my.routes.ts
import express from 'express';

const router = express.Router();

router.get('/my-endpoint', myController);

export default router;
```

#### 2. Add Controller
```typescript
// src/controllers/my.controller.ts
export const myController = async (req: Request, res: Response) => {
  // Validate
  const { param } = req.body;
  
  // Call service
  const result = await myService.doSomething(param);
  
  // Return
  res.json({ success: true, data: result });
};
```

#### 3. Add Service
```typescript
// src/services/my.service.ts
export class MyService {
  async doSomething(param: string) {
    // Business logic
    return result;
  }
}
```

#### 4. Test Locally
```bash
npm run dev  # Start server
curl http://localhost:3000/api/v1/my-endpoint
```

---

### ML Development

#### 1. Add New Feature
```python
# ml/src/features/calculator.py
def calculate_new_feature(self, transactions):
    # Feature logic
    return feature_value
```

#### 2. Train Model
```bash
cd ml
./scripts/train_model.sh
```

#### 3. Evaluate
```bash
./scripts/evaluate_model.sh
```

#### 4. Convert to TFLite
```bash
./scripts/convert_to_tflite.sh
```

#### 5. Deploy to App
```bash
cp models/production/gigcredit_v1.0.0.tflite \
   ../flutter_app/assets/ml_models/
```

---

## Code Style Guidelines

### Flutter (Dart)
```dart
// Class names: PascalCase
class MyController extends GetxController {}

// Variables: camelCase
final myVariable = 'value';

// Constants: UPPER_SNAKE_CASE
const API_BASE_URL = 'https://api.example.com';

// Private: _prefix
String _privateMethod() {}

// Imports: ordered (dart, flutter, packages, local)
import 'dart:async';
import 'package:flutter/material.dart';
import 'package:get/get.dart';
import '../controllers/my_controller.dart';
```

### Backend (TypeScript)
```typescript
// Interfaces: PascalCase with I prefix
interface IUser {
  id: string;
}

// Classes: PascalCase
class UserService {}

// Functions: camelCase
function getUserById() {}

// Constants: UPPER_SNAKE_CASE
const API_VERSION = 'v1';

// Use async/await
async function fetchData() {
  const result = await api.get();
}
```

### ML (Python)
```python
# Classes: PascalCase
class FeatureCalculator:
    pass

# Functions: snake_case
def calculate_feature():
    pass

# Constants: UPPER_SNAKE_CASE
MAX_FEATURES = 30

# Type hints
def process_data(df: pd.DataFrame) -> dict:
    return {}
```

---

## Git Workflow

### Branch Strategy
```
main           ← Production-ready code
  └── develop  ← Integration branch
      ├── feature/user-auth
      ├── feature/ocr-upload
      └── bugfix/score-calculation
```

### Commit Messages
```bash
# Format: <type>: <description>

# Types:
feat:     # New feature
fix:      # Bug fix
docs:     # Documentation
style:    # Code style (formatting)
refactor: # Code refactoring
test:     # Adding tests
chore:    # Build/config changes

# Examples:
git commit -m "feat: add Bajaj lender integration"
git commit -m "fix: correct OCR text preprocessing"
git commit -m "docs: update API documentation"
```

### Pull Request Process
1. Create feature branch from `develop`
2. Make changes
3. Write tests
4. Push branch
5. Create PR to `develop`
6. Code review by teammate
7. Merge after approval

---

## Testing Guidelines

### Flutter Tests
```dart
// Unit test
test('should calculate score correctly', () {
  final score = calculator.calculate(features);
  expect(score, inRange(300, 900));
});

// Widget test
testWidgets('should display score', (tester) async {
  await tester.pumpWidget(ScoreScreen());
  expect(find.text('750'), findsOneWidget);
});

// Integration test
testWidgets('full score generation flow', (tester) async {
  // Upload → Calculate → Display → Share
});
```

### Backend Tests
```typescript
describe('ScoreController', () => {
  it('should save score', async () => {
    const result = await saveScore(mockReq, mockRes);
    expect(result.success).toBe(true);
  });
});
```

### ML Tests
```python
def test_feature_calculator():
    features = calculator.calculate_all_features(df)
    assert len(features) == 30
    assert 'avg_monthly_income' in features
```

---

## Debugging

### Flutter
```dart
// Print debug
debugPrint('Score: $score');

// Breakpoint
debugger();

// Performance
Timeline.startSync('generateScore');
// ... code
Timeline.finishSync();
```

### Backend
```typescript
// Console log
console.log('Request:', req.body);

// Debug breakpoint in VS Code
// Set breakpoint in editor, run npm run dev
```

### ML
```python
# Print
print(f"Features: {features}")

# Jupyter notebook debugging
%debug

# PyCharm debugger
# Set breakpoint, run in debug mode
```

---

## Environment Setup

### Development
```bash
# Flutter
flutter_app/.env
API_BASE_URL=http://localhost:3000/api/v1

# Backend
backend/.env
NODE_ENV=development
PORT=3000
```

### Production
```bash
# Flutter
API_BASE_URL=https://api.gigcredit.com/v1

# Backend
NODE_ENV=production
PORT=8080
```

---

## Team Collaboration

### Daily Standup
- What did you do yesterday?
- What will you do today?
- Any blockers?

### Code Review Checklist
- [ ] Code follows style guide
- [ ] Tests added/updated
- [ ] Documentation updated
- [ ] No console.log/debugPrint left
- [ ] Error handling added
- [ ] Performance considered

### Communication
- Use GitHub Issues for bug tracking
- Use GitHub Projects for task management
- Slack/Discord for daily communication
- Weekly sync meeting for progress review

---

## Troubleshooting

### Flutter Build Issues
```bash
# Clean build
flutter clean
flutter pub get
flutter run

# Clear cache
rm -rf ~/.pub-cache
flutter pub get
```

### Backend Issues
```bash
# Clear node_modules
rm -rf node_modules
npm install

# Check ports
lsof -i :3000
kill -9 <PID>
```

### ML Issues
```bash
# Reinstall dependencies
conda env remove -n gigcredit
conda env create -f environment.yml

# Clear Jupyter kernel
jupyter kernelspec list
jupyter kernelspec uninstall gigcredit
```
