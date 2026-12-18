import React from 'react';
import { Sparkles, CheckCircle2 } from 'lucide-react';

const RecommendationCard = ({ recommendation, title = "AI Energy Recommendation" }) => {
  return (
    <div className="bg-gradient-to-r from-blue-900 to-slate-900 text-white rounded-xl p-5 shadow-sm relative overflow-hidden">
      <div className="absolute right-0 top-0 translate-x-4 -translate-y-4 opacity-10 pointer-events-none">
        <Sparkles className="w-48 h-48" />
      </div>

      <div className="flex items-center space-x-2.5 mb-2.5">
        <div className="p-1.5 bg-blue-500/20 rounded-lg border border-blue-400/30 text-blue-300">
          <Sparkles className="w-4 h-4" />
        </div>
        <h3 className="text-sm font-semibold tracking-wide text-blue-100 uppercase">{title}</h3>
      </div>

      <div className="flex items-start space-x-3 mt-3">
        <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
        <p className="text-sm text-slate-200 leading-relaxed font-normal">
          {recommendation || "System operational. Energy generation and load demand are currently optimized."}
        </p>
      </div>
    </div>
  );
};

export default RecommendationCard;
