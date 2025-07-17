import numpy as np
import tensorflow as tf
from tensorflow.keras.models import Sequential
from tensorflow.keras.layers import LSTM, Dense, TimeDistributed
from tensorflow.keras.callbacks import EarlyStopping
from sklearn.model_selection import train_test_split
from sklearn.metrics import mean_squared_error, mean_absolute_error, r2_score
import os

# 🔧 Safety config
np.set_printoptions(suppress=True)
tf.keras.backend.clear_session()

# ✅ Load data
X = np.load("X.npy")  # shape: (samples, 24, 7)
y = np.load("y.npy")  # shape: (samples, 24, 7) ← ✅ FIXED from 3 to 24

print(f"📦 X shape: {X.shape}, y shape: {y.shape}")
print("🔍 Checking for NaNs/Infs...")

def check_data(name, arr):
    print(f"{name}:")
    print("  NaNs:", np.isnan(arr).any())
    print("  Infs:", np.isinf(arr).any())
    print("  Min:", np.min(arr))
    print("  Max:", np.max(arr))
    print("  Sample:", arr[0, 0])

check_data("X", X)
check_data("y", y)

# ✅ Replace NaNs/Infs if any
X = np.nan_to_num(X, nan=0.0, posinf=0.0, neginf=0.0)
y = np.nan_to_num(y, nan=0.0, posinf=0.0, neginf=0.0)

# ✅ Train-test split
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.1, shuffle=False)

# ✅ Build LSTM model for 24-hour prediction
model = Sequential([
    LSTM(64, return_sequences=True, input_shape=(24, X.shape[2])),
    LSTM(64, return_sequences=True),
    TimeDistributed(Dense(y.shape[2]))  # Output shape: (24, 7)
])

# ✅ Optimizer with gradient clipping
optimizer = tf.keras.optimizers.Adam(learning_rate=0.001, clipvalue=1.0)

model.compile(optimizer=optimizer, loss='mse', metrics=['mae'])
model.summary()

# ✅ Early stopping
es = EarlyStopping(monitor='val_loss', patience=5, restore_best_weights=True)

# ✅ Train model
history = model.fit(
    X_train, y_train,
    epochs=50,
    batch_size=32,
    validation_split=0.1,
    callbacks=[es],
    verbose=1
)

# ✅ Evaluate
y_pred = model.predict(X_test)
y_true_flat = y_test.reshape(len(y_test), -1)
y_pred_flat = y_pred.reshape(len(y_pred), -1)

mse = mean_squared_error(y_true_flat, y_pred_flat)
mae = mean_absolute_error(y_true_flat, y_pred_flat)
r2 = r2_score(y_true_flat, y_pred_flat)

print("\n📊 Evaluation Metrics:")
print(f"✅ MSE: {round(mse, 2)}")
print(f"✅ MAE: {round(mae, 2)}")
print(f"✅ R²:  {round(r2, 2)}")

# ✅ Save model
os.makedirs("model", exist_ok=True)
model.save("model/lstm_model.h5")
print("✅ Model saved to model/lstm_model.h5")
