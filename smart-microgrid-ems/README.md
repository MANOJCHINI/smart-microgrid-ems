# Smart Microgrid Energy Management System (EMS)

[![Stack](https://img.shields.io/badge/Stack-React%20%7C%20FastAPI%20%7C%20scikit--learn%20%7C%20SQLite-blue)](#technology-stack)
[![Status](https://img.shields.io/badge/Project-CSE%20Capstone%20Simulation-emerald)](#viva-friendly-explanation)

An educational, full-stack web application for microgrid energy management, short-term load and solar forecasting, interactive power flow optimization, custom dataset uploads (CSV/Excel), and historical analytics. Inspired by the research paper *"Survey on AI and Machine Learning Techniques for Microgrid Energy Management Systems"*.

---

## 📌 Project Overview

A microgrid is a localized group of electricity sources and loads (Solar PV, Battery Energy Storage Systems, Main Utility Grid, and Electrical Loads) that operates connected to or disconnected from the main grid. 

This project demonstrates how machine learning models (`RandomForestRegressor`) can forecast future power demand and solar generation, while a deterministic, rule-based **Energy Management System (EMS)** engine dynamically allocates energy between solar, battery storage, and the grid to minimize electricity cost and carbon footprint.

> **Disclaimer**: This project is an educational simulation designed for college presentation, academic viva, and demonstration. It is not intended for direct real-time hardware control of physical power grid infrastructure.

---

## 🚀 Key Features

1. **Custom Dataset Upload (CSV & Excel)**: Drag-and-drop or select any `.csv` or `.xlsx` file containing microgrid readings. The system dynamically runs predictions, computes model performance metrics, and updates power allocations for your custom dataset!
2. **Downloadable Sample CSV Template**: One-click download of a pre-formatted sample dataset template for easy testing during college demonstrations.
3. **Energy Demand Prediction**: 24-hour machine learning forecasting of electrical load demand using Random Forest regression.
4. **Solar Generation Prediction**: Photovoltaic generation output forecasting based on solar irradiance, cloud cover, and ambient temperature.
5. **Rule-Based EMS Optimization Engine**: Deterministic decision logic balancing Solar $\rightarrow$ Battery (SOC > 20%) $\rightarrow$ Main Grid according to tariff structures.
6. **Real-Time Power Balance & Flow Visualization**: Interactive visual diagrams displaying active power transfers between Solar, Battery, Grid, and Load.
7. **Interactive Parameter Simulator**: Live sliders for Demand (2–12 kW), Solar (0–10 kW), Battery SOC (10–100%), and Grid Tariffs (₹2–₹15/kWh) with dynamic instant allocation solving.
8. **Reports & Graphical Analytics**: 7-day daily consumption bar charts, renewable vs grid donut charts, cost trends, battery SOC trends, and downloadable CSV reports.
9. **SaaS Dashboard Interface**: Clean, modern visual UI with dark navy sidebar navigation, white cards, subtle shadows, and Lucide icons.

---

## 🛠️ Technology Stack

| Layer | Technologies Used |
| :--- | :--- |
| **Frontend** | React 18, Vite, Tailwind CSS v3, Recharts, Lucide React Icons |
| **Backend** | Python 3, FastAPI, Uvicorn, SQLite |
| **Machine Learning** | Pandas, NumPy, scikit-learn (`RandomForestRegressor`), Joblib, OpenPyXL |
| **Data Format** | Custom CSV / Excel Uploads, JSON REST API, CSV Data Logs |

---

## 📂 Project Structure

```
smart-microgrid-ems/
├── frontend/
│   ├── src/
│   │   ├── components/      # MetricCard, ChartCard, StatusBadge, RecommendationCard, EnergyFlow, SimulationSlider
│   │   ├── pages/           # Dashboard, Predictions (with File Upload), EnergyManagement, Simulation, ReportsAnalytics, LoginPage
│   │   ├── layouts/         # DashboardLayout, Sidebar, Navbar
│   │   ├── services/        # api.js (FastAPI client with file upload & mock fallbacks)
│   │   ├── data/            # mockData.js
│   │   ├── App.jsx          # Primary router & tab switcher
│   │   ├── main.jsx
│   │   └── index.css        # Tailwind CSS styles
│   ├── package.json
│   └── vite.config.js
├── backend/
│   ├── app/
│   │   ├── main.py          # FastAPI application & CORS config
│   │   ├── database.py      # SQLite connection & schema initializer
│   │   ├── api/             # API routers (dashboard, predictions, simulation, analytics)
│   │   ├── models/          # Schemas & database models
│   │   ├── services/        # ems_engine.py (Rule-based EMS solver)
│   │   ├── ml/              # train_models.py, load_predict.joblib, solar_predict.joblib, metrics.json
│   │   └── data/            # microgrid_data.csv
│   └── requirements.txt
└── README.md
```

---

## 🤖 Machine Learning Pipeline & File Upload

### 1. Custom Dataset Upload (`POST /api/predictions/upload`)
- Supports `.csv`, `.xlsx`, `.xls` datasets.
- Automatically maps columns (`load`, `solar`, `temperature`, `irradiance`, `cloud_cover`, `battery_soc`, `grid_price`).
- Calculates lag features (`previous_load`, `previous_2_hour_load`, `previous_solar_generation`).
- Evaluates trained Random Forest models and generates dynamic MAE, RMSE, R², and MAPE scores for your uploaded dataset.

### 2. Standard Model Performance
- **Load Model**: `RandomForestRegressor` ($R^2 \approx 0.86$, $\text{MAE} \approx 0.43\text{ kW}$)
- **Solar Model**: `RandomForestRegressor` ($R^2 \approx 0.99$, $\text{MAE} \approx 0.02\text{ kW}$)

---

## ⚡ EMS Decision Logic Rules

```
IF Solar Generation >= Demand Load:
    1. Solar powers 100% of Load Demand.
    2. Excess Solar charges Battery (if SOC < 95%, max charge rate 5.0 kW).
    3. Grid Import = 0 kW.

ELSE (Solar Generation < Demand Load):
    1. Solar supplies as much power as available.
    2. Remaining Demand is supplied by Battery Discharge (if SOC > 20%, max discharge rate 4.0 kW).
    3. If Grid Tariff is High (>= ₹8.0/kWh), Battery discharge is strongly preferred to avoid grid purchase.
    4. Any remaining unsatisfied Demand is purchased from the Main Grid.
```

---

## ⚡ How to Run the Application Locally

### Step 1: Start the Backend (FastAPI)

```bash
cd backend

# Option A: Run directly using installed Python
python app/ml/train_models.py   # Generate dataset & train ML models
python -m uvicorn app.main:app --host 127.0.0.1 --port 8000 --reload
```

*Backend API will run at `http://127.0.0.1:8000` with interactive API docs at `http://127.0.0.1:8000/docs`.*

### Step 2: Start the Frontend (React + Vite)

In a new terminal window:

```bash
cd frontend

npm install
npm run dev
```

*Open your browser and navigate to `http://localhost:3000`.*

---

## 📡 Key API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/predictions/upload` | Upload `.csv` or `.xlsx` dataset to run custom AI predictions & EMS logic |
| `GET` | `/api/predictions/sample-csv` | Download pre-formatted sample CSV dataset template |
| `POST` | `/api/predictions/reset-upload` | Reset dataset back to default synthetic microgrid model |
| `GET` | `/api/dashboard` | Returns current metrics, load charts, donut split, system status & AI recommendation |
| `GET` | `/api/predictions/load` | Returns 24-hour load demand forecast |
| `GET` | `/api/predictions/solar` | Returns 24-hour solar generation forecast |
| `GET` | `/api/predictions/metrics` | Returns ML model evaluation metrics (MAE, RMSE, R², MAPE) |
| `POST` | `/api/simulation/run` | Accepts `{demand_kw, solar_kw, battery_soc, grid_price}` and returns dynamic energy allocation |
| `GET` | `/api/analytics` | Returns 7-day historical consumption, cost trends, and battery profiles |
| `GET` | `/api/analytics/export` | Downloads CSV analytics data report |

---

## 🎓 Viva-Friendly Q&A Guide

**Q1: How does dataset file upload work?**
> *Answer*: When a user uploads a `.csv` or `.xlsx` file, FastAPI parses the dataset using `pandas` and `openpyxl`. The server standardizes feature column names, generates required time-lag features, feeds the data through the trained Random Forest models (`.joblib` artifacts), calculates evaluation metrics against the uploaded target values, and updates the microgrid dashboard in real time.

**Q2: Why use Random Forest instead of Deep Learning (LSTM / Reinforcement Learning)?**
> *Answer*: For short-term tabular microgrid datasets, Random Forest handles non-linear relationships (diurnal solar patterns, temperature impact, hour-of-day peaks) effectively without hyperparameter tuning overhead or overfitting risks. It is deterministic, fast to execute on low-power devices, and easily explainable during academic evaluation.

**Q3: How is CO₂ savings calculated?**
> *Answer*: Based on standard grid emission factors, consuming 1 kWh of utility main grid electricity in India generates approximately 0.82 kg of CO₂. Every kWh of demand satisfied by clean solar PV or stored battery energy avoids 0.82 kg of CO₂ emissions.

**Q4: What happens when battery SOC drops below 20%?**
> *Answer*: The EMS enforces a hard safety floor at 20% SOC (Depth of Discharge limit) to prevent chemical battery degradation. Below 20%, battery discharge is locked, forcing the microgrid to import power from the main grid if solar generation is insufficient.

---

## 📝 Project Limitations & Future Scope

- **Current Scope**: Simulated microgrid environment supporting custom dataset upload (CSV/Excel) and rule-based dispatch.
- **Future Enhancements**:
  1. Integration with physical IoT microcontrollers (ESP32 / Arduino Modbus sensors).
  2. Integration of Deep Q-Learning (DQL) or Model Predictive Control (MPC) for dynamic multi-objective optimization.
  3. Real-time electricity spot market API integration.
