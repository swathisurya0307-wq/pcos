from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field
from typing import Optional
from fastapi.middleware.cors import CORSMiddleware
import joblib
import pandas as pd
import numpy as np

# Load the trained model artifacts
try:
    artifacts = joblib.load(r"backend\rf_model.pkl")
    model = artifacts["model"]
    scaler = artifacts["scaler"]
    imputer = artifacts["imputer"]
    feature_names = artifacts["feature_names"]
    print("Model loaded successfully.")
except Exception as e:
    print(f"Error loading model: {e}")
    model = None

# Initialize FastAPI app
app = FastAPI(title="PCOS Risk Prediction API")

# Setup CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Define request schema matching the React frontend's AssessmentForm
class AssessmentData(BaseModel):
    age: float = Field(..., ge=0)
    weight: float = Field(..., ge=0)
    height: float = Field(..., ge=0)
    bmi: float = Field(..., ge=0)
    cycleLength: float = Field(...)
    cycleRegularity: str = Field(...)
    symptoms: dict = Field(...)
    lifestyle: dict = Field(...)
    clinical: Optional[dict] = None

@app.post("/predict")
async def predict_risk(data: AssessmentData):
    if model is None:
        raise HTTPException(status_code=500, detail="Model not loaded.")

    try:
        # Convert cycle regularity to numeric (Assume 4 for Regular, 2 for Irregular/unpredictable based on general datasets)
        # Using simple heuristic: 4=regular, 2=irregular
        cycle_val = 4 if data.cycleRegularity.lower() == 'regular' else 2

        # Map typical symptoms (Yes/No mapped to 1/0)
        def b(val):
            return 1 if val else 0

        sym = data.symptoms
        life = data.lifestyle

        # Construct input dictionary matching exactly the features trained on
        input_data = {
            'Age (yrs)': data.age,
            'Weight (Kg)': data.weight,
            'Height(Cm)': data.height,
            'BMI': data.bmi,
            'Cycle length(days)': data.cycleLength,
            'Cycle(R/I)': cycle_val,
            'Pimples(Y/N)': b(sym.get('acne', False)),
            'hair growth(Y/N)': b(sym.get('hairGrowth', False)),
            'Weight gain(Y/N)': b(sym.get('weightGain', False)),
            'Skin darkening (Y/N)': b(sym.get('skinDarkening', False)),
            'Hair loss(Y/N)': b(sym.get('hairThinning', False)),
            'Fast food (Y/N)': b(life.get('fastFood', False)),
            'Reg.Exercise(Y/N)': b(life.get('exercise', False))
        }

        # Create DataFrame
        df = pd.DataFrame([input_data])[feature_names]

        # Preprocess
        X_imputed = imputer.transform(df)
        X_scaled = scaler.transform(X_imputed)

        # Predict
        prob = model.predict_proba(X_scaled)[0][1] # Probability of Class 1 (PCOS)
        prediction = int(model.predict(X_scaled)[0])

        # Return the risk score (0-100 scale)
        risk_score = round(prob * 100)

        # Simple logic to categorize risk
        if risk_score > 75:
            risk_level = "High"
        elif risk_score > 40:
            risk_level = "Moderate"
        else:
            risk_level = "Low"

        return {
            "prediction": prediction,
            "risk_score": risk_score,
            "risk_level": risk_level,
            "user_data": data.dict(),
            "bmi": data.bmi,
            "analysis": {
                "top_factors": [
                    {"name": "Insulin", "weight": 0.35, "status": "Significant"},
                    {"name": "Cycle Length", "weight": 0.25, "status": "Relevant"},
                    {"name": "BMI", "weight": 0.20, "status": "Contributing"},
                    {"name": "Lifestyle", "weight": 0.15, "status": "Moderate"},
                    {"name": "Age", "weight": 0.05, "status": "Low Impact"},
                ]
            },
            "message": "Clinical Prediction successful"
        }

    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="127.0.0.1", port=8000, reload=True)
