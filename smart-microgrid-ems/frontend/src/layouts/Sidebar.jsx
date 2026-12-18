import React from 'react';
import { LayoutDashboard, TrendingUp, Cpu, Sliders, BarChart3, LogOut, Zap, ShieldCheck } from 'lucide-react';

const Sidebar = ({ activeTab, setActiveTab, onLogout, operatorUser }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'predictions', label: 'Predictions & Upload', icon: TrendingUp },
    { id: 'management', label: 'Energy Management', icon: Cpu },
    { id: 'simulation', label: 'Interactive Simulation', icon: Sliders },
    { id: 'analytics', label: 'Reports & Analytics', icon: BarChart3 },
  ];

  return (
    <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col h-screen fixed left-0 top-0 z-30 border-r border-slate-800">
      {/* Branding */}
      <div className="p-6 border-b border-slate-800/80">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 bg-gradient-to-tr from-emerald-500 to-blue-600 rounded-xl shadow-md text-white">
            <Zap className="w-6 h-6 fill-current" />
          </div>
          <div>
            <h1 className="text-base font-bold text-white tracking-tight leading-tight">Smart Microgrid</h1>
            <p className="text-[11px] font-medium text-emerald-400 tracking-wide uppercase">Energy Management System</p>
          </div>
        </div>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 px-3 py-6 space-y-1.5 overflow-y-auto">
        <div className="px-3 mb-2 text-[10px] font-semibold uppercase tracking-wider text-slate-500">
          Core Operations
        </div>

        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center space-x-3 px-3.5 py-3 rounded-xl text-sm font-medium transition-all ${
                isActive
                  ? 'bg-blue-600 text-white shadow-sm shadow-blue-500/30'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-slate-400'}`} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Footer Info & Operator Profile */}
      <div className="p-4 border-t border-slate-800/80 bg-slate-950/40">
        <div className="px-3 py-2.5 mb-3 bg-slate-800/50 rounded-lg border border-slate-700/50 text-xs">
          <div className="flex items-center space-x-1.5 text-emerald-400 font-bold mb-0.5">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>{operatorUser?.name || 'Operator Active'}</span>
          </div>
          <p className="text-[11px] text-slate-400">{operatorUser?.role || 'Authorized Energy Operator'}</p>
        </div>

        <button
          onClick={onLogout}
          className="w-full flex items-center space-x-2 px-3 py-2 text-xs font-medium text-slate-400 hover:text-rose-400 hover:bg-slate-800/40 rounded-lg transition-colors"
        >
          <LogOut className="w-4 h-4" />
          <span>Logout Operator Session</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
