import os
import json
import numpy as np
import pandas as pd
from datetime import datetime, timedelta
from sklearn.ensemble import RandomForestRegressor
from sklearn.model_selection import train_test_split
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score
import joblib

# Paths
BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA_DIR = os.path.join(BASE_DIR, "data")
ML_DIR = os.path.dirname(os.path.abspath(__file__))

os.makedirs(DATA_DIR, exist_ok=True)
os.makedirs(ML_DIR, exist_ok=True)

CSV_PATH = os.path.join(DATA_DIR, "microgrid_data.csv")
LOAD_MODEL_PATH = os.path.join(ML_DIR, "load_predict.joblib")
SOLAR_MODEL_PATH = os.path.join(ML_DIR, "solar_predict.joblib")
METRICS_PATH = os.path.join(ML_DIR, "metrics.json")


def generate_synthetic_dataset(days=30):
    """
    Generates realistic hourly microgrid energy data over specified days.
    Includes diurnal solar generation, typical residential/commercial load profiles,
    temperature fluctuations, cloud cover impact, and peak/off-peak grid pricing.
    """
    np.random.seed(42)
    start_date = datetime(2026, 1, 1, 0, 0)
    records = []

    current_load = 4.0
    current_solar = 0.0

    for i in range(days * 24):
        dt = start_date + timedelta(hours=i)
        hour = dt.hour
        day_of_week = dt.weekday()

        # Temperature simulation (°C): minimum around 5 AM (22°C), peak around 2 PM (36°C)
        temp_base = 28 + 7 * np.sin((hour - 9) * np.pi / 12)
        temp_noise = np.random.normal(0, 1.2)
        temperature = round(float(np.clip(temp_base + temp_noise, 18.0, 42.0)), 2)

        # Cloud cover percentage (0-100%)
        cloud_cover = round(float(np.clip(np.random.beta(2, 5) * 100, 0, 90)), 1)

        # Solar Irradiance (W/m²): Zero between 7 PM and 6 AM, peak at solar noon
        if 6 <= hour <= 18:
            sun_angle = np.sin((hour - 6) * np.pi / 12)
            raw_irradiance = 950 * sun_angle
            cloud_factor = 1.0 - (cloud_cover / 100.0) * 0.75
            solar_irradiance = round(float(np.clip(raw_irradiance * cloud_factor + np.random.normal(0, 25), 0, 1000)), 2)
        else:
            solar_irradiance = 0.0

        # Solar Generation (kW): Max peak ~9.5 kW
        solar_gen = round(float((solar_irradiance / 1000.0) * 9.5 * (1 - 0.003 * (temperature - 25))), 2)
        solar_gen = max(0.0, solar_gen)

        # Electrical Load (kW): Base load + morning peak + evening peak + temperature cooling load
        base_load = 2.5
        morning_peak = 3.0 * np.exp(-((hour - 8) ** 2) / 4)
        evening_peak = 4.5 * np.exp(-((hour - 20) ** 2) / 6)
        weekend_factor = 1.15 if day_of_week in [5, 6] else 1.0
        temp_cooling = max(0.0, (temperature - 30.0) * 0.25)
        
        load_val = (base_load + morning_peak + evening_peak + temp_cooling) * weekend_factor + np.random.normal(0, 0.4)
        load_kw = round(float(np.clip(load_val, 1.5, 12.0)), 2)

        # Grid electricity price (₹/kWh): Peak (18-22) ₹11.5, Off-peak (23-05) ₹4.5, Normal ₹7.5
        if 18 <= hour <= 22:
            grid_price = round(float(11.5 + np.random.uniform(-0.5, 0.8)), 2)
        elif hour >= 23 or hour <= 5:
            grid_price = round(float(4.5 + np.random.uniform(-0.3, 0.5)), 2)
        else:
            grid_price = round(float(7.5 + np.random.uniform(-0.4, 0.6)), 2)

        # Battery state of charge (%)
        battery_soc = round(float(np.clip(50 + 35 * np.sin((hour - 12) * np.pi / 12) + np.random.normal(0, 5), 15, 95)), 1)

        # Humidity (%)
        humidity = round(float(np.clip(75 - (temperature - 20) * 1.8 + np.random.normal(0, 3), 30, 90)), 1)

        records.append({
            "timestamp": dt.strftime("%Y-%m-%d %H:%M:%S"),
            "hour": hour,
            "day_of_week": day_of_week,
            "temperature": temperature,
            "humidity": humidity,
            "solar_irradiance": solar_irradiance,
            "cloud_cover": cloud_cover,
            "solar_generation_kw": solar_gen,
            "load_kw": load_kw,
            "battery_soc": battery_soc,
            "grid_price": grid_price
        })

    df = pd.DataFrame(records)
    # Add lag features for training
    df["previous_load"] = df["load_kw"].shift(1).fillna(df["load_kw"])
    df["previous_2_hour_load"] = df["load_kw"].shift(2).fillna(df["load_kw"])
    
    df["previous_solar_generation"] = df["solar_generation_kw"].shift(1).fillna(df["solar_generation_kw"])

    df.to_csv(CSV_PATH, index=False)
    print(f"Dataset generated with {len(df)} rows saved to {CSV_PATH}")
    return df


