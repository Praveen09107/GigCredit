# Feature normalizer
import numpy as np

class FeatureNormalizer:
    """Normalize features for model input"""
    
    def fit(self, features: np.ndarray):
        """Fit normalizer on training data"""
        # TODO: ML engineer implements
        pass
    
    def transform(self, features: np.ndarray) -> np.ndarray:
        """Transform features"""
        # TODO: ML engineer implements
        pass
    
    def fit_transform(self, features: np.ndarray) -> np.ndarray:
        """Fit and transform"""
        self.fit(features)
        return self.transform(features)
