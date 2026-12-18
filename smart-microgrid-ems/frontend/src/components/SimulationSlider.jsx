import React from 'react';

const SimulationSlider = ({ label, value, min, max, step = 0.1, unit, onChange, icon: Icon, color = "blue", description }) => {
  const accentColors = {
    blue: "accent-blue-600 text-blue-600 bg-blue-50 border-blue-100",
    green: "accent-emerald-600 text-emerald-600 bg-emerald-50 border-emerald-100",
    amber: "accent-amber-600 text-amber-600 bg-amber-50 border-amber-100",
    indigo: "accent-indigo-600 text-indigo-600 bg-indigo-50 border-indigo-100",
  };

  const scheme = accentColors[color] || accentColors.blue;

  return (
    <div className="bg-slate-50/70 rounded-xl p-4 border border-slate-200/70">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center space-x-2">
          {Icon && (
            <div className={`p-1.5 rounded-md border ${scheme}`}>
              <Icon className="w-4 h-4" />
            </div>
          )}
          <div>
            <label className="text-xs font-semibold text-slate-800 uppercase tracking-wide">{label}</label>
            {description && <p className="text-[11px] text-slate-500">{description}</p>}
          </div>
        </div>
        <div className="flex items-baseline space-x-1 bg-white py-1 px-3 rounded-lg border border-slate-200 shadow-2xs">
          <span className="text-base font-bold text-slate-900">{value}</span>
          <span className="text-xs font-medium text-slate-500">{unit}</span>
        </div>
      </div>

      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className={`w-full h-2 rounded-lg bg-slate-200 appearance-none cursor-pointer ${scheme}`}
      />

      <div className="flex justify-between items-center text-[10px] font-medium text-slate-400 mt-1">
        <span>{min} {unit}</span>
        <span>{max} {unit}</span>
      </div>
    </div>
  );
};

export default SimulationSlider;
