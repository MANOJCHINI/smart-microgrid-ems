import React from 'react';
import { Cpu, Zap, IndianRupee, Leaf, CheckCircle2, ShieldCheck, ArrowRightLeft } from 'lucide-react';
import EnergyFlow from '../components/EnergyFlow';
import RecommendationCard from '../components/RecommendationCard';

const EnergyManagement = ({ statusData }) => {
  const data = statusData || {
    demand_kw: 5.42,
    solar_kw: 3.81,
    solar_to_load_kw: 3.81,
    solar_to_battery_kw: 0.0,
    battery_to_load_kw: 1.61,
    battery_power_kw: 1.61,
    battery_action: 'DISCHARGING',
    battery_soc: 74.0,
    grid_power_kw: 0.0,
    total_supply_kw: 5.42,
    deficit_kw: 0.0,
    grid_price: 7.40,
    estimated_cost: 0.0,
    alternative_grid_cost: 40.11,
    cost_saved: 40.11,
    co2_saved_kg: 4.44,
    recommendation: 'Use solar as the primary energy source. Discharge the battery to reduce grid dependence. Maintain battery SOC above 20%.'
  };

  return (
    <div className="space-y-6">
      {/* Visual Energy Flow Diagram */}
      <EnergyFlow
        solarKw={data.solar_kw}
        batteryKw={data.battery_power_kw}
        batteryAction={data.battery_action}
        gridKw={data.grid_power_kw}
        loadKw={data.demand_kw}
        batterySoc={data.battery_soc}
      />

      {/* Middle Row: Power Balance & Metric Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Power Balance Card */}
        <div className="bg-white rounded-xl border border-slate-200/80 p-5 shadow-sm lg:col-span-1">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2">
              <ArrowRightLeft className="w-5 h-5 text-blue-600" />
              <h3 className="text-base font-semibold text-slate-900">Power Balance</h3>
            </div>
            <span className="text-xs font-semibold px-2.5 py-1 bg-emerald-50 text-emerald-700 rounded-full border border-emerald-200">
              Balanced
            </span>
          </div>

          <div className="space-y-3">
            <div className="flex justify-between items-center py-2 px-3 bg-slate-50 rounded-lg">
              <span className="text-xs font-medium text-slate-600">Total Load Demand</span>
              <span className="text-sm font-bold text-slate-900">{data.demand_kw.toFixed(2)} kW</span>
            </div>

            <div className="flex justify-between items-center py-2 px-3 bg-slate-50 rounded-lg">
              <span className="text-xs font-medium text-slate-600">Total Energy Supply</span>
              <span className="text-sm font-bold text-emerald-600">{data.total_supply_kw.toFixed(2)} kW</span>
            </div>

            <div className="flex justify-between items-center py-2 px-3 bg-slate-50 rounded-lg">
              <span className="text-xs font-medium text-slate-600">Grid Import Required</span>
              <span className={`text-sm font-bold ${data.grid_power_kw > 0 ? 'text-amber-600' : 'text-emerald-600'}`}>
                {data.grid_power_kw.toFixed(2)} kW
              </span>
            </div>

            <div className="flex justify-between items-center py-2 px-3 bg-slate-50 rounded-lg border border-slate-200">
              <span className="text-xs font-semibold text-slate-700">Deficit / Surplus</span>
              <span className="text-sm font-extrabold text-slate-900">
                {data.deficit_kw.toFixed(2)} kW
              </span>
            </div>
          </div>
        </div>

        {/* Financial & Environmental Metrics (2 Columns) */}
        <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white rounded-xl border border-slate-200/80 p-5 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-slate-500 uppercase">Grid Tariff</span>
                <IndianRupee className="w-4 h-4 text-emerald-600" />
              </div>
              <p className="text-2xl font-bold text-slate-900">₹{data.grid_price.toFixed(2)}</p>
              <p className="text-xs text-slate-500 mt-1">per kWh electricity rate</p>
            </div>
            <div className="mt-3 pt-3 border-t border-slate-100 text-[11px] text-slate-500">
              Peak hours: 18:00 - 22:00
            </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-200/80 p-5 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-slate-500 uppercase">Hourly Grid Cost</span>
                <Zap className="w-4 h-4 text-blue-600" />
              </div>
              <p className="text-2xl font-bold text-slate-900">₹{data.estimated_cost.toFixed(2)}</p>
              <p className="text-xs text-emerald-600 font-medium mt-1">Saved ₹{data.cost_saved.toFixed(2)} via solar/battery</p>
            </div>
            <div className="mt-3 pt-3 border-t border-slate-100 text-[11px] text-slate-500">
              Vs standard grid import: ₹{data.alternative_grid_cost.toFixed(2)}
            </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-200/80 p-5 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-slate-500 uppercase">CO₂ Abated</span>
                <Leaf className="w-4 h-4 text-emerald-600" />
              </div>
              <p className="text-2xl font-bold text-slate-900">{data.co2_saved_kg.toFixed(2)} <span className="text-xs font-normal text-slate-500">kg</span></p>
              <p className="text-xs text-slate-500 mt-1">Clean energy offset</p>
            </div>
            <div className="mt-3 pt-3 border-t border-slate-100 text-[11px] text-slate-500">
              0.82 kg CO₂ saved per clean kWh
            </div>
          </div>
        </div>
      </div>

      {/* AI Recommendation Card */}
      <RecommendationCard
        title="EMS Optimization Logic Recommendation"
        recommendation={data.recommendation}
      />
    </div>
  );
};

export default EnergyManagement;
