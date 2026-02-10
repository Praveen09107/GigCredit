# ML Model Integration Guide

## Overview
Machine learning pipeline for credit scoring model.

## Prerequisites
- Python 3.10+
- Conda or pip
- TensorFlow 2.13+
- XGBoost/LightGBM

## Setup

### 1. Create Environment
```bash
cd ml
conda env create -f environment.yml
conda activate gigcredit
```

Or with pip:
```bash
pip install -r requirements.txt
```

### 2. Data Preparation
Place raw bank statement CSVs in `data/raw/`.

### 3. Development Workflow

#### Step 1: Data Exploration
```bash
jupyter notebook notebooks/1_data_exploration.ipynb
```

#### Step 2: Feature Engineering
Implement `src/features/calculator.py`:

```python
def calculate_all_features(self, transactions: pd.DataFrame) -> dict:
    features = {}
    
    # Income stability (6 features)
    features['avg_monthly_income'] = transactions[
        transactions['type'] == 'credit'
    ].groupby('month')['amount'].mean().mean()
    
    # ... (implement all 30 features)
    
    return features
```

#### Step 3: Model Training
```bash
./scripts/train_model.sh
```

Implement `src/models/trainer.py`:

```python
def train(self, X_train, y_train, X_val, y_val):
    self.model = xgb.XGBRegressor(
        n_estimators=100,
        learning_rate=0.1,
        max_depth=6,
    )
    
    self.model.fit(
        X_train, y_train,
        eval_set=[(X_val, y_val)],
        early_stopping_rounds=10,
    )
```

#### Step 4: Model Evaluation
```bash
./scripts/evaluate_model.sh
```

#### Step 5: Convert to TFLite
```bash
./scripts/convert_to_tflite.sh
```

Implement `src/conversion/tflite_converter.py`:

```python
def convert_to_tflite(self, keras_model_path, output_path, quantize=True):
    # Load model
    model = tf.keras.models.load_model(keras_model_path)
    
    # Convert
    converter = tf.lite.TFLiteConverter.from_keras_model(model)
    
    if quantize:
        converter.optimizations = [tf.lite.Optimize.DEFAULT]
    
    tflite_model = converter.convert()
    
    # Save
    with open(output_path, 'wb') as f:
        f.write(tflite_model)
```

## Feature Engineering (30 Features)

### Income Stability (6)
1. `avg_monthly_income` - Average income
2. `income_stability` - Standard deviation
3. `income_trend` - Linear trend
4. `income_variance` - Coefficient of variation
5. `active_gig_platforms` - Number of platforms
6. `earnings_consistency` - Consistency score

### Spending Behavior (8)
7. `avg_monthly_spending` - Average spending
8. `spending_volatility` - Spending std dev
9. `discretionary_spending_ratio` - Discretionary/total
10. `bill_payment_regularity` - On-time payment rate
11. `loan_emi_burden` - EMI/income ratio
12. `digital_payment_ratio` - Digital/total payments
13. `late_payment_count` - Late payments
14. `bounce_check_count` - Bounced checks

### Financial Health (7)
15. `avg_account_balance` - Average balance
16. `min_balance_6m` - Minimum balance
17. `overdraft_frequency` - Overdrafts count
18. `savings_rate` - Savings/income
19. `debt_to_income_ratio` - Total debt/income
20. `emergency_fund_ratio` - Emergency fund/expenses
21. `cash_flow_stability` - Cash flow score

### Gig Metrics (5)
22. `days_active_per_month` - Active days
23. `avg_earnings_per_trip` - Per trip earnings
24. `peak_hours_ratio` - Peak/total earnings
25. `weekend_earnings_ratio` - Weekend/total
26. `platform_tenure_months` - Tenure

### Behavioral Patterns (4)
27. `transaction_frequency` - Transactions/month
28. `merchant_diversity` - Unique merchants
29. `atm_withdrawal_frequency` - ATM withdrawals
30. `upi_transaction_ratio` - UPI/total

## Model Deployment

### 1. Train and Validate
```bash
./scripts/train_model.sh
./scripts/evaluate_model.sh
```

### 2. Convert to TFLite
```bash
./scripts/convert_to_tflite.sh
```

### 3. Copy to Flutter App
```bash
cp models/production/gigcredit_v1.0.0.tflite \
   ../flutter_app/assets/ml_models/

cp models/metadata/model_metadata.json \
   ../flutter_app/assets/ml_models/
```

### 4. Update Metadata
Edit `model_metadata.json` with actual performance:
```json
{
  "performance": {
    "mae": 35.2,
    "r2_score": 0.85,
    "inference_time_ms": 45
  }
}
```

## SHAP Explainability

Implement `src/explainability/shap_explainer.py`:

```python
def explain_prediction(self, features):
    shap_values = self.explainer.shap_values(features)
    
    # Map to feature names
    contributions = {}
    for i, name in enumerate(self.feature_names):
        contributions[name] = float(shap_values[0][i])
    
    return contributions
```

## Testing

```bash
python -m pytest tests/
```

## Model Performance Requirements

- **MAE**: < 50 points (on 300-900 scale)
- **R² Score**: > 0.75
- **Model Size**: < 5 MB (TFLite)
- **Inference Time**: < 100ms (on mobile)

## Team Notes

**ML Engineer**:
- Implement all 30 features carefully
- Use SHAP for explainability (RBI requirement)
- Model must be < 5MB after quantization
- Test TFLite inference thoroughly
- Document feature engineering process
- Share feature importance insights with team

## Integration Points

- **Flutter App**: Uses TFLite model for on-device inference
- **Backend**: Receives calculated scores from app
- **Shared Contracts**: `shared/ml-contracts/` defines interface
