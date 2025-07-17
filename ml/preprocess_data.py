import pandas as pd
import numpy as np
import joblib
from sklearn.preprocessing import MinMaxScaler, LabelEncoder
import os

# Create scalers/ directory if not exists
os.makedirs("scalers", exist_ok=True)

# Load raw METAR data
raw_df = pd.read_csv("hourly_metar_data.csv", parse_dates=["timestamp"])

# Clean visibility: convert "10+" to 10.0
raw_df["visib"] = raw_df["visib"].replace("10+", 10.0).astype(float)

# Fix 'VRB' in wind direction
raw_df["wdir"] = raw_df["wdir"].replace("VRB", 0).astype(float)

# Sort by time
raw_df = raw_df.sort_values("timestamp").reset_index(drop=True)

# Define features
numerical = ["temp", "dewp", "visib", "wspd", "wdir"]
categorical = ["cover", "fltcat"]
all_features = numerical + categorical
target_features = all_features  # Predict all same features

df = raw_df[all_features + ["timestamp"]].copy()

# --- Normalize numerical features ---
scaler = MinMaxScaler()
df[numerical] = scaler.fit_transform(df[numerical])
joblib.dump(scaler, "scalers/normalizer.joblib")

# --- Encode categoricals ---
label_encoders = {}
for col in categorical:
    df[col] = df[col].astype(str)
    classes = df[col].unique().tolist()
    if "UNK" not in classes:
        classes.append("UNK")
    le = LabelEncoder()
    le.fit(classes)
    df[col] = df[col].apply(lambda x: x if x in le.classes_ else "UNK")
    df[col] = le.transform(df[col])
    label_encoders[col] = le

joblib.dump(label_encoders, "scalers/label_encoders.joblib")

# --- Create sequences ---
X, y = [], []
input_window = 24
forecast_horizon = 24

for i in range(len(df) - input_window - forecast_horizon + 1):
    X.append(df[all_features].iloc[i : i + input_window].values)
    y.append(df[target_features].iloc[i + input_window : i + input_window + forecast_horizon].values)

X = np.array(X)
y = np.array(y)

print(f"✅ Generated {X.shape[0]} samples with 24-hour targets")
np.save("X.npy", X)
np.save("y.npy", y)
print("✅ Saved: X.npy, y.npy, normalizer.joblib, label_encoders.joblib")
