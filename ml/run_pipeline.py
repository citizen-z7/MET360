import subprocess

steps = [
    ("Extracting METAR data from S3", "extract_from_s3.py"),
    ("Preprocessing data", "preprocess_data.py"),
    ("Training LSTM model", "train_lstm.py"),
    ("Running 3-hour prediction", "predict_lstm.py")
]

for description, script in steps:
    print(f"\n🚀 {description}...")
    try:
        subprocess.run(["python", script], check=True)
    except subprocess.CalledProcessError:
        print(f"❌ Failed at step: {description}")
        break
else:
    print("\n✅ Pipeline completed successfully!")
