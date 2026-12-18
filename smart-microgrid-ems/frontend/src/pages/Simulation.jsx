import React, { useState, useEffect } from 'react';
import { Sliders, Play, Zap, Sun, BatteryCharging, IndianRupee, Sparkles, ArrowRight, RotateCcw } from 'lucide-react';
import SimulationSlider from '../components/SimulationSlider';
import RecommendationCard from '../components/RecommendationCard';
import { runSimulationApi } from '../services/api';

const Simulation = () => {
  const [demandKw, setDemandKw] = useState(8.0);
  const [solarKw, setSolarKw] = useState(6.2);
  const [batterySoc, setBatterySoc] = useState(65.0);
  const [gridPrice, setGridPrice] = useState(9.0);

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const executeSimulation = async () => {
    setLoading(true);
    try {
      const res = await runSimulationApi({
        demand_kw: demandKw,
        solar_kw: solarKw,
        battery_soc: batterySoc,
        grid_price: gridPrice
      });
      setResult(res);
    } catch (e) {
      console.error('Simulation error:', e);
    } finally {
      setLoading(false);
    }
  };

  // Run initial simulation on load
  useEffect(() => {
    executeSimulation();
  }, []);

  const handleReset = () => {
    setDemandKw(8.0);
    setSolarKw(6.2);
    setBatterySoc(65.0);
    setGridPrice(9.0);
  };

  return (
    <div className="space-y-6">
      {/* Page Header Intro */}
      <div className="bg-white rounded-xl border border-slate-200/80 p-5 shadow-sm flex items-center justify-between">
        <div>
          <h3 className="text-base font-semibold text-slate-900 flex items-center space-x-2">
            <Sliders className="w-5 h-5 text-blue-600" />
            <span>Interactive Microgrid Energy Simulator</span>
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Test custom load, solar, battery SOC, and tariff scenarios to evaluate rule-based EMS energy allocation.
          </p>
        </div>

        <button
          onClick={handleReset}
          className="flex items-center space-x-1.5 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-semibold transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Defaults</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Side: Adjust Parameters (5 Columns) */}
        <div className="lg:col-span-5 bg-white rounded-xl border border-slate-200/80 p-6 shadow-sm flex flex-col justify-between space-y-6">
          <div>
            <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4 pb-2 border-b border-slate-100">
              Adjust Simulation Parameters
            </h4>

            <div className="space-y-4">
              <SimulationSlider
                label="Energy Demand (Load)"
                value={demandKw}
                min={2.0}
                max={12.0}
                step={0.1}
                unit="kW"
                onChange={setDemandKw}
                icon={Zap}
                color="blue"
                description="Target electrical load consumption"
              />

              <SimulationSlider
                label="Solar PV Generation"
                value={solarKw}
                min={0.0}
                max={10.0}
                step={0.1}
                unit="kW"
                onChange={setSolarKw}
                icon={Sun}
                color="green"
                description="Photovoltaic power available"
              />

              <SimulationSlider
                label="Battery State of Charge (SOC)"
                value={batterySoc}
                min={10.0}
                max={100.0}
                step={1.0}
                unit="%"
                onChange={setBatterySoc}
                icon={BatteryCharging}
                color="indigo"
                description="Current stored BESS energy"
              />

              <SimulationSlider
                label="Grid Electricity Price"
                value={gridPrice}
                min={2.0}
                max={15.0}
                step={0.5}
                unit="₹/kWh"
                onChange={setGridPrice}
                icon={IndianRupee}
                color="amber"
                description="Utility main grid tariff"
              />
            </div>
          </div>

          <button
            onClick={executeSimulation}
            disabled={loading}
            className="w-full py-3.5 px-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-md hover:shadow-lg transition-all flex items-center justify-center space-x-2 text-sm"
          >
            <Play className={`w-4 h-4 fill-current ${loading ? 'animate-spin' : ''}`} />
            <span>{loading ? 'Solving EMS Allocation...' : 'Run Simulation'}</span>
          </button>
        </div>

        {/* Right Side: Simulation Result (7 Columns) */}
        <div className="lg:col-span-7 space-y-6">
          {result ? (
            <>
              {/* Summary Overview Cards */}
              <div className="bg-white rounded-xl border border-slate-200/80 p-6 shadow-sm">
                <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4 pb-2 border-b border-slate-100">
                  Simulation Outcome & Allocation
                </h4>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
                  <div className="bg-slate-50 rounded-lg p-3 border border-slate-100">
                    <span className="text-[11px] font-semibold text-slate-500 uppercase">Demand</span>
                    <p className="text-lg font-bold text-slate-900 mt-0.5">{result.demand_kw.toFixed(2)} kW</p>
                  </div>
                  <div className="bg-slate-50 rounded-lg p-3 border border-slate-100">
                    <span className="text-[11px] font-semibold text-slate-500 uppercase">Solar Avail</span>
                    <p className="text-lg font-bold text-emerald-600 mt-0.5">{result.solar_kw.toFixed(2)} kW</p>
                  </div>
                  <div className="bg-slate-50 rounded-lg p-3 border border-slate-100">
                    <span className="text-[11px] font-semibold text-slate-500 uppercase">Deficit</span>
                    <p className="text-lg font-bold text-slate-900 mt-0.5">{result.deficit_kw.toFixed(2)} kW</p>
                  </div>
                  <div className="bg-slate-50 rounded-lg p-3 border border-slate-100">
                    <span className="text-[11px] font-semibold text-slate-500 uppercase">Grid Tariff</span>
                    <p className="text-lg font-bold text-amber-600 mt-0.5">₹{result.grid_price.toFixed(2)}</p>
                  </div>
                </div>

                {/* Energy Allocation Breakdown */}
                <h5 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-3">
                  Optimal Power Dispatch Breakdown
                </h5>
                <div className="space-y-3">
                  {/* Solar Allocation */}
                  <div>
                    <div className="flex justify-between items-center text-xs font-semibold mb-1">
                      <span className="text-emerald-700 flex items-center space-x-1.5">
                        <Sun className="w-4 h-4 text-emerald-500" />
                        <span>Solar PV Supply</span>
                      </span>
                      <span className="text-slate-900">{result.solar_to_load_kw.toFixed(2)} kW</span>
                    </div>
                    <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                      <div
                        className="bg-emerald-500 h-full rounded-full transition-all duration-500"
                        style={{ width: `${Math.min(100, (result.solar_to_load_kw / result.demand_kw) * 100)}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* Battery Allocation */}
                  <div>
                    <div className="flex justify-between items-center text-xs font-semibold mb-1">
                      <span className="text-blue-700 flex items-center space-x-1.5">
                        <BatteryCharging className="w-4 h-4 text-blue-500" />
                        <span>Battery Discharge Supply</span>
                      </span>
                      <span className="text-slate-900">{result.battery_to_load_kw.toFixed(2)} kW</span>
                    </div>
                    <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                      <div
                        className="bg-blue-500 h-full rounded-full transition-all duration-500"
                        style={{ width: `${Math.min(100, (result.battery_to_load_kw / result.demand_kw) * 100)}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* Grid Import Allocation */}
                  <div>
                    <div className="flex justify-between items-center text-xs font-semibold mb-1">
                      <span className="text-amber-700 flex items-center space-x-1.5">
                        <Zap className="w-4 h-4 text-amber-500" />
                        <span>Main Grid Import</span>
                      </span>
                      <span className="text-slate-900">{result.grid_power_kw.toFixed(2)} kW</span>
                    </div>
                    <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                      <div
                        className="bg-amber-500 h-full rounded-full transition-all duration-500"
                        style={{ width: `${Math.min(100, (result.grid_power_kw / result.demand_kw) * 100)}%` }}
                      ></div>
                    </div>
                  </div>
                </div>

                {/* Financial Summary Row */}
                <div className="mt-6 pt-4 border-t border-slate-100 grid grid-cols-2 gap-4">
                  <div className="bg-blue-50/60 p-3 rounded-lg border border-blue-100">
                    <span className="text-[11px] font-semibold text-blue-800 uppercase">Estimated Hourly Cost</span>
                    <p className="text-xl font-bold text-blue-900 mt-0.5">₹{result.estimated_cost.toFixed(2)}</p>
                  </div>
                  <div className="bg-slate-50 p-3 rounded-lg border border-slate-200">
                    <span className="text-[11px] font-semibold text-slate-600 uppercase">Baseline Unoptimized Grid Cost</span>
                    <p className="text-xl font-bold text-slate-700 mt-0.5">₹{result.alternative_grid_cost.toFixed(2)}</p>
                  </div>
                </div>
              </div>

              {/* AI Recommendation Card */}
              <RecommendationCard
                title="Simulation Recommendation"
                recommendation={result.recommendation}
              />
            </>
          ) : (
            <div className="bg-white rounded-xl border border-slate-200/80 p-12 text-center text-slate-400">
              Loading simulation results...
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Simulation;
