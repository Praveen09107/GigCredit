#!/bin/bash
# Convert model to TFLite for mobile deployment

echo "Converting model to TFLite..."

# Activate environment
source activate gigcredit

# Convert
python -m src.conversion.tflite_converter \
  --input models/production/gigcredit_v1.0.0.h5 \
  --output models/production/gigcredit_v1.0.0.tflite \
  --quantize

echo "Conversion complete. Copy to flutter_app/assets/ml_models/"
