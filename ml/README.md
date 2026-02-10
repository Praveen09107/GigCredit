# GigCredit ML

Machine learning pipeline for credit scoring model.

## Setup

1. Install Conda/Miniconda
2. Create environment:
   ```bash
   conda env create -f environment.yml
   conda activate gigcredit
   ```
3. Or use pip:
   ```bash
   pip install -r requirements.txt
   ```

## Project Structure

```
ml/
├── notebooks/          # Jupyter notebooks for exploration
├── data/               # Raw, processed, synthetic data
├── src/                # Source code
│   ├── data/          # Data loading and preprocessing
│   ├── features/      # Feature engineering (30 features)
│   ├── models/        # Model training and evaluation
│   ├── explainability/# SHAP explainability
│   ├── conversion/    # TFLite conversion
│   └── utils/         # Utilities
├── models/            # Trained models
│   ├── checkpoints/   # Training checkpoints
│   ├── production/    # Deployed models (.h5, .tflite)
│   └── metadata/      # Model metadata
├── tests/             # Unit tests
└── scripts/           # Training/evaluation scripts
```

## Development Workflow

### 1. Data Exploration
```bash
jupyter notebook notebooks/1_data_exploration.ipynb
```

### 2. Feature Engineering
```bash
jupyter notebook notebooks/2_feature_engineering.ipynb
```

### 3. Model Training
```bash
./scripts/train_model.sh
```

### 4. Model Evaluation
```bash
./scripts/evaluate_model.sh
```

### 5. Convert to TFLite
```bash
./scripts/convert_to_tflite.sh
```

## Model Details

- **Framework**: XGBoost/LightGBM → TensorFlow Lite
- **Input**: 30 financial features
- **Output**: Credit score (300-900)
- **Target Size**: < 5MB for mobile deployment

### Feature Categories (30 total)

1. **Income Stability** (6 features)
   - avg_monthly_income
   - income_stability
   - income_trend
   - income_variance
   - active_gig_platforms
   - earnings_consistency

2. **Spending Behavior** (8 features)
   - avg_monthly_spending
   - spending_volatility
   - discretionary_spending_ratio
   - bill_payment_regularity
   - loan_emi_burden
   - digital_payment_ratio
   - late_payment_count
   - bounce_check_count

3. **Financial Health** (7 features)
   - avg_account_balance
   - min_balance_6m
   - overdraft_frequency
   - savings_rate
   - debt_to_income_ratio
   - emergency_fund_ratio
   - cash_flow_stability

4. **Gig Metrics** (5 features)
   - days_active_per_month
   - avg_earnings_per_trip
   - peak_hours_ratio
   - weekend_earnings_ratio
   - platform_tenure_months

5. **Behavioral Patterns** (4 features)
   - transaction_frequency
   - merchant_diversity
   - atm_withdrawal_frequency
   - upi_transaction_ratio

## Deployment

1. Train and evaluate model
2. Convert to TFLite: `./scripts/convert_to_tflite.sh`
3. Copy `gigcredit_v1.0.0.tflite` to `../flutter_app/assets/ml_models/`
4. Update `model_metadata.json` with performance metrics
5. Flutter app will use on-device inference

## Team Notes

**ML Engineer**: 
- Implement all TODO sections
- Focus on feature engineering quality (30 features)
- Model must be < 5MB after TFLite conversion
- Use SHAP for explainability (required by RBI guidelines)
- Test TFLite inference before deployment

**Integration with Flutter**:
- Flutter app expects 30 features as input
- Output is single float (300-900)
- Metadata JSON must match actual model
