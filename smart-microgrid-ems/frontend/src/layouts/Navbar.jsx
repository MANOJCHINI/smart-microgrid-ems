import React from 'react';
import { Activity, Clock, RefreshCw, UserCheck, ShieldCheck } from 'lucide-react';

const Navbar = ({ pageTitle, subtitle, onRefresh, isRefreshing, operatorUser }) => {
  const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  return (
    <header className="bg-white border-b border-slate-200/80 sticky top-0 z-20 px-8 py-4 flex items-center justify-between shadow-2xs">
      <div>
        <h2 className="text-xl font-bold text-slate-900 tracking-tight">{pageTitle}</h2>
        {subtitle && <p className="text-xs text-slate-500 mt-0.5">{subtitle}</p>}
      </div>

      <div className="flex items-center space-x-4">
        {/* System Clock & Connection Badge */}
        <div className="hidden sm:flex items-center space-x-2 text-xs font-medium text-slate-600 bg-slate-100/80 px-3 py-1.5 rounded-lg border border-slate-200">
          <Clock className="w-3.5 h-3.5 text-slate-500" />
          <span>{now}</span>
        </div>

        <div className="flex items-center space-x-1.5 text-xs font-semibold text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-200">
          <Activity className="w-3.5 h-3.5 text-emerald-500 animate-pulse" />
          <span>EMS Engine Active</span>
        </div>

        <button
          onClick={onRefresh}
          disabled={isRefreshing}
          className="p-2 text-slate-500 hover:text-slate-700 hover:bg-slate-100 rounded-lg border border-slate-200 transition-colors"
          title="Refresh Data"
        >
          <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin text-blue-600' : ''}`} />
        </button>

        {/* Operator User Profile avatar */}
        <div className="flex items-center space-x-2.5 pl-2 border-l border-slate-200">
          <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-xs shadow-2xs">
            OP
          </div>
          <div className="hidden md:block">
            <p className="text-xs font-bold text-slate-900 leading-tight">
              {operatorUser?.name || 'Operator John Doe'}
            </p>
            <p className="text-[10px] text-emerald-600 font-semibold">
              {operatorUser?.role || 'Authorized Energy Manager'}
            </p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
