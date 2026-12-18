from fastapi import APIRouter, Response
import pandas as pd
import numpy as np
import os
import io

router = APIRouter()

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CSV_PATH = os.path.join(BASE_DIR, "data", "microgrid_data.csv")


@router.get("/analytics")
def get_analytics():
    days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]

    # 1. Daily Consumption Bar Chart
    daily_consumption = [
        {"day": "Mon", "solar_kwh": 42.5, "grid_kwh": 18.2, "battery_kwh": 14.1},
        {"day": "Tue", "solar_kwh": 48.0, "grid_kwh": 15.0, "battery_kwh": 16.5},
        {"day": "Wed", "solar_kwh": 39.2, "grid_kwh": 22.4, "battery_kwh": 12.8},
        {"day": "Thu", "solar_kwh": 51.4, "grid_kwh": 12.1, "battery_kwh": 18.0},
        {"day": "Fri", "solar_kwh": 46.8, "grid_kwh": 16.5, "battery_kwh": 15.2},
        {"day": "Sat", "solar_kwh": 55.0, "grid_kwh": 9.5,  "battery_kwh": 20.1},
        {"day": "Sun", "solar_kwh": 58.2, "grid_kwh": 8.0,  "battery_kwh": 21.5}
    ]

    # 2. Renewable vs Grid Donut Chart
    renewable_vs_grid = [
        {"name": "Solar Direct", "value": 341.1, "color": "#10B981"},
        {"name": "Battery Storage", "value": 118.2, "color": "#3B82F6"},
        {"name": "Main Grid", "value": 101.7, "color": "#F59E0B"}
    ]

    # 3. Energy Cost Trend Line Chart
    energy_cost_trend = [
        {"day": "Mon", "cost": 185.40, "savings": 62.10},
        {"day": "Tue", "cost": 152.00, "savings": 78.50},
        {"day": "Wed", "cost": 210.50, "savings": 45.00},
        {"day": "Thu", "cost": 128.00, "savings": 89.20},
        {"day": "Fri", "cost": 165.20, "savings": 70.40},
        {"day": "Sat", "cost": 98.50,  "savings": 110.00},
        {"day": "Sun", "cost": 85.00,  "savings": 125.80}
    ]

    # 4. Battery SOC Average Daily Trend Line Chart
    battery_soc_trend = [
        {"day": "Mon", "avg_soc": 64.2, "min_soc": 24.0, "max_soc": 92.0},
        {"day": "Tue", "avg_soc": 68.5, "min_soc": 28.0, "max_soc": 94.0},
        {"day": "Wed", "avg_soc": 59.8, "min_soc": 21.0, "max_soc": 88.0},
        {"day": "Thu", "avg_soc": 72.1, "min_soc": 30.0, "max_soc": 95.0},
        {"day": "Fri", "avg_soc": 66.4, "min_soc": 25.0, "max_soc": 91.0},
        {"day": "Sat", "avg_soc": 75.8, "min_soc": 35.0, "max_soc": 95.0},
        {"day": "Sun", "avg_soc": 79.2, "min_soc": 38.0, "max_soc": 95.0}
    ]

    # Summary metrics
    summary = {
        "total_energy_kwh": 561.0,
        "renewable_utilization": 81.9,
        "grid_dependence": 18.1,
        "total_cost_inr": 1024.60,
        "estimated_savings_inr": 581.00,
        "co2_saved_kg": 376.6
    }

    return {
        "daily_consumption": daily_consumption,
        "renewable_vs_grid": renewable_vs_grid,
        "energy_cost_trend": energy_cost_trend,
        "battery_soc_trend": battery_soc_trend,
        "summary": summary
    }


@router.get("/analytics/export")
def export_analytics_csv():
    """
    Exports CSV report without the 'timestamp' column as explicitly requested.
    """
    if os.path.exists(CSV_PATH):
        df = pd.read_csv(CSV_PATH)
        # Drop timestamp column as requested by user
        if "timestamp" in df.columns:
            df = df.drop(columns=["timestamp"])
        csv_data = df.to_csv(index=False)
    else:
        # Sample fallback without timestamp column
        csv_data = "hour,load_kw,solar_generation_kw,battery_soc,grid_price\n"
        csv_data += "0,3.2,0.00,60.0,4.50\n"
        csv_data += "6,5.1,1.50,52.0,7.50\n"
        csv_data += "12,5.4,8.80,92.0,7.50\n"
        csv_data += "18,8.5,0.40,45.0,11.50\n"

    return Response(
        content=csv_data,
        media_type="text/csv",
        headers={"Content-Disposition": "attachment; filename=smart_microgrid_report.csv"}
    )
