#!/bin/bash
# Train the credit scoring model

echo "Starting model training..."

# Activate environment
source activate gigcredit

# Run training
python -m src.models.trainer

echo "Training complete. Model saved to models/checkpoints/"
