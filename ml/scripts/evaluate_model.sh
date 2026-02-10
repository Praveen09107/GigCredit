#!/bin/bash
# Evaluate trained model

echo "Evaluating model..."

# Activate environment
source activate gigcredit

# Run evaluation
python -m src.models.evaluator

echo "Evaluation complete. Report saved."
