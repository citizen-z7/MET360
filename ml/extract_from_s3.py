import os
import boto3
import pandas as pd
import json
from dotenv import load_dotenv
from tqdm import tqdm

# 🔧 Load .env from backend directory
env_path = os.path.join(os.path.dirname(__file__), "..", "backend", ".env")
load_dotenv(dotenv_path=env_path)

s3 = boto3.client('s3',
                  aws_access_key_id=os.getenv('AWS_ACCESS_KEY_ID'),
                  aws_secret_access_key=os.getenv('AWS_SECRET_ACCESS_KEY'))

BUCKET = os.getenv('S3_BUCKET')
FOLDER = 'metar_data/'

# Local cache
CSV_OUT = "hourly_metar_data.csv"
PROCESSED_IDS_FILE = "processed_s3_files.txt"

# Load already processed files
processed_files = set()
if os.path.exists(PROCESSED_IDS_FILE):
    with open(PROCESSED_IDS_FILE, "r") as f:
        processed_files = set(f.read().splitlines())

def save_processed_file(fname):
    with open(PROCESSED_IDS_FILE, "a") as f:
        f.write(fname + "\n")

def extract_all_metar():
    print("📦 Fetching METAR files from S3...")
    paginator = s3.get_paginator('list_objects_v2')
    pages = paginator.paginate(Bucket=BUCKET, Prefix=FOLDER)

    all_records = []

    for page in pages:
        for obj in tqdm(page.get('Contents', [])):
            key = obj['Key']
            if not key.endswith(".json") or key in processed_files:
                continue

            data = s3.get_object(Bucket=BUCKET, Key=key)
            content = data['Body'].read().decode('utf-8')
            parsed = json.loads(content)

            features = parsed.get("features", [])
            for f in features:
                props = f.get("properties", {})
                props["timestamp"] = props.get("obsTime")
                all_records.append(props)

            save_processed_file(key)

    if not all_records:
        print("✅ No new METAR files found.")
        return

    df_new = pd.DataFrame(all_records)
    if os.path.exists(CSV_OUT):
        df_existing = pd.read_csv(CSV_OUT)
        df = pd.concat([df_existing, df_new]).drop_duplicates(subset=["timestamp", "id"])
    else:
        df = df_new

    df = df.sort_values(by="timestamp")
    df.to_csv(CSV_OUT, index=False)
    print(f"✅ Saved combined data to {CSV_OUT} ({len(df)} rows)")

if __name__ == "__main__":
    extract_all_metar()
