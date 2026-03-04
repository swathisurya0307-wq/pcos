import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score, classification_report
import joblib

def train_model():
    print("Loading dataset...")
    # Load dataset
    file_path = r"C:\Users\shahi\Downloads\archive\PCOS_data_without_infertility.xlsx"
    df = pd.read_excel(file_path, sheet_name='Full_new')

    # Selected features based on UI inputs
    # Note: We don't have Diet Preference in this dataset, so we train on what we have, 
    # and simply ignore Diet Preference during prediction (it will be used for diet plan generation only).
    
    # Feature Mapping:
    # Age -> ' Age (yrs)'
    # Weight -> 'Weight (Kg)'
    # Height -> 'Height(Cm) '
    # BMI -> 'BMI'
    # Cycle length -> 'Cycle length(days)'
    # Cycle regularity -> 'Cycle(R/I)' (2 typically means irregular, 4 regular in some datasets, let's assume raw values)
    # Pimples -> 'Pimples(Y/N)'
    # Hair growth -> 'hair growth(Y/N)'
    # Weight gain -> 'Weight gain(Y/N)'
    # Skin darkening -> 'Skin darkening (Y/N)'
    # Hair loss -> 'Hair loss(Y/N)'
    # Fast food -> 'Fast food (Y/N)'
    # Exercise -> 'Reg.Exercise(Y/N)'
    # FSH -> 'FSH(mIU/mL)'
    # LH -> 'LH(mIU/mL)'
    # Systolic BP -> 'BP _Systolic (mmHg)'
    # Diastolic BP -> 'BP _Diastolic (mmHg)'
    
    features = [
        ' Age (yrs)', 'Weight (Kg)', 'Height(Cm) ', 'BMI',
        'Cycle length(days)', 'Cycle(R/I)',
        'Pimples(Y/N)', 'hair growth(Y/N)', 'Weight gain(Y/N)',
        'Skin darkening (Y/N)', 'Hair loss(Y/N)',
        'Fast food (Y/N)', 'Reg.Exercise(Y/N)'
    ]
    
    # We will build a base model using mandatory features only, leaving clinical inputs out 
    # to avoid nulls, as they are optional for users.
    target = 'PCOS (Y/N)'
    
    # Clean column names (strip whitespace)
    df.columns = df.columns.str.strip()
    
    # Update features list to match stripped names
    features = [
        'Age (yrs)', 'Weight (Kg)', 'Height(Cm)', 'BMI',
        'Cycle length(days)', 'Cycle(R/I)',
        'Pimples(Y/N)', 'hair growth(Y/N)', 'Weight gain(Y/N)',
        'Skin darkening (Y/N)', 'Hair loss(Y/N)',
        'Fast food (Y/N)', 'Reg.Exercise(Y/N)'
    ]
    
    # Drop rows with missing target
    df = df.dropna(subset=[target])
    
    X = df[features].copy()
    y = df[target].copy()
    
    # Handle missing values by simply imputing with median
    from sklearn.impute import SimpleImputer
    imputer = SimpleImputer(strategy='median')
    X_imputed = imputer.fit_transform(X)
    
    # Split
    X_train, X_test, y_train, y_test = train_test_split(X_imputed, y, test_size=0.2, random_state=42, stratify=y)
    
    # Scale
    scaler = StandardScaler()
    X_train_scaled = scaler.fit_transform(X_train)
    X_test_scaled = scaler.transform(X_test)
    
    # Train
    print("Training Random Forest...")
    rf_model = RandomForestClassifier(n_estimators=100, random_state=42, class_weight='balanced')
    rf_model.fit(X_train_scaled, y_train)
    
    # Evaluate
    y_pred = rf_model.predict(X_test_scaled)
    acc = accuracy_score(y_test, y_pred)
    print(f"Model Accuracy: {acc * 100:.2f}%")
    print(classification_report(y_test, y_pred))
    
    # Save model artifacts
    print("Saving model to backend/rf_model.pkl ...")
    joblib.dump({
        'model': rf_model,
        'scaler': scaler,
        'imputer': imputer,
        'feature_names': features
    }, r'backend\rf_model.pkl')
    print("Done!")

if __name__ == "__main__":
    train_model()
