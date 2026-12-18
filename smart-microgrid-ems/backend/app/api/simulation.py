from fastapi import APIRouter
from app.models.schemas import SimulationRequest, SimulationResponse
from app.services.ems_engine import calculate_energy_allocation
from app.database import get_db_connection
from datetime import datetime

router = APIRouter()


@router.post("/simulation/run", response_model=SimulationResponse)
def run_simulation(req: SimulationRequest):
    res = calculate_energy_allocation(
        demand_kw=req.demand_kw,
        solar_kw=req.solar_kw,
        battery_soc=req.battery_soc,
        grid_price=req.grid_price
    )

    # Optionally log to SQLite
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        cursor.execute("""
            INSERT INTO simulation_results (timestamp, demand_kw, solar_kw, battery_soc, grid_price, solar_used, battery_used, grid_used, estimated_cost, recommendation)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        """, (
            datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
            res["demand_kw"],
            res["solar_kw"],
            res["battery_soc"],
            res["grid_price"],
            res["solar_to_load_kw"],
            res["battery_to_load_kw"],
            res["grid_power_kw"],
            res["estimated_cost"],
            res["recommendation"]
        ))
        conn.commit()
        conn.close()
    except Exception as e:
        print(f"Database logging note: {e}")

    return res


@router.get("/energy-status")
def get_energy_status():
    # Standard default baseline status
    res = calculate_energy_allocation(
        demand_kw=5.42,
        solar_kw=3.81,
        battery_soc=74.0,
        grid_price=7.40
    )
    return res
