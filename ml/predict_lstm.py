import os
import sys
import json
import numpy as np
import pandas as pd
import joblib
from datetime import datetime
from pymongo import MongoClient
from tensorflow.keras.models import load_model
from sklearn.metrics import mean_squared_error, mean_absolute_error, r2_score

# Validate input
if len(sys.argv) < 2:
    sys.exit("❌ Missing input JSON path")

input_json_path = sys.argv[1]
if not os.path.exists(input_json_path):
    sys.exit(f"❌ File not found: {input_json_path}")

with open(input_json_path, "r") as f:
    airport_series = json.load(f)

# Load model & scalers
model = load_model(os.path.join(os.path.dirname(__file__), "model", "lstm_model.h5"), compile=False)
scaler = joblib.load("scalers/normalizer.joblib")
label_encoders = joblib.load("scalers/label_encoders.joblib")

# Connect MongoDB
client = MongoClient("mongodb://localhost:27017")
db = client["weatherdb"]
collection = db["weather_forecasts"]

# Config
numerical = ["temp", "dewp", "visib", "wspd", "wdir"]
categorical = ["cover", "fltcat"]
all_features = numerical + categorical
forecast_hours = 24

# Storage
forecasts = {}
metrics = {}
latest_timestamp = None

for airport_id, records in airport_series.items():
    airport_id = airport_id.upper()  # ✅ Ensure consistency

    if len(records) < 27:
        continue

    df = pd.DataFrame(records)
    df["timestamp"] = pd.to_datetime(df["timestamp"])
    df["visib"] = df["visib"].replace("10+", 10.0).astype(float)
    df["wdir"] = df["wdir"].replace("VRB", 0).astype(float)
    df = df.sort_values("timestamp").reset_index(drop=True)

    input_window = df.iloc[-27:-3].copy()
    actual_window = df.iloc[-3:].copy()
    latest_timestamp = df["timestamp"].iloc[-4]

    # Normalize numerical
    input_window[numerical] = scaler.transform(input_window[numerical])

    # Encode categorical
    skip_airport = False
    for col in categorical:
        classes = label_encoders[col].classes_
        mapping = {k: i for i, k in enumerate(classes)}

        def safe_encode(val):
            return mapping.get(val, mapping.get("UNK", -1))

        input_window[col] = input_window[col].astype(str).map(safe_encode)

        if (input_window[col] == -1).any():
            print(f"⚠️ Skipping {airport_id} due to unknown category in {col}")
            skip_airport = True
            break

    if skip_airport:
        continue

    # Ensure float for model input
    try:
        input_window = input_window[all_features].astype(float)
    except:
        continue

    X_input = input_window.values.reshape(1, 24, len(all_features))

    try:
        pred = model.predict(X_input)[0]
    except Exception as e:
        print(f"❌ Model prediction failed for {airport_id}: {e}")
        continue

    # Inverse transform & build forecast
    inv_preds = []
    forecast_temps = []

    for i, hour in enumerate(pred):
        inv_hour = {}

        # Split prediction into numerical and categorical
        num_values = hour[:len(numerical)]
        cat_values = hour[len(numerical):]

        try:
            num_values = scaler.inverse_transform(num_values.reshape(1, -1))[0]
        except Exception as e:
            print(f"❌ Inverse transform error for {airport_id}: {e}")
            continue

        for j, col in enumerate(numerical):
            inv_hour[col] = round(float(num_values[j]), 2)

        for j, col in enumerate(categorical):
            try:
                label = label_encoders[col].inverse_transform([int(round(cat_values[j]))])[0]
                inv_hour[col] = label
            except Exception:
                inv_hour[col] = "UNK"

        inv_hour["hour"] = i + 1
        inv_preds.append(inv_hour)
        forecast_temps.append(inv_hour["temp"])

    # Evaluate metrics on last 3 hours only
    actual_temps = actual_window["temp"].values[:3]
    forecast_eval = forecast_temps[:3]

    try:
        rmse = round(np.sqrt(mean_squared_error(actual_temps, forecast_eval)), 2)
        mae = round(mean_absolute_error(actual_temps, forecast_eval), 2)
        r2 = round(r2_score(actual_temps, forecast_eval), 2)
    except Exception:
        rmse, mae, r2 = None, None, None

    forecasts[airport_id] = inv_preds
    metrics[airport_id] = {"rmse": rmse, "mae": mae, "r2": r2}

# Save to MongoDB
if forecasts:
    collection.insert_one({
        "timestamp": latest_timestamp,
        "forecasts": forecasts,
        "metrics": metrics
    })
    print(f"✅ Saved forecasts for {len(forecasts)} airports at {latest_timestamp}")
else:
    print("⚠️ No valid forecasts to save.")
