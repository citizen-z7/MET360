import subprocess
import os

print("\n🚀 Starting Forecast Trainer Pipeline...")

# Step 1: Extract latest S3 data
print("\n🔄 [1/4] Extracting latest hourly METAR data from S3...")
extract = subprocess.run(["python", "extract_from_s3.py"])
if extract.returncode != 0:
    print("❌ Failed to extract from S3")
    exit(1)

# Step 2: Preprocess data
print("\n🧪 [2/4] Preprocessing data for LSTM...")
preprocess = subprocess.run(["python", "preprocess_data.py"])
if preprocess.returncode != 0:
    print("❌ Failed to preprocess data")
    exit(1)

# Step 3: Train model
print("\n🧠 [3/4] Training LSTM model...")
train = subprocess.run(["python", "train_lstm_model.py"])
if train.returncode != 0:
    print("❌ Failed to train model")
    exit(1)

# Step 4: Predict and store forecast
print("\n📡 [4/4] Running 3-hour prediction...")
predict = subprocess.run(["python", "predict_lstm.py"])
if predict.returncode != 0:
    print("❌ Failed to generate forecast")
    exit(1)

print("\n✅ Forecast pipeline completed successfully.")
