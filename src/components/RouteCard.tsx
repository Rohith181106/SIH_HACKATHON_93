import React from 'react';
import { 
  Clock, 
  DollarSign, 
  Shuffle, 
  Footprints, 
  AlertTriangle, 
  ChevronRight, 
  BarChart2 
} from 'lucide-react';
import { CandidateRoute } from '../types/journey';
import { RiskIndicator } from './RiskIndicator';

interface RouteCardProps {
  route: CandidateRoute;
  isSelected: boolean;
  onSelect: () => void;
  onOpenScoreBreakdown: (route: CandidateRoute) => void;
}

export const RouteCard: React.FC<RouteCardProps> = ({
  route,
  isSelected,
  onSelect,
  onOpenScoreBreakdown
}) => {
  return (
    <div 
      onClick={onSelect}
      className={`p-5 rounded-2xl border transition-all cursor-pointer space-y-4 ${
        isSelected
          ? 'bg-slate-900 border-cyan-500 ring-2 ring-cyan-500/40 shadow-xl'
          : 'bg-slate-900/60 border-slate-800 hover:bg-slate-900 hover:border-slate-700'
      }`}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono text-cyan-400 font-bold uppercase">{route.id.toUpperCase()}</span>
            {route.deadlineBreached && (
              <span className="px-2 py-0.5 rounded bg-red-500/20 text-red-300 border border-red-500/30 text-[10px] font-bold">
                ⚠️ DEADLINE BREACHED
              </span>
            )}
          </div>
          <h4 className="text-base font-bold text-white mt-0.5">{route.title}</h4>
          <p className="text-xs text-slate-400 mt-0.5">{route.tagline}</p>
        </div>

        <div className="text-right shrink-0">
          <span className="text-xs font-mono text-slate-400 block">Utility Score</span>
          <span className={`text-base font-extrabold ${route.utilityScore > 75 ? 'text-emerald-400' : route.utilityScore > 50 ? 'text-cyan-400' : 'text-amber-400'}`}>
            {route.utilityScore} / 100
          </span>
        </div>
      </div>

      {/* Multimodal Steps Preview */}
      <div className="flex items-center gap-2 flex-wrap text-xs">
        {route.segments.map((seg, idx) => (
          <React.Fragment key={seg.id}>
            {idx > 0 && <span className="text-slate-500 font-bold">→</span>}
            <span className={`px-2.5 py-1 rounded-lg border font-medium flex items-center gap-1.5 ${
              seg.isDisrupted 
                ? 'bg-red-500/10 border-red-500/30 text-red-300' 
                : 'bg-slate-800 border-slate-700 text-slate-200'
            }`}>
              <span>{seg.mode === 'train' ? '🚆' : seg.mode === 'bus' ? '🚌' : '🚇'}</span>
              <span>{seg.transportName}</span>
              {seg.currentDelayMinutes > 0 && (
                <span className="font-bold text-red-400 text-[10px]">(+{seg.currentDelayMinutes}m)</span>
              )}
            </span>
          </React.Fragment>
        ))}
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-4 gap-2 text-center text-xs pt-1">
        <div className="p-2 rounded-lg bg-slate-950/60 border border-slate-800">
          <span className="block text-[10px] text-slate-400 font-mono">Time</span>
          <span className="font-extrabold text-white">{route.totalTimeMinutes}m</span>
        </div>

        <div className="p-2 rounded-lg bg-slate-950/60 border border-slate-800">
          <span className="block text-[10px] text-slate-400 font-mono">Arrival</span>
          <span className="font-extrabold text-white">{route.expectedArrivalTime}</span>
        </div>

        <div className="p-2 rounded-lg bg-slate-950/60 border border-slate-800">
          <span className="block text-[10px] text-slate-400 font-mono">Fare</span>
          <span className="font-extrabold text-white">₹{route.totalCostINR}</span>
        </div>

        <div className="p-2 rounded-lg bg-slate-950/60 border border-slate-800">
          <span className="block text-[10px] text-slate-400 font-mono">Transfers</span>
          <span className="font-extrabold text-white">{route.totalTransfers}</span>
        </div>
      </div>

      {/* Risk Footer */}
      <div className="flex items-center justify-between pt-2 border-t border-slate-800/80">
        <RiskIndicator
          riskScore={route.riskScore}
          riskLevel={route.riskLevel}
          historicalProbability={route.historicalDelayProbability}
          currentDelayMinutes={route.currentDelayMinutes}
          deadlineBreached={route.deadlineBreached}
          compact
        />

        <button
          onClick={(e) => {
            e.stopPropagation();
            onOpenScoreBreakdown(route);
          }}
          className="flex items-center gap-1 text-xs text-cyan-400 hover:text-cyan-300 font-semibold"
        >
          <BarChart2 className="w-3.5 h-3.5" />
          Score Math
        </button>
      </div>

    </div>
  );
};
