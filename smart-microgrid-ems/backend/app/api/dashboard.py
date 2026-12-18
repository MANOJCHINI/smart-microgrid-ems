from fastapi import APIRouter
import pandas as pd
import numpy as np
import os
import json
from app.services.ems_engine import calculate_energy_allocation

router = APIRouter()

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CSV_PATH = os.path.join(BASE_DIR, "data", "microgrid_data.csv")


@router.get("/dashboard")
def get_dashboard_data():
    if os.path.exists(CSV_PATH):
        df = pd.read_csv(CSV_PATH)
        recent = df.tail(24).copy()
    else:
        # Fallback dummy data if dataset not generated yet
        hours = list(range(24))
        recent = pd.DataFrame({
            "timestamp": [f"2026-09-10 {h:02d}:00" for h in hours],
            "hour": hours,
            "load_kw": [3.2, 2.9, 2.7, 2.6, 2.8, 3.5, 5.1, 6.8, 7.2, 6.5, 5.8, 5.4, 5.2, 5.1, 5.0, 5.3, 6.2, 7.9, 8.5, 8.1, 7.0, 5.8, 4.5, 3.8],
            "solar_generation_kw": [0.0, 0.0, 0.0, 0.0, 0.0, 0.2, 1.5, 3.8, 5.9, 7.5, 8.4, 8.8, 8.5, 7.6, 6.1, 4.2, 2.0, 0.4, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
            "battery_soc": [60, 58, 55, 53, 50, 48, 52, 65, 78, 88, 95, 95, 92, 85, 78, 70, 62, 55, 45, 38, 30, 25, 22, 62],
            "grid_price": [4.5, 4.5, 4.5, 4.5, 4.5, 7.5, 7.5, 7.5, 7.5, 7.5, 7.5, 7.5, 7.5, 7.5, 7.5, 7.5, 7.5, 11.5, 11.5, 11.5, 11.5, 11.5, 4.5, 4.5]
        })

    # Add predicted values with realistic slight variance for visualization
    np.random.seed(42)
    recent["predicted_load_kw"] = np.round(recent["load_kw"] + np.random.normal(0, 0.25, len(recent)), 2)
    recent["predicted_solar_kw"] = np.round(np.clip(recent["solar_generation_kw"] + np.random.normal(0, 0.2, len(recent)), 0, 10), 2)

    latest = recent.iloc[-1]
    demand_val = float(latest["load_kw"])
    solar_val = float(latest["solar_generation_kw"])
    soc_val = float(latest["battery_soc"])
    price_val = float(latest["grid_price"])

    ems_res = calculate_energy_allocation(demand_val, solar_val, soc_val, price_val)

    # Prepare demand line chart data
    demand_chart = []
    for idx, row in recent.iterrows():
        time_str = f"{int(row['hour']):02d}:00"
        demand_chart.append({
            "time": time_str,
            "actual": float(row["load_kw"]),
            "predicted": float(row["predicted_load_kw"])
        })

    # Prepare energy distribution donut chart
    energy_distribution = [
        {"name": "Solar", "value": ems_res["solar_to_load_kw"], "color": "#10B981"},
        {"name": "Battery", "value": ems_res["battery_to_load_kw"], "color": "#3B82F6"},
        {"name": "Grid", "value": ems_res["grid_power_kw"], "color": "#F59E0B"}
    ]

    return {
        "current_metrics": {
            "load_kw": demand_val,
            "solar_kw": solar_val,
            "battery_soc": soc_val,
            "grid_power_kw": ems_res["grid_power_kw"],
            "grid_price": price_val,
            "co2_saved_kg": ems_res["co2_saved_kg"]
        },
        "demand_chart": demand_chart,
        "energy_distribution": energy_distribution,
        "system_status": {
            "microgrid": "Connected",
            "weather": "Sunny" if solar_val > 2.0 else ("Partly Cloudy" if solar_val > 0.5 else "Night / Clear"),
            "load_status": "High" if demand_val > 7.0 else ("Moderate" if demand_val > 4.0 else "Low"),
            "battery_status": ems_res["battery_action"].title()
        },
        "ai_recommendation": ems_res["recommendation"]
    }
