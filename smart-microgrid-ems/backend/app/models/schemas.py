from pydantic import BaseModel, Field
from typing import List, Optional

class SimulationRequest(BaseModel):
    demand_kw: float = Field(..., ge=0, le=50, description="Energy Demand in kW")
    solar_kw: float = Field(..., ge=0, le=50, description="Solar Generation in kW")
    battery_soc: float = Field(..., ge=0, le=100, description="Battery State of Charge (%)")
    grid_price: float = Field(..., ge=0, le=50, description="Grid Electricity Price (₹/kWh)")

class SimulationResponse(BaseModel):
    demand_kw: float
    solar_kw: float
    solar_to_load_kw: float
    solar_to_battery_kw: float
    battery_to_load_kw: float
    battery_power_kw: float
    battery_action: str
    battery_soc: float
    grid_power_kw: float
    total_supply_kw: float
    deficit_kw: float
    grid_price: float
    estimated_cost: float
    alternative_grid_cost: float
    cost_saved: float
    co2_saved_kg: float
    recommendation: str

class MetricItem(BaseModel):
    mae: float
    rmse: float
    r2: float
    mape: float

class PerformanceMetrics(BaseModel):
    load_model: MetricItem
    solar_model: MetricItem
    combined: MetricItem