def calculate_mape(y_true, y_pred):
    y_true, y_pred = np.array(y_true), np.array(y_pred)
    non_zero = y_true != 0
    if not np.any(non_zero):
        return 0.0
    return float(np.mean(np.abs((y_true[non_zero] - y_pred[non_zero]) / y_true[non_zero])) * 100)


def train_and_save_models():
    if not os.path.exists(CSV_PATH):
        df = generate_synthetic_dataset()
    else:
        df = pd.read_csv(CSV_PATH)
        if "previous_load" not in df.columns:
            df["previous_load"] = df["load_kw"].shift(1).fillna(df["load_kw"])
            df["previous_2_hour_load"] = df["load_kw"].shift(2).fillna(df["load_kw"])
            df["previous_solar_generation"] = df["solar_generation_kw"].shift(1).fillna(df["solar_generation_kw"])

    # 1. Train Load Prediction Model
    load_features = ["hour", "day_of_week", "temperature", "previous_load", "previous_2_hour_load", "solar_generation_kw"]
    X_load = df[load_features]
    y_load = df["load_kw"]

    X_train_l, X_test_l, y_train_l, y_test_l = train_test_split(X_load, y_load, test_size=0.2, random_state=42)

    load_model = RandomForestRegressor(n_estimators=100, max_depth=12, random_state=42)
    load_model.fit(X_train_l, y_train_l)
    y_pred_l = load_model.predict(X_test_l)

    mae_load = round(float(mean_absolute_error(y_test_l, y_pred_l)), 3)
    rmse_load = round(float(np.sqrt(mean_squared_error(y_test_l, y_pred_l))), 3)
    r2_load = round(float(r2_score(y_test_l, y_pred_l)), 3)
    mape_load = round(calculate_mape(y_test_l, y_pred_l), 2)

    joblib.dump(load_model, LOAD_MODEL_PATH)
    print(f"Load model trained. R2: {r2_load}, MAE: {mae_load} kW")

    # 2. Train Solar Generation Prediction Model
    solar_features = ["hour", "temperature", "solar_irradiance", "cloud_cover", "previous_solar_generation"]
    X_solar = df[solar_features]
    y_solar = df["solar_generation_kw"]

    X_train_s, X_test_s, y_train_s, y_test_s = train_test_split(X_solar, y_solar, test_size=0.2, random_state=42)

    solar_model = RandomForestRegressor(n_estimators=100, max_depth=12, random_state=42)
    solar_model.fit(X_train_s, y_train_s)
    y_pred_s = solar_model.predict(X_test_s)

    mae_solar = round(float(mean_absolute_error(y_test_s, y_pred_s)), 3)
    rmse_solar = round(float(np.sqrt(mean_squared_error(y_test_s, y_pred_s))), 3)
    r2_solar = round(float(r2_score(y_test_s, y_pred_s)), 3)
    mape_solar = round(calculate_mape(y_test_s, y_pred_s), 2)

    joblib.dump(solar_model, SOLAR_MODEL_PATH)
    print(f"Solar model trained. R2: {r2_solar}, MAE: {mae_solar} kW")

    # Save aggregated metrics for presentation
    metrics = {
        "load_model": {
            "mae": mae_load,
            "rmse": rmse_load,
            "r2": r2_load,
            "mape": mape_load
        },
        "solar_model": {
            "mae": mae_solar,
            "rmse": rmse_solar,
            "r2": r2_solar,
            "mape": mape_solar
        },
        "combined": {
            "mae": round((mae_load + mae_solar) / 2, 2),
            "rmse": round((rmse_load + rmse_solar) / 2, 2),
            "r2": round((r2_load + r2_solar) / 2, 2),
            "mape": round((mape_load + mape_solar) / 2, 2)
        }
    }

    with open(METRICS_PATH, "w") as f:
        json.dump(metrics, f, indent=2)

    print(f"Metrics written to {METRICS_PATH}")


if __name__ == "__main__":
    df = generate_synthetic_dataset()
    train_and_save_models()
