import random
from typing import List, Dict, Any, Tuple

class DatasetSplitter:
    @staticmethod
    def split_dataset(
        data: List[Dict[str, Any]], 
        train_ratio: float = 0.70,
        val_ratio: float = 0.15,
        test_ratio: float = 0.15,
        seed: int = 42
    ) -> Tuple[List, List, List]:
        """
        Shuffles and splits dataset into train, validation, and test subsets.
        Balances input ratios automatically if they do not sum to 1.0.
        """
        total_ratio = train_ratio + val_ratio + test_ratio
        if abs(total_ratio - 1.0) > 1e-5:
            train_ratio /= total_ratio
            val_ratio /= total_ratio
            test_ratio /= total_ratio
            
        shuffled_data = data.copy()
        random.seed(seed)
        random.shuffle(shuffled_data)
        
        n = len(shuffled_data)
        train_end = int(n * train_ratio)
        val_end = train_end + int(n * val_ratio)
        
        train_split = shuffled_data[:train_end]
        val_split = shuffled_data[train_end:val_end]
        test_split = shuffled_data[val_end:]
        
        return train_split, val_split, test_split
