import mlflow
from xgboost import XGBRegressor
from sklearn.metrics import mean_absolute_error, r2_score, mean_absolute_percentage_error
import os
import sys
import pickle

# Add data directory to path to allow importing preprocess
base_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.append(os.path.join(base_dir, 'data'))
from preprocess import load_and_preprocess_data

def train_and_evaluate():
    mlflow.set_experiment("real_estate_pricing")
    
    base_dir = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
    data_path = os.path.join(base_dir, 'house_prices.csv')
    model_dir = os.path.join(base_dir, 'backend', 'models')
    os.makedirs(model_dir, exist_ok=True)
    
    X_train, X_test, y_train, y_test = load_and_preprocess_data(data_path, output_dir=model_dir)
    
    with mlflow.start_run():
        params = {
            'n_estimators': 200,
            'learning_rate': 0.1,
            'max_depth': 6,
            'random_state': 42
        }
        mlflow.log_params(params)
        
        model = XGBRegressor(**params)
        model.fit(X_train, y_train)
        
        val_pred = model.predict(X_test)
        
        mae = mean_absolute_error(y_test, val_pred)
        r2 = r2_score(y_test, val_pred)
        mape = mean_absolute_percentage_error(y_test, val_pred)
        
        mlflow.log_metrics({
            'val_mae': mae,
            'val_r2': r2,
            'val_mape': mape
        })
        
        mlflow.sklearn.log_model(model, "model")
        print(f"Training complete. Validation MAE: INR {mae:,.2f}, R2: {r2:.3f}, MAPE: {mape:.2%}")
        
        with open(os.path.join(model_dir, 'production_model.pkl'), 'wb') as f:
            pickle.dump(model, f)
        print(f"Model saved to {model_dir}/production_model.pkl")

if __name__ == "__main__":
    train_and_evaluate()
