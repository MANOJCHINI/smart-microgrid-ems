def calculate_energy_allocation(demand_kw: float, solar_kw: float, battery_soc: float, grid_price: float):
    """
    Core Rule-Based Energy Management System (EMS) decision logic.
    
    Parameters:
    - demand_kw: Electricity load demand required by the microgrid (kW)
    - solar_kw: Available solar photovoltaic generation (kW)
    - battery_soc: Current Battery State of Charge (%)
    - grid_price: Electricity tariff from the main grid (₹/kWh)
    
    Returns:
    - Dict with energy allocation (solar, battery, grid), costs, CO2 saved, and AI recommendation.
    """
    MIN_SOC = 20.0  # Minimum safe battery depth of discharge
    MAX_SOC = 95.0  # Maximum safe battery charge limit
    HIGH_GRID_PRICE = 8.0  # Tariff threshold for peak grid pricing (₹/kWh)
    BATTERY_CAPACITY_KWH = 15.0  # Standard reference battery capacity in kWh

    # Initialize variables
    solar_to_load = 0.0
    solar_to_battery = 0.0
    battery_to_load = 0.0
    grid_to_load = 0.0
    excess_solar = 0.0
    
    recommendation_reasons = []

    if solar_kw >= demand_kw:
        # Case A: Solar exceeds demand completely
        solar_to_load = demand_kw
        excess_solar = solar_kw - demand_kw
        
        if battery_soc < MAX_SOC:
            # Charge battery with excess solar
            max_charge_kw = min(excess_solar, 5.0)  # Max charge rate 5 kW
            solar_to_battery = round(max_charge_kw, 2)
            battery_action = "CHARGING"
            recommendation_reasons.append(
                f"Solar generation ({solar_kw:.2f} kW) fully satisfies load demand ({demand_kw:.2f} kW)."
            )
            if solar_to_battery > 0:
                recommendation_reasons.append(
                    f"Excess solar ({solar_to_battery:.2f} kW) is routed to charge the battery (SOC: {battery_soc:.1f}%)."
                )
        else:
            battery_action = "IDLE"
            recommendation_reasons.append(
                f"Solar generation ({solar_kw:.2f} kW) covers load. Battery is fully charged ({battery_soc:.1f}%)."
            )

        grid_to_load = 0.0
    else:
        # Case B: Solar is less than demand
        solar_to_load = solar_kw
        remaining_demand = demand_kw - solar_kw
        recommendation_reasons.append(
            f"Solar generation ({solar_kw:.2f} kW) covers partial load."
        )

        # Check if battery can discharge
        if battery_soc > MIN_SOC:
            # Battery available for discharge
            max_discharge_kw = 4.0  # Max discharge rate 4 kW
            battery_to_load = min(remaining_demand, max_discharge_kw)
            remaining_demand -= battery_to_load
            battery_action = "DISCHARGING"

            if grid_price >= HIGH_GRID_PRICE:
                recommendation_reasons.append(
                    f"Grid price is high (₹{grid_price:.2f}/kWh). Prioritized battery discharge ({battery_to_load:.2f} kW)."
                )
            else:
                recommendation_reasons.append(
                    f"Discharging battery ({battery_to_load:.2f} kW) to meet load demand and minimize grid purchase."
                )
        else:
            battery_action = "IDLE"
            recommendation_reasons.append(
                f"Battery SOC is at or below safe limit ({battery_soc:.1f}% <= {MIN_SOC}%). Battery discharge restricted."
            )

        # Remaining demand satisfied by grid
        if remaining_demand > 0:
            grid_to_load = round(remaining_demand, 2)
            recommendation_reasons.append(
                f"Purchasing remaining {grid_to_load:.2f} kW from main grid."
            )
        else:
            grid_to_load = 0.0
            recommendation_reasons.append(
                "Zero grid power purchase required."
            )

    # Balance metrics
    total_supply = round(solar_to_load + battery_to_load + grid_to_load, 2)
    deficit_kw = max(0.0, round(demand_kw - total_supply, 2))
    
    # Financial metrics (hourly base)
    estimated_cost = round(grid_to_load * grid_price, 2)
    alternative_grid_cost = round(demand_kw * grid_price, 2)
    cost_saved = round(max(0.0, alternative_grid_cost - estimated_cost), 2)

    # Environmental metrics: 0.82 kg CO2 per kWh avoided grid electricity
    renewable_used = solar_to_load + battery_to_load
    co2_saved_kg = round(renewable_used * 0.82, 2)

    # Assemble summary text recommendation
    primary_rec = " ".join(recommendation_reasons)

    return {
        "demand_kw": round(demand_kw, 2),
        "solar_kw": round(solar_kw, 2),
        "solar_to_load_kw": round(solar_to_load, 2),
        "solar_to_battery_kw": round(solar_to_battery, 2),
        "battery_to_load_kw": round(battery_to_load, 2),
        "battery_power_kw": round(solar_to_battery if solar_to_battery > 0 else battery_to_load, 2),
        "battery_action": battery_action,
        "battery_soc": round(battery_soc, 1),
        "grid_power_kw": round(grid_to_load, 2),
        "total_supply_kw": total_supply,
        "deficit_kw": deficit_kw,
        "grid_price": round(grid_price, 2),
        "estimated_cost": estimated_cost,
        "alternative_grid_cost": alternative_grid_cost,
        "cost_saved": cost_saved,
        "co2_saved_kg": co2_saved_kg,
        "recommendation": primary_rec
    }
