import numpy as np
import pandas as pd
import joblib
import json
import sys
from tensorflow.keras.models import load_model
from pymongo import MongoClient
from datetime import datetime, timedelta
from sklearn.metrics import mean_squared_error, mean_absolute_error, r2_score

# Load artifacts
model = load_model("model/lstm_model.h5", compile=False)
scaler = joblib.load("scalers/normalizer.joblib")
label_encoders = joblib.load("scalers/label_encoders.joblib")

# Mongo setup
client = MongoClient("mongodb://localhost:27017")
db = client["weatherdb"]
collection = db["weather_forecasts"]

# Load latest 24-hour data (preprocessed)
df = pd.read_csv("hourly_metar_data.csv", parse_dates=["timestamp"])
df = df.sort_values("timestamp").reset_index(drop=True)
df["visib"] = df["visib"].replace("10+", 10.0).astype(float)

numerical = ["temp", "dewp", "visib", "wspd", "wdir"]
categorical = ["cover", "fltcat"]
all_features = numerical + categorical

# Get the last 24 rows for prediction
window = df.tail(24).copy()

# Fix 'VRB' in wind direction
window["wdir"] = window["wdir"].replace("VRB", 0).astype(float)

# Normalize numerical
window[numerical] = scaler.transform(window[numerical])

# Encode categorical
for col in categorical:
    window[col] = label_encoders[col].transform(window[col].astype(str))

# Prepare input for prediction
X_input = window[all_features].values.reshape(1, 24, len(all_features))

# Predict
pred = model.predict(X_input)[0]  # shape: (3, 7)

# Reverse normalization for numerical columns
numerical_idx = list(range(len(numerical)))
categorical_idx = list(range(len(numerical), 7))

inv_preds = []
forecast_temps = []
forecast_times = []
latest_time = pd.to_datetime(df["timestamp"].iloc[-1])


for i, hour in enumerate(pred):
    inv_hour = {}
    # Inverse scale
    nums = scaler.inverse_transform(hour[numerical_idx].reshape(1, -1))[0]
    for j, col in enumerate(numerical):
        inv_hour[col] = round(float(nums[j]), 2)
    # Inverse label encoding
    for j, col in enumerate(categorical):
        label = label_encoders[col].inverse_transform([int(round(hour[categorical_idx[j]]))])[0]
        inv_hour[col] = label
    inv_preds.append(inv_hour)
    forecast_temps.append(inv_hour["temp"])
    forecast_times.append((latest_time + timedelta(hours=i+1)).isoformat())

# Load actual temperatures (last 27 rows)
actual_window = df.tail(27).copy()
actual_temps = actual_window["temp"].iloc[-3:].values

# Compute metrics
rmse = round(np.sqrt(mean_squared_error(actual_temps, forecast_temps)), 2)
mae = round(mean_absolute_error(actual_temps, forecast_temps), 2)
r2 = round(r2_score(actual_temps, forecast_temps), 2)

metrics = {
    "rmse": rmse,
    "mae": mae,
    "r2": r2
}

# Store in MongoDB
airport_id = df["id"].iloc[-1]
record = {
    "timestamp": latest_time.isoformat(),
    "forecasts": {
        airport_id: inv_preds
    },
    "metrics": {
        airport_id: metrics
    }
}
collection.insert_one(record)

# Print formatted predictions
print("\n 3-Hour Forecast:")
for i, forecast in enumerate(inv_preds, 1):
    print(f"\n Hour +{i}:")
    print(f" Temperature: {forecast['temp']} °C")
    print(f" Dew Point: {forecast['dewp']} °C")
    print(f" Visibility: {forecast['visib']} km")
    print(f" Cloud Cover: {forecast['cover']}")
    print(f" Wind Direction: {forecast['wdir']}°")
    print(f" Wind Speed: {forecast['wspd']} knots")
    print(f" Weather Condition: {forecast['fltcat']}")

print(f"\n Forecast saved to MongoDB for {airport_id}.")
print(f" Metrics — RMSE: {rmse}, MAE: {mae}, R²: {r2}")

# Output forecasts + metrics for Node.js
output = {
    "forecasts": {
        airport_id: inv_preds
    },
    "metrics": {
        airport_id: metrics
    }
}

# Print ONLY JSON to stdout
sys.stdout.write(json.dumps(output))
sys.stdout.flush()