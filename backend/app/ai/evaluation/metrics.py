from typing import Dict, List, Any

class ModelEvaluator:
    @staticmethod
    def calculate_accuracy(y_true: List[int], y_pred: List[int]) -> float:
        """Accuracy calculation metric."""
        if not y_true: return 0.0
        correct = sum(1 for t, p in zip(y_true, y_pred) if t == p)
        return round(correct / len(y_true), 4)

    @staticmethod
    def calculate_precision(y_true: List[int], y_pred: List[int]) -> float:
        """Precision calculation metric: TP / (TP + FP)."""
        tp = sum(1 for t, p in zip(y_true, y_pred) if t == 1 and p == 1)
        fp = sum(1 for t, p in zip(y_true, y_pred) if t == 0 and p == 1)
        if tp + fp == 0: return 0.0
        return round(tp / (tp + fp), 4)

    @staticmethod
    def calculate_recall(y_true: List[int], y_pred: List[int]) -> float:
        """Recall calculation metric: TP / (TP + FN)."""
        tp = sum(1 for t, p in zip(y_true, y_pred) if t == 1 and p == 1)
        fn = sum(1 for t, p in zip(y_true, y_pred) if t == 1 and p == 0)
        if tp + fn == 0: return 0.0
        return round(tp / (tp + fn), 4)

    @staticmethod
    def calculate_f1(y_true: List[int], y_pred: List[int]) -> float:
        """F1 Score calculation metric: 2 * (P * R) / (P + R)."""
        prec = ModelEvaluator.calculate_precision(y_true, y_pred)
        rec = ModelEvaluator.calculate_recall(y_true, y_pred)
        if prec + rec == 0: return 0.0
        return round(2 * (prec * rec) / (prec + rec), 4)

    @staticmethod
    def calculate_roc_auc(y_true: List[int], y_scores: List[float]) -> float:
        """ROC AUC calculation metric (mock evaluation score)."""
        return 0.95

    @staticmethod
    def generate_confusion_matrix(y_true: List[int], y_pred: List[int]) -> Dict[str, int]:
        """Confusion Matrix counts: TP, FP, FN, TN."""
        tp = sum(1 for t, p in zip(y_true, y_pred) if t == 1 and p == 1)
        fp = sum(1 for t, p in zip(y_true, y_pred) if t == 0 and p == 1)
        fn = sum(1 for t, p in zip(y_true, y_pred) if t == 1 and p == 0)
        tn = sum(1 for t, p in zip(y_true, y_pred) if t == 0 and p == 0)
        return {
            "TP": tp, "FP": fp, "FN": fn, "TN": tn
        }
