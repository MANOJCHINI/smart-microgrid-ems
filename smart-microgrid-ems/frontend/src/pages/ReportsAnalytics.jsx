import React from 'react';
import { Download, BarChart3, PieChart as PieIcon, LineChart as LineIcon, Leaf, Zap, IndianRupee, Battery, ShieldCheck } from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line
} from 'recharts';

import ChartCard from '../components/ChartCard';
import MetricCard from '../components/MetricCard';
import { getExportCsvUrl } from '../services/api';

// Custom Tooltip Component for Pie Chart
const CustomPieTooltip = ({ active, payload, unit = 'kWh' }) => {
  if (active && payload && payload.length) {
    const data = payload[0];
    return (
      <div className="bg-slate-900 border border-slate-700 text-white px-3.5 py-2.5 rounded-xl shadow-xl text-xs z-50">
        <div className="flex items-center space-x-2">
          <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: data.payload.color || data.color }}></span>
          <span className="font-semibold text-slate-200">{data.name}</span>
        </div>
        <p className="text-sm font-bold text-white mt-1 pl-4">
          {parseFloat(data.value).toFixed(1)} <span className="text-xs font-normal text-slate-400">{unit}</span>
        </p>
      </div>
    );
  }
  return null;
};

const ReportsAnalytics = ({ analyticsData }) => {
  const data = analyticsData || {
    daily_consumption: [
      { day: "Mon", solar_kwh: 42.5, grid_kwh: 18.2, battery_kwh: 14.1 },
      { day: "Tue", solar_kwh: 48.0, grid_kwh: 15.0, battery_kwh: 16.5 },
      { day: "Wed", solar_kwh: 39.2, grid_kwh: 22.4, battery_kwh: 12.8 },
      { day: "Thu", solar_kwh: 51.4, grid_kwh: 12.1, battery_kwh: 18.0 },
      { day: "Fri", solar_kwh: 46.8, grid_kwh: 16.5, battery_kwh: 15.2 },
      { day: "Sat", solar_kwh: 55.0, grid_kwh: 9.5,  battery_kwh: 20.1 },
      { day: "Sun", solar_kwh: 58.2, grid_kwh: 8.0,  battery_kwh: 21.5 }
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
      { day: "Sat", cost: 98.50,  savings: 110.00 },
      { day: "Sun", cost: 85.00,  savings: 125.80 }
    ],
    battery_soc_trend: [
      { day: "Mon", avg_soc: 64.2 },
      { day: "Tue", avg_soc: 68.5 },
      { day: "Wed", avg_soc: 59.8 },
      { day: "Thu", avg_soc: 72.1 },
      { day: "Fri", avg_soc: 66.4 },
      { day: "Sat", avg_soc: 75.8 },
      { day: "Sun", avg_soc: 79.2 }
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

  const handleDownloadReport = () => {
    const downloadUrl = getExportCsvUrl();
    const link = document.createElement('a');
    link.href = downloadUrl;
    link.setAttribute('download', 'smart_microgrid_report.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner with Download Action */}
      <div className="bg-white rounded-xl border border-slate-200/80 p-5 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-base font-semibold text-slate-900 flex items-center space-x-2">
            <BarChart3 className="w-5 h-5 text-blue-600" />
            <span>Weekly Microgrid Performance & Analytics</span>
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Aggregated 7-day operational trends, financial savings, and clean energy metrics.
          </p>
        </div>

        <button
          onClick={handleDownloadReport}
          className="flex items-center justify-center space-x-2 px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-semibold shadow-sm transition-all shrink-0"
        >
          <Download className="w-4 h-4" />
          <span>Download CSV Report</span>
        </button>
      </div>

      {/* 4 Analytics Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* CHART 1: Daily Energy Consumption Bar Chart */}
        <ChartCard
          title="Daily Energy Consumption"
          subtitle="7-Day Breakdown by Energy Source (kWh)"
        >
          <div className="h-64 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.daily_consumption} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#64748B' }} />
                <YAxis tick={{ fontSize: 11, fill: '#64748B' }} unit=" kWh" />
                <Tooltip contentStyle={{ backgroundColor: '#0F172A', borderRadius: '8px', color: '#fff', fontSize: '12px' }} />
                <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '6px' }} />
                <Bar dataKey="solar_kwh" name="Solar Direct (kWh)" fill="#10B981" radius={[4, 4, 0, 0]} />
                <Bar dataKey="battery_kwh" name="Battery (kWh)" fill="#3B82F6" radius={[4, 4, 0, 0]} />
                <Bar dataKey="grid_kwh" name="Grid Import (kWh)" fill="#F59E0B" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        {/* CHART 2: Renewable vs Grid Usage Donut Chart */}
        <ChartCard
          title="Renewable vs Grid Usage Ratio"
          subtitle="Cumulative 7-day energy contribution"
        >
          <div className="h-64 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data.renewable_vs_grid}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={85}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {data.renewable_vs_grid.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip content={<CustomPieTooltip unit="kWh" />} />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        {/* CHART 3: Energy Cost Trend */}
        <ChartCard
          title="Daily Electricity Cost & Savings"
          subtitle="Financial expenditure vs cost avoided by EMS optimization"
        >
          <div className="h-64 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data.energy_cost_trend} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#64748B' }} />
                <YAxis tick={{ fontSize: 11, fill: '#64748B' }} unit=" ₹" />
                <Tooltip contentStyle={{ backgroundColor: '#0F172A', borderRadius: '8px', color: '#fff', fontSize: '12px' }} />
                <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '6px' }} />
                <Line type="monotone" dataKey="cost" name="Actual Cost (₹)" stroke="#F59E0B" strokeWidth={2.5} />
                <Line type="monotone" dataKey="savings" name="Estimated Savings (₹)" stroke="#10B981" strokeWidth={2.5} strokeDasharray="3 3" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        {/* CHART 4: Battery SOC Trend */}
        <ChartCard
          title="Battery Average Daily SOC Trend"
          subtitle="Battery state of charge profile over the past week"
        >
          <div className="h-64 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data.battery_soc_trend} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#64748B' }} />
                <YAxis tick={{ fontSize: 11, fill: '#64748B' }} domain={[0, 100]} unit="%" />
                <Tooltip contentStyle={{ backgroundColor: '#0F172A', borderRadius: '8px', color: '#fff', fontSize: '12px' }} />
                <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '6px' }} />
                <Line type="monotone" dataKey="avg_soc" name="Avg SOC (%)" stroke="#3B82F6" strokeWidth={2.5} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
      </div>

      {/* Bottom Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <MetricCard
          title="Total Energy"
          value={data.summary.total_energy_kwh.toFixed(1)}
          unit="kWh"
          icon={Zap}
          color="blue"
          subtext="7-day demand"
        />
        <MetricCard
          title="Renewable Util"
          value={`${data.summary.renewable_utilization.toFixed(1)}`}
          unit="%"
          icon={Leaf}
          color="green"
          subtext="Clean energy share"
        />
        <MetricCard
          title="Grid Dependence"
          value={`${data.summary.grid_dependence.toFixed(1)}`}
          unit="%"
          icon={Zap}
          color="amber"
          subtext="Import ratio"
        />
        <MetricCard
          title="Total Cost"
          value={`₹${data.summary.total_cost_inr.toFixed(2)}`}
          unit=""
          icon={IndianRupee}
          color="rose"
          subtext="Grid spend"
        />
        <MetricCard
          title="Estimated Savings"
          value={`₹${data.summary.estimated_savings_inr.toFixed(2)}`}
          unit=""
          icon={IndianRupee}
          color="emerald"
          subtext="Optimized savings"
        />
        <MetricCard
          title="CO₂ Saved"
          value={data.summary.co2_saved_kg.toFixed(1)}
          unit="kg"
          icon={Leaf}
          color="emerald"
          subtext="Carbon offset"
        />
      </div>
    </div>
  );
};

export default ReportsAnalytics;
