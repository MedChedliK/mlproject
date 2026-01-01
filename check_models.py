import joblib

# Load the models
m1 = joblib.load('models/best_classifier_model.pkl')
m2 = joblib.load('models/best_regressor_model.pkl')

print("=== Best Classifier ===")
print(f"Type: {type(m1).__name__}")
print(f"Features: {m1.n_features_in_ if hasattr(m1, 'n_features_in_') else 'N/A'}")
print(f"Classes: {getattr(m1, 'classes_', 'N/A')}")
if hasattr(m1, 'feature_names_in_'):
    print(f"Feature names: {list(m1.feature_names_in_)}")

print("\n=== Best Regressor ===")
print(f"Type: {type(m2).__name__}")
print(f"Features: {m2.n_features_in_ if hasattr(m2, 'n_features_in_') else 'N/A'}")
if hasattr(m2, 'feature_names_in_'):
    print(f"Feature names: {list(m2.feature_names_in_)}")
