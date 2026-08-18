import React from 'react';
import { ShieldCheck, ShieldAlert, AlertTriangle, Info } from 'lucide-react';

interface RiskIndicatorProps {
  riskScore: number;
  riskLevel: 'LOW' | 'MEDIUM' | 'HIGH';
  historicalProbability: number;
  currentDelayMinutes: number;
  deadlineBreached: boolean;
  compact?: boolean;
}

export const RiskIndicator: React.FC<RiskIndicatorProps> = ({
  riskScore,
  riskLevel,
  historicalProbability,
  currentDelayMinutes,
  deadlineBreached,
  compact = false
}) => {
  const badgeColors = {
    LOW: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
    MEDIUM: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
    HIGH: 'bg-red-500/20 text-red-300 border-red-500/40'
  };

  const icons = {
    LOW: <ShieldCheck className="w-4 h-4 text-emerald-400" />,
    MEDIUM: <AlertTriangle className="w-4 h-4 text-amber-400" />,
    HIGH: <ShieldAlert className="w-4 h-4 text-red-400" />
  };

  if (compact) {
    return (
      <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-xs font-bold ${badgeColors[riskLevel]}`}>
        {icons[riskLevel]}
        <span>{riskLevel} RISK ({riskScore}%)</span>
      </div>
    );
  }

  return (
    <div className="p-3.5 rounded-xl bg-slate-800/80 border border-slate-700/80 space-y-2.5">
      
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
          <Info className="w-3.5 h-3.5 text-cyan-400" />
          RISK ANALYSIS BREAKDOWN
        </span>
        <div className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border text-xs font-bold ${badgeColors[riskLevel]}`}>
          {icons[riskLevel]}
          <span>{riskLevel} RISK</span>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2 text-center text-xs">
        <div className="p-2 rounded-lg bg-slate-900/60 border border-slate-700/50">
          <span className="block text-[10px] text-slate-400 uppercase font-mono">Historical Rate</span>
          <span className="font-bold text-slate-200">{historicalProbability}%</span>
        </div>

        <div className="p-2 rounded-lg bg-slate-900/60 border border-slate-700/50">
          <span className="block text-[10px] text-slate-400 uppercase font-mono">Current Delay</span>
          <span className={`font-bold ${currentDelayMinutes > 0 ? 'text-red-400' : 'text-emerald-400'}`}>
            {currentDelayMinutes} min
          </span>
        </div>

        <div className="p-2 rounded-lg bg-slate-900/60 border border-slate-700/50">
          <span className="block text-[10px] text-slate-400 uppercase font-mono">Deadline Risk</span>
          <span className={`font-bold ${deadlineBreached ? 'text-red-400' : 'text-emerald-400'}`}>
            {deadlineBreached ? 'HIGH' : 'LOW'}
          </span>
        </div>
      </div>

    </div>
  );
};
