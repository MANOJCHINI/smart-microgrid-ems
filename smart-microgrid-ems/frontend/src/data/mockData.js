export const mockDashboardData = {
  current_metrics: {
    load_kw: 5.42,
    solar_kw: 3.81,
    battery_soc: 74,
    grid_power_kw: 1.61,
    grid_price: 7.40,
    co2_saved_kg: 4.32
  },
  demand_chart: [
    { time: "00:00", actual: 3.2, predicted: 3.1 },
    { time: "02:00", actual: 2.7, predicted: 2.8 },
    { time: "04:00", actual: 2.8, predicted: 2.7 },
    { time: "06:00", actual: 5.1, predicted: 4.9 },
    { time: "08:00", actual: 7.2, predicted: 7.0 },
    { time: "10:00", actual: 5.8, predicted: 6.1 },
    { time: "12:00", actual: 5.4, predicted: 5.5 },
    { time: "14:00", actual: 5.0, predicted: 5.2 },
    { time: "16:00", actual: 6.2, predicted: 6.0 },
    { time: "18:00", actual: 8.5, predicted: 8.3 },
    { time: "20:00", actual: 7.0, predicted: 7.2 },
    { time: "22:00", actual: 4.5, predicted: 4.6 }
  ],
  energy_distribution: [
    { name: "Solar", value: 3.81, color: "#10B981" },
    { name: "Battery", value: 1.80, color: "#3B82F6" },
    { name: "Grid", value: 1.61, color: "#F59E0B" }
  ],
  system_status: {
    microgrid: "Connected",
    weather: "Sunny",
    load_status: "Moderate",
    battery_status: "Discharging"
  },
  ai_recommendation: "Use available solar energy and discharge 1.80 kW from the battery. Avoid unnecessary grid purchase."
};

export const mockPredictionsData = {
  load_forecast: [
    { time: "00:00", actual_load: 3.2, predicted_load: 3.1 },
    { time: "03:00", actual_load: 2.6, predicted_load: 2.7 },
    { time: "06:00", actual_load: 5.1, predicted_load: 4.9 },
    { time: "09:00", actual_load: 6.5, predicted_load: 6.8 },
    { time: "12:00", actual_load: 5.4, predicted_load: 5.5 },
    { time: "15:00", actual_load: 5.0, predicted_load: 5.2 },
    { time: "18:00", actual_load: 8.5, predicted_load: 8.3 },
    { time: "21:00", actual_load: 5.8, predicted_load: 5.9 }
  ],
  solar_forecast: [
    { time: "00:00", actual_solar: 0.0, predicted_solar: 0.0 },
    { time: "06:00", actual_solar: 0.2, predicted_solar: 0.3 },
    { time: "09:00", actual_solar: 5.9, predicted_solar: 5.7 },
    { time: "12:00", actual_solar: 8.8, predicted_solar: 8.5 },
    { time: "15:00", actual_solar: 6.1, predicted_solar: 6.3 },
    { time: "18:00", actual_solar: 0.4, predicted_solar: 0.5 },
    { time: "21:00", actual_solar: 0.0, predicted_solar: 0.0 }
  ],
  metrics: {
    load_model: { mae: 0.31, rmse: 0.44, r2: 0.91, mape: 5.21 },
    solar_model: { mae: 0.28, rmse: 0.39, r2: 0.94, mape: 4.85 },
    combined: { mae: 0.30, rmse: 0.41, r2: 0.92, mape: 5.03 }
  },
  next_hour: {
    predicted_load_kw: 6.24,
    predicted_solar_kw: 4.35,
    predicted_grid_price: 8.10
  }
};

export const mockAnalyticsData = {
  daily_consumption: [
    { day: "Mon", solar_kwh: 42.5, grid_kwh: 18.2, battery_kwh: 14.1 },
    { day: "Tue", solar_kwh: 48.0, grid_kwh: 15.0, battery_kwh: 16.5 },
    { day: "Wed", solar_kwh: 39.2, grid_kwh: 22.4, battery_kwh: 12.8 },
    { day: "Thu", solar_kwh: 51.4, grid_kwh: 12.1, battery_kwh: 18.0 },
    { day: "Fri", solar_kwh: 46.8, grid_kwh: 16.5, battery_kwh: 15.2 },
    { day: "Sat", solar_kwh: 55.0, grid_kwh: 9.5, battery_kwh: 20.1 },
    { day: "Sun", solar_kwh: 58.2, grid_kwh: 8.0, battery_kwh: 21.5 }
  ],
  renewable_vs_grid: [
    { name: "Solar Direct", value: 341.1, color: "#10B981" },
    { name: "Battery Storage", value: 118.2, color: "#3B82F6" },
    { name: "Main Grid", value: 101.7, color: "#F59E0B" }
  ],
  energy_cost_trend: [
    { day: "Mon", cost: 185.40, savings: 62.10 },
    { day: "Tue", cost: 152.00, savings: 78.50 },
    { day: "Wed", cost: 210.50, savings: 45.00 },
    { day: "Thu", cost: 128.00, savings: 89.20 },
    { day: "Fri", cost: 165.20, savings: 70.40 },
    { day: "Sat", cost: 98.50, savings: 110.00 },
    { day: "Sun", cost: 85.00, savings: 125.80 }
  ],
  battery_soc_trend: [
    { day: "Mon", avg_soc: 64.2, min_soc: 24.0, max_soc: 92.0 },
    { day: "Tue", avg_soc: 68.5, min_soc: 28.0, max_soc: 94.0 },
    { day: "Wed", avg_soc: 59.8, min_soc: 21.0, max_soc: 88.0 },
    { day: "Thu", avg_soc: 72.1, min_soc: 30.0, max_soc: 95.0 },
    { day: "Fri", avg_soc: 66.4, min_soc: 25.0, max_soc: 91.0 },
    { day: "Sat", avg_soc: 75.8, min_soc: 35.0, max_soc: 95.0 },
    { day: "Sun", avg_soc: 79.2, min_soc: 38.0, max_soc: 95.0 }
  ],
  summary: {
    total_energy_kwh: 561.0,
    renewable_utilization: 81.9,
    grid_dependence: 18.1,
    total_cost_inr: 1024.60,
    estimated_savings_inr: 581.00,
    co2_saved_kg: 376.6
  }
};
