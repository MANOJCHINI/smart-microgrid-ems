import React from 'react';
import { Sun, BatteryCharging, Zap, Home, ArrowDown, ArrowRight, ArrowLeft, ShieldCheck, Sparkles } from 'lucide-react';

const EnergyFlow = ({ solarKw = 0, batteryKw = 0, batteryAction = "IDLE", gridKw = 0, loadKw = 0, batterySoc = 74 }) => {
  const isSolarActive = solarKw > 0.05;
  const isBatteryActive = batteryKw > 0.05;
  const isGridActive = gridKw > 0.05;

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm relative overflow-hidden">
      {/* Background Accent Gradients */}
      <div className="absolute -right-16 -top-16 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute -left-16 -bottom-16 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-8">
        <div>
          <div className="flex items-center space-x-2">
            <Sparkles className="w-5 h-5 text-blue-600" />
            <h3 className="text-base font-bold text-slate-900">Real-Time Microgrid Energy Flow</h3>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Dynamic vector power flow diagram displaying live energy distribution
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <span className="text-xs font-semibold px-3 py-1 bg-emerald-50 text-emerald-700 rounded-full border border-emerald-200 flex items-center space-x-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
            <span>Live Sync</span>
          </span>
        </div>
      </div>

      {/* Main Energy Diagram Container */}
      <div className="max-w-3xl mx-auto py-2 px-4">
        {/* Top Node: Solar PV Generation */}
        <div className="flex justify-center mb-4">
          <div className={`w-60 rounded-2xl p-4 text-center border transition-all duration-300 ${
            isSolarActive 
              ? 'bg-gradient-to-b from-emerald-50 to-emerald-100/50 border-emerald-300 shadow-md ring-2 ring-emerald-400/20' 
              : 'bg-slate-50 border-slate-200 opacity-75'
          }`}>
            <div className="flex items-center justify-center space-x-2 font-bold text-slate-900 mb-1">
              <div className={`p-2 rounded-xl ${isSolarActive ? 'bg-emerald-500 text-white shadow-sm animate-pulse' : 'bg-slate-200 text-slate-500'}`}>
                <Sun className="w-5 h-5" />
              </div>
              <span className="text-sm">Solar PV Array</span>
            </div>
            <div className="text-2xl font-extrabold text-slate-900 mt-1">
              {solarKw.toFixed(2)} <span className="text-xs font-medium text-slate-500">kW</span>
            </div>
            <div className="text-[11px] font-semibold text-emerald-700 mt-1">
              {isSolarActive ? 'Photovoltaic Active' : 'Solar Idle'}
            </div>
          </div>
        </div>

        {/* Vertical Flow Connector: Solar to Load Hub */}
        <div className="flex justify-center -mt-2 mb-2">
          <div className="flex flex-col items-center">
            <div className={`h-8 w-1 ${isSolarActive ? 'bg-emerald-500 shadow-sm' : 'bg-slate-200'}`}></div>
            <div className={`p-1 rounded-full ${isSolarActive ? 'bg-emerald-500 text-white animate-bounce' : 'bg-slate-300 text-slate-600'}`}>
              <ArrowDown className="w-4 h-4" />
            </div>
            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border mt-1 ${
              isSolarActive ? 'bg-emerald-100 text-emerald-800 border-emerald-300' : 'bg-slate-100 text-slate-500 border-slate-200'
            }`}>
              {solarKw.toFixed(2)} kW
            </span>
          </div>
        </div>

        {/* Middle Row: Main Grid (Left) <---> Load Hub (Center) <---> Battery (Right) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center my-2">
          
          {/* Node Left: Utility Main Grid */}
          <div className={`rounded-2xl p-4 text-center border transition-all duration-300 ${
            isGridActive 
              ? 'bg-gradient-to-b from-amber-50 to-amber-100/50 border-amber-300 shadow-md ring-2 ring-amber-400/20' 
              : 'bg-slate-50 border-slate-200'
          }`}>
            <div className="flex items-center justify-center space-x-2 font-bold text-slate-900 mb-1">
              <div className={`p-2 rounded-xl ${isGridActive ? 'bg-amber-500 text-white shadow-sm' : 'bg-slate-200 text-slate-500'}`}>
                <Zap className="w-5 h-5" />
              </div>
              <span className="text-sm">Main Utility Grid</span>
            </div>
            <div className="text-2xl font-extrabold text-slate-900 mt-1">
              {gridKw.toFixed(2)} <span className="text-xs font-medium text-slate-500">kW</span>
            </div>
            <div className="text-[11px] font-semibold text-amber-700 mt-1">
              {isGridActive ? 'Importing Grid Power' : 'Zero Grid Purchase'}
            </div>
          </div>

          {/* Center Hub Node: Electrical Load */}
          <div className="bg-gradient-to-b from-slate-900 to-navy-950 text-white rounded-2xl p-6 text-center shadow-xl border border-slate-800 relative ring-4 ring-blue-500/20">
            <div className="inline-flex p-3 bg-blue-600/30 rounded-2xl border border-blue-400/30 text-blue-300 mb-2">
              <Home className="w-7 h-7" />
            </div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-blue-200">Total Electrical Load</h4>
            <div className="text-3xl font-black text-white mt-1 tracking-tight">
              {loadKw.toFixed(2)} <span className="text-sm font-semibold text-blue-300">kW</span>
            </div>
            <div className="mt-2 text-[11px] text-emerald-400 font-semibold bg-emerald-950/60 py-1 px-3 rounded-full inline-block border border-emerald-800/60">
              100% Demand Satisfied
            </div>
          </div>

          {/* Node Right: Battery BESS Storage */}
          <div className={`rounded-2xl p-4 text-center border transition-all duration-300 ${
            isBatteryActive 
              ? 'bg-gradient-to-b from-blue-50 to-blue-100/50 border-blue-300 shadow-md ring-2 ring-blue-400/20' 
              : 'bg-slate-50 border-slate-200'
          }`}>
            <div className="flex items-center justify-center space-x-2 font-bold text-slate-900 mb-1">
              <div className={`p-2 rounded-xl ${isBatteryActive ? 'bg-blue-600 text-white shadow-sm' : 'bg-slate-200 text-slate-500'}`}>
                <BatteryCharging className="w-5 h-5" />
              </div>
              <span className="text-sm">Battery (BESS)</span>
            </div>
            <div className="text-2xl font-extrabold text-slate-900 mt-1">
              {batteryKw.toFixed(2)} <span className="text-xs font-medium text-slate-500">kW</span>
            </div>
            <div className="flex items-center justify-center space-x-1.5 mt-1">
              <span className="text-xs font-bold text-slate-700">SOC: {batterySoc}%</span>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${
                batteryAction === "CHARGING" ? 'bg-emerald-100 text-emerald-800' : (batteryAction === "DISCHARGING" ? 'bg-blue-100 text-blue-800' : 'bg-slate-200 text-slate-700')
              }`}>
                {batteryAction}
              </span>
            </div>
          </div>

        </div>

        {/* Horizontal Connector Badges */}
        <div className="hidden md:flex justify-between items-center px-16 -mt-16 mb-8 pointer-events-none">
          <div className="flex items-center space-x-1 bg-amber-50 px-2 py-0.5 rounded border border-amber-200 text-[10px] font-bold text-amber-800">
            <span>{gridKw.toFixed(2)} kW</span>
            <ArrowRight className="w-3 h-3 text-amber-600" />
          </div>
          <div className="flex items-center space-x-1 bg-blue-50 px-2 py-0.5 rounded border border-blue-200 text-[10px] font-bold text-blue-800">
            <ArrowLeft className="w-3 h-3 text-blue-600" />
            <span>{batteryKw.toFixed(2)} kW</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EnergyFlow;
