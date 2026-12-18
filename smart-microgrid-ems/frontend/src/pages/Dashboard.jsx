import React from 'react';
import {
  Zap,
  Sun,
  BatteryCharging,
  Plug,
  IndianRupee,
  Leaf,
  Activity,
  CloudSun
} from 'lucide-react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  Legend
} from 'recharts';

import MetricCard from '../components/MetricCard';
import ChartCard from '../components/ChartCard';
import StatusBadge from '../components/StatusBadge';
import RecommendationCard from '../components/RecommendationCard';

// Custom Tooltip Component for Dashboard Pie Chart
const CustomPieTooltip = ({ active, payload, unit = 'kW' }) => {
  if (active && payload && payload.length) {
    const data = payload[0];
    return (
      <div className="bg-slate-900 border border-slate-700 text-white px-3.5 py-2.5 rounded-xl shadow-xl text-xs z-50">
        <div className="flex items-center space-x-2">
          <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: data.payload.color || data.color }}></span>
          <span className="font-semibold text-slate-200">{data.name}</span>
        </div>
        <p className="text-sm font-bold text-white mt-1 pl-4">
          {parseFloat(data.value).toFixed(2)} <span className="text-xs font-normal text-slate-400">{unit}</span>
        </p>
      </div>
    );
  }
  return null;
};

const Dashboard = ({ data }) => {
  const metrics = data?.current_metrics || {
    load_kw: 5.42,
    solar_kw: 3.81,
    battery_soc: 74,
    grid_power_kw: 1.61,
    grid_price: 7.40,
    co2_saved_kg: 4.32
  };

  const demandChart = data?.demand_chart || [];
  const energyDistribution = data?.energy_distribution || [
    { name: 'Solar', value: 3.81, color: '#10B981' },
    { name: 'Battery', value: 1.80, color: '#3B82F6' },
    { name: 'Grid', value: 1.61, color: '#F59E0B' }
  ];

  const systemStatus = data?.system_status || {
    microgrid: 'Connected',
    weather: 'Sunny',
    load_status: 'Moderate',
    battery_status: 'Discharging'
  };

  return (
    <div className="space-y-6">
      {/* Top 6 KPI Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <MetricCard
          title="Current Load"
          value={metrics.load_kw.toFixed(2)}
          unit="kW"
          icon={Zap}
          color="blue"
          subtext="Active load demand"
        />
        <MetricCard
          title="Solar Gen"
          value={metrics.solar_kw.toFixed(2)}
          unit="kW"
          icon={Sun}
          color="green"
          subtext="Available PV power"
        />
        <MetricCard
          title="Battery SOC"
          value={`${metrics.battery_soc}`}
          unit="%"
          icon={BatteryCharging}
          color="indigo"
          subtext="BESS capacity"
        />
        <MetricCard
          title="Grid Power"
          value={metrics.grid_power_kw.toFixed(2)}
          unit="kW"
          icon={Plug}
          color="amber"
          subtext="Main grid import"
        />
        <MetricCard
          title="Grid Price"
          value={`₹${metrics.grid_price.toFixed(2)}`}
          unit="/kWh"
          icon={IndianRupee}
          color="emerald"
          subtext="Current tariff"
        />
        <MetricCard
          title="CO₂ Saved"
          value={metrics.co2_saved_kg.toFixed(2)}
          unit="kg"
          icon={Leaf}
          color="rose"
          subtext="Avoided emissions"
        />
      </div>

      {/* Main Charts & Cards Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* GRAPH 1: Energy Demand - Actual vs Predicted (2 Columns) */}
        <div className="lg:col-span-2">
          <ChartCard
            title="Energy Demand — Actual vs Predicted"
            subtitle="Hourly electricity load pattern compared with ML Random Forest forecast"
          >
            <div className="h-72 w-full pt-2">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={demandChart} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                  <XAxis dataKey="time" tick={{ fontSize: 12, fill: '#64748B' }} />
                  <YAxis tick={{ fontSize: 12, fill: '#64748B' }} unit=" kW" />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#0F172A', borderRadius: '12px', border: 'none', color: '#fff', fontSize: '12px' }}
                    itemStyle={{ color: '#E2E8F0' }}
                  />
                  <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
                  <Line
                    type="monotone"
                    dataKey="actual"
                    name="Actual Load (kW)"
                    stroke="#2563EB"
                    strokeWidth={2.5}
                    dot={false}
                    activeDot={{ r: 6 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="predicted"
                    name="Predicted Load (kW)"
                    stroke="#10B981"
                    strokeWidth={2}
                    strokeDasharray="4 4"
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </ChartCard>
        </div>

        {/* Right Side: Donut Chart & System Status */}
        <div className="space-y-6">
          {/* GRAPH 2: Energy Source Distribution */}
          <ChartCard
            title="Energy Source Distribution"
            subtitle="Proportional power supply mix"
          >
            <div className="h-52 w-full flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={energyDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={75}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {energyDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color || (index === 0 ? '#10B981' : index === 1 ? '#3B82F6' : '#F59E0B')} />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomPieTooltip unit="kW" />} />
                  <Legend wrapperStyle={{ fontSize: '12px' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </ChartCard>

          {/* System Status Card */}
          <div className="bg-white rounded-xl border border-slate-200/80 p-5 shadow-sm">
            <h3 className="text-sm font-semibold text-slate-900 mb-3 flex items-center space-x-2">
              <Activity className="w-4 h-4 text-blue-600" />
              <span>Microgrid System Status</span>
            </h3>
            <div className="space-y-2">
              <StatusBadge label="Microgrid Status" value={systemStatus.microgrid} type="success" />
              <StatusBadge label="Weather Condition" value={systemStatus.weather} type="info" />
              <StatusBadge label="Load Level" value={systemStatus.load_status} type="warning" />
              <StatusBadge label="Battery Mode" value={systemStatus.battery_status} type="neutral" />
            </div>
          </div>
        </div>
      </div>

      {/* AI Energy Recommendation Card */}
      <RecommendationCard recommendation={data?.ai_recommendation} />
    </div>
  );
};

export default Dashboard;
