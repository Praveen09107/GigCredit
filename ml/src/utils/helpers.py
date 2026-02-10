# ML utilities
import numpy as np
import logging

def setup_logger(name: str) -> logging.Logger:
    """Setup logger for ML scripts"""
    logger = logging.getLogger(name)
    # TODO: Configure logging
    return logger

def seed_everything(seed: int = 42):
    """Set random seeds for reproducibility"""
    np.random.seed(seed)
    # TODO: Set TF/PyTorch seeds if used
    pass
