# Contributing to GigCredit

Thank you for your interest in contributing to GigCredit! This document provides guidelines for the 3-person development team.

## Team Structure

- **Flutter Developer**: Frontend + ML integration
- **Backend Developer**: API + NBFC integrations  
- **ML Engineer**: Feature engineering + model training

## Development Workflow

### 1. Branch Strategy

```
main           ← Production-ready code (protected)
  └── develop  ← Integration branch
      ├── feature/<feature-name>
      ├── bugfix/<bug-name>
      └── hotfix/<urgent-fix>
```

**Rules**:
- Never commit directly to `main`
- Create feature branch from `develop`
- PR to `develop` for review
- Merge to `main` only after full testing

### 2. Naming Conventions

**Branches**:
```
feature/user-authentication
feature/ocr-upload
bugfix/score-calculation
hotfix/lender-api-timeout
```

**Commits**:
```
feat: add Bajaj lender integration
fix: correct OCR text preprocessing  
docs: update API documentation
refactor: optimize feature calculator
test: add unit tests for score service
chore: update dependencies
```

### 3. Pull Request Process

1. **Create Branch**
   ```bash
   git checkout develop
   git pull origin develop
   git checkout -b feature/my-feature
   ```

2. **Make Changes**
   - Write clean, documented code
   - Follow style guidelines
   - Add tests
   - Update documentation

3. **Test Locally**
   ```bash
   ./scripts/test.sh  # Run all tests
   ```

4. **Create PR**
   - Push branch
   - Create PR to `develop`
   - Fill PR template
   - Request review from teammate

5. **Code Review**
   - Address feedback
   - Make requested changes
   - Get approval

6. **Merge**
   - Squash and merge
   - Delete feature branch

## Code Standards

### Flutter (Dart)

```dart
// ✅ Good
class UserController extends GetxController {
  final AuthRepository _authRepository;
  
  UserController(this._authRepository);
  
  Future<void> login(String phone) async {
    try {
      await _authRepository.sendOTP(phone);
    } catch (e) {
      _handleError(e);
    }
  }
}

// ❌ Bad
class user_controller extends GetxController {
  login(phone) {
    authRepository.sendOTP(phone); // No error handling
  }
}
```

**Rules**:
- PascalCase for classes
- camelCase for variables/functions
- Private members: `_prefix`
- Always handle errors
- Add doc comments for public APIs

### Backend (TypeScript)

```typescript
// ✅ Good
export const saveScore = async (req: Request, res: Response): Promise<void> => {
  try {
    const { userId, score } = req.body;
    
    if (!userId || !score) {
      res.status(400).json({ error: 'Missing required fields' });
      return;
    }
    
    await scoreService.save(userId, score);
    res.json({ success: true });
  } catch (error) {
    handleError(error, res);
  }
};

// ❌ Bad
export const saveScore = (req, res) => {
  scoreService.save(req.body.userId, req.body.score); // No validation, no error handling
  res.json({ success: true });
};
```

**Rules**:
- Use TypeScript types
- Validate inputs
- Handle errors properly
- Use async/await
- Add JSDoc comments

### ML (Python)

```python
# ✅ Good
def calculate_feature(transactions: pd.DataFrame) -> float:
    """
    Calculate average monthly income.
    
    Args:
        transactions: DataFrame with transaction data
        
    Returns:
        float: Average monthly income
    """
    income_transactions = transactions[transactions['type'] == 'credit']
    monthly_income = income_transactions.groupby('month')['amount'].sum()
    return monthly_income.mean()

# ❌ Bad
def calc(df):
    return df[df['type']=='credit'].groupby('month')['amount'].sum().mean()  # No docs, unclear
```

**Rules**:
- Use type hints
- Add docstrings
- snake_case naming
- Handle edge cases
- Write unit tests

## Testing Requirements

### Flutter
```dart
// Unit test
test('should generate score correctly', () {
  final score = scoreCalculator.calculate(mockFeatures);
  expect(score, inRange(300, 900));
});

// Widget test
testWidgets('should display score on tap', (tester) async {
  await tester.pumpWidget(ScoreScreen());
  await tester.tap(find.byType(ElevatedButton));
  await tester.pumpAndSettle();
  expect(find.text('750'), findsOneWidget);
});
```

**Coverage**: Min 70%

### Backend
```typescript
describe('ScoreController', () => {
  it('should save score successfully', async () => {
    const result = await saveScore(mockReq, mockRes);
    expect(mockRes.json).toHaveBeenCalledWith({ success: true });
  });
  
  it('should return 400 on missing fields', async () => {
    mockReq.body = {};
    await saveScore(mockReq, mockRes);
    expect(mockRes.status).toHaveBeenCalledWith(400);
  });
});
```

**Coverage**: Min 80%

### ML
```python
def test_feature_calculator():
    df = create_mock_transactions()
    features = calculator.calculate_all_features(df)
    
    assert len(features) == 30
    assert all(isinstance(v, (int, float)) for v in features.values())
    assert features['avg_monthly_income'] > 0
```

**Coverage**: Min 70%

## Documentation

### Code Comments
```dart
// ✅ Good - Explain WHY, not WHAT
// Use exponential backoff to avoid rate limiting from lender API
await retry(() => lenderApi.shareScore(), maxAttempts: 3);

// ❌ Bad - Stating the obvious
// Retry the API call
await retry(() => lenderApi.shareScore());
```

### API Documentation
Update `docs/development/api-reference.md` when adding/changing endpoints.

### Architecture Docs
Update `docs/architecture/` when making architectural changes.

## Communication

### Daily Standup (Async in Slack)
Post by 10 AM:
- ✅ What I completed yesterday
- 🚀 What I'm working on today
- 🚧 Any blockers

### Code Review Feedback
**Giving feedback**:
- Be constructive and specific
- Explain the "why" behind suggestions
- Use 👍 for good code

**Receiving feedback**:
- Don't take it personally
- Ask questions if unclear
- Thank reviewers

### Issues
Use GitHub Issues for:
- Bug reports
- Feature requests
- Questions
- Discussion

**Template**:
```markdown
**Type**: Bug / Feature / Question

**Component**: Flutter / Backend / ML

**Description**:
[Clear description]

**Steps to Reproduce** (for bugs):
1. ...
2. ...

**Expected Behavior**:
[What should happen]

**Actual Behavior**:
[What actually happens]

**Screenshots**:
[If applicable]
```

## Release Process

### Version Numbering
```
MAJOR.MINOR.PATCH

1.0.0 → 1.0.1 (bug fix)
1.0.1 → 1.1.0 (new feature)
1.1.0 → 2.0.0 (breaking change)
```

### Release Checklist
- [ ] All tests passing
- [ ] Documentation updated
- [ ] CHANGELOG.md updated
- [ ] Version bumped in pubspec.yaml / package.json
- [ ] Create git tag
- [ ] Deploy to production
- [ ] Monitor for errors

## Questions?

- Ask in team Slack channel
- Create GitHub Discussion
- Email: team@gigcredit.com

---

Happy coding! 🚀
