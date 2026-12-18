import React, { useState, useEffect } from 'react';
import DashboardLayout from './layouts/DashboardLayout';
import LoginPage from './pages/LoginPage';
import Dashboard from './pages/Dashboard';
import Predictions from './pages/Predictions';
import EnergyManagement from './pages/EnergyManagement';
import Simulation from './pages/Simulation';
import ReportsAnalytics from './pages/ReportsAnalytics';

import {
  getDashboardData,
  getLoadPredictions,
  getSolarPredictions,
  getModelMetrics,
  getAnalyticsData
} from './services/api';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const [operatorUser, setOperatorUser] = useState({
    name: 'Operator John Doe',
    email: 'operator@microgrid.org',
    stationId: 'STATION-01-NORTH',
    role: 'Operator / Energy Manager'
  });

  const [activeTab, setActiveTab] = useState('dashboard');
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Application Data States
  const [dashboardData, setDashboardData] = useState(null);
  const [loadForecast, setLoadForecast] = useState([]);
  const [solarForecast, setSolarForecast] = useState([]);
  const [predictionsData, setPredictionsData] = useState(null);
  const [analyticsData, setAnalyticsData] = useState(null);

  const fetchAllData = async () => {
    setIsRefreshing(true);
    try {
      const [dash, load, solar, metrics, analytics] = await Promise.all([
        getDashboardData(),
        getLoadPredictions(),
        getSolarPredictions(),
        getModelMetrics(),
        getAnalyticsData()
      ]);

      setDashboardData(dash);
      setLoadForecast(load.load_forecast || []);
      setSolarForecast(solar.solar_forecast || []);
      setPredictionsData(metrics);
      setAnalyticsData(analytics);
    } catch (err) {
      console.error('Error fetching microgrid data:', err);
    } finally {
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    fetchAllData();
  }, []);

  const handleLogin = (user) => {
    if (user) {
      setOperatorUser(user);
    }
    setIsLoggedIn(true);
  };

  const handleDatasetUpdated = (uploadResult) => {
    if (uploadResult) {
      setLoadForecast(uploadResult.load_forecast || []);
      setSolarForecast(uploadResult.solar_forecast || []);
      setPredictionsData(uploadResult);
      if (uploadResult.current_metrics) {
        setDashboardData((prev) => ({
          ...prev,
          current_metrics: uploadResult.current_metrics,
          energy_distribution: uploadResult.energy_distribution,
          ai_recommendation: uploadResult.ai_recommendation,
          filename: uploadResult.filename
        }));
      }
    } else {
      fetchAllData();
    }
  };

  if (!isLoggedIn) {
    return <LoginPage onLogin={handleLogin} />;
  }

  // Header Titles mapping
  const titleMap = {
    dashboard: {
      title: 'Microgrid Overview Dashboard',
      subtitle: 'Real-time monitoring of solar PV, battery storage, grid tariffs, and load demand'
    },
    predictions: {
      title: 'Short-Term Machine Learning Forecasts & File Upload',
      subtitle: 'Supervised Random Forest regression models with custom CSV / Excel dataset support'
    },
    management: {
      title: 'Energy Management System (EMS)',
      subtitle: 'Rule-based decision logic prioritizing renewable self-consumption and battery optimization'
    },
    simulation: {
      title: 'Interactive Microgrid Scenario Simulator',
      subtitle: 'Dynamic parameter tuning to test battery SOC threshold, tariff variations, and load demand'
    },
    analytics: {
      title: 'Microgrid Reports & Historical Analytics',
      subtitle: 'Weekly consumption breakdown, renewable utilization ratios, and CSV report export'
    }
  };

  const currentHeader = titleMap[activeTab] || titleMap.dashboard;

  return (
    <DashboardLayout
      activeTab={activeTab}
      setActiveTab={setActiveTab}
      pageTitle={currentHeader.title}
      subtitle={currentHeader.subtitle}
      onRefresh={fetchAllData}
      isRefreshing={isRefreshing}
      onLogout={() => setIsLoggedIn(false)}
      operatorUser={operatorUser}
    >
      {activeTab === 'dashboard' && <Dashboard data={dashboardData} />}

      {activeTab === 'predictions' && (
        <Predictions
          data={predictionsData}
          loadForecast={loadForecast}
          solarForecast={solarForecast}
          onDatasetUpdated={handleDatasetUpdated}
          operatorUser={operatorUser}
        />
      )}

      {activeTab === 'management' && (
        <EnergyManagement statusData={dashboardData?.current_metrics ? {
          demand_kw: dashboardData.current_metrics.load_kw,
          solar_kw: dashboardData.current_metrics.solar_kw,
          battery_power_kw: dashboardData.current_metrics.grid_power_kw > 0 ? 0 : 1.8,
          battery_action: dashboardData.system_status?.battery_status?.toUpperCase() || 'DISCHARGING',
          battery_soc: dashboardData.current_metrics.battery_soc,
          grid_power_kw: dashboardData.current_metrics.grid_power_kw,
          total_supply_kw: dashboardData.current_metrics.load_kw,
          deficit_kw: 0.0,
          grid_price: dashboardData.current_metrics.grid_price,
          estimated_cost: dashboardData.current_metrics.grid_power_kw * dashboardData.current_metrics.grid_price,
          alternative_grid_cost: dashboardData.current_metrics.load_kw * dashboardData.current_metrics.grid_price,
          cost_saved: Math.max(0, (dashboardData.current_metrics.load_kw - dashboardData.current_metrics.grid_power_kw) * dashboardData.current_metrics.grid_price),
          co2_saved_kg: dashboardData.current_metrics.co2_saved_kg,
          recommendation: dashboardData.ai_recommendation
        } : null} />
      )}

      {activeTab === 'simulation' && <Simulation />}

      {activeTab === 'analytics' && <ReportsAnalytics analyticsData={analyticsData} />}
    </DashboardLayout>
  );
}

export default App;
