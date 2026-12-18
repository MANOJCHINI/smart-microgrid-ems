import React from 'react';

const StatusBadge = ({ label, value, type = 'success' }) => {
  const styles = {
    success: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    warning: 'bg-amber-50 text-amber-700 border-amber-200',
    info: 'bg-blue-50 text-blue-700 border-blue-200',
    neutral: 'bg-slate-100 text-slate-700 border-slate-200'
  };

  const badgeStyle = styles[type] || styles.neutral;

  return (
    <div className="flex items-center justify-between py-2 px-3 bg-slate-50/80 rounded-lg border border-slate-100">
      <span className="text-xs font-medium text-slate-600">{label}</span>
      <span className={`text-xs font-semibold px-2 py-0.5 rounded-full border ${badgeStyle}`}>
        {value}
      </span>
    </div>
  );
};

export default StatusBadge;
