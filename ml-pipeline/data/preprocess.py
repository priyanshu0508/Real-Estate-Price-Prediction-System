import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler, OneHotEncoder
from sklearn.compose import ColumnTransformer
import os
import joblib

def load_and_preprocess_data(filepath, output_dir='models'):
    print(f"Loading data from {filepath}...")
    df = pd.read_csv(filepath)
    
    # Target and Features
    X = df.drop(columns=['Price', 'Property_ID'])
    y = df['Price']
    
    # Categorical vs Numerical
    categorical_cols = ['Location', 'Property_Type']
    numerical_cols = ['Area', 'Bedrooms', 'Bathrooms', 'Age']
    
    # Preprocessor
    preprocessor = ColumnTransformer(
        transformers=[
            ('num', StandardScaler(), numerical_cols),
            ('cat', OneHotEncoder(handle_unknown='ignore'), categorical_cols)
        ]
    )
    
    X_train = X.copy()
    X_test = X.copy() # We will split later, wait I should split first.
    
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
    
    X_train_preprocessed = preprocessor.fit_transform(X_train)
    X_test_preprocessed = preprocessor.transform(X_test)
    
    os.makedirs(output_dir, exist_ok=True)
    joblib.dump(preprocessor, os.path.join(output_dir, 'preprocessor.pkl'))
    
    print("Preprocessing complete. Scaler saved.")
    return X_train_preprocessed, X_test_preprocessed, y_train, y_test

if __name__ == "__main__":
    base_dir = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
    data_path = os.path.join(base_dir, 'house_prices.csv')
    model_dir = os.path.join(base_dir, 'backend', 'models')
    load_and_preprocess_data(data_path, output_dir=model_dir)
