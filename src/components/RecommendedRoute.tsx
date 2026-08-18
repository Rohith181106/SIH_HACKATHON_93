import React from 'react';
import { 
  Sparkles, 
  Clock, 
  DollarSign, 
  Shuffle, 
  Footprints, 
  ArrowRight, 
  CheckCircle2, 
  HelpCircle,
  AlertTriangle
} from 'lucide-react';
import { CandidateRoute } from '../types/journey';
import { RiskIndicator } from './RiskIndicator';

interface RecommendedRouteProps {
  route: CandidateRoute;
  onOpenScoreBreakdown: (route: CandidateRoute) => void;
  onSelectMap: () => void;
}

export const RecommendedRoute: React.FC<RecommendedRouteProps> = ({
  route,
  onOpenScoreBreakdown,
  onSelectMap
}) => {
  return (
    <div className="p-6 rounded-2xl bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 border-2 border-emerald-500/60 shadow-2xl relative overflow-hidden space-y-5">
      
      {/* Top Banner Tag */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-800">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-extrabold tracking-wide uppercase shadow-lg shadow-emerald-500/10">
          <Sparkles className="w-4 h-4 text-emerald-400" />
          <span>⭐ AI RECOMMENDED ROUTE</span>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-mono text-slate-400">Utility Score:</span>
          <span className="px-2.5 py-1 rounded-lg bg-emerald-500 text-slate-950 font-extrabold text-sm shadow-md">
            {route.utilityScore} / 100
          </span>
        </div>
      </div>

      {/* Title & Tagline */}
      <div>
        <h3 className="text-xl font-extrabold text-white tracking-tight">
          {route.title}
        </h3>
        <p className="text-xs text-slate-400 mt-1">{route.tagline}</p>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        
        {/* Expected Arrival */}
        <div className="p-3.5 rounded-xl bg-slate-800/80 border border-slate-700/80">
          <div className="flex items-center gap-1.5 text-xs text-slate-400 font-mono mb-1">
            <Clock className="w-3.5 h-3.5 text-cyan-400" />
            <span>EXPECTED ARRIVAL</span>
          </div>
          <p className="text-lg font-extrabold text-white">{route.expectedArrivalTime}</p>
          <p className="text-[11px] text-slate-400">Duration: {route.totalTimeMinutes} min</p>
        </div>

        {/* Total Cost */}
        <div className="p-3.5 rounded-xl bg-slate-800/80 border border-slate-700/80">
          <div className="flex items-center gap-1.5 text-xs text-slate-400 font-mono mb-1">
            <DollarSign className="w-3.5 h-3.5 text-emerald-400" />
            <span>TOTAL FARE</span>
          </div>
          <p className="text-lg font-extrabold text-white">₹{route.totalCostINR}</p>
          <p className="text-[11px] text-slate-400">Per Passenger</p>
        </div>

        {/* Transfers */}
        <div className="p-3.5 rounded-xl bg-slate-800/80 border border-slate-700/80">
          <div className="flex items-center gap-1.5 text-xs text-slate-400 font-mono mb-1">
            <Shuffle className="w-3.5 h-3.5 text-purple-400" />
            <span>TRANSFERS</span>
          </div>
          <p className="text-lg font-extrabold text-white">{route.totalTransfers}</p>
          <p className="text-[11px] text-slate-400">{route.totalTransfers === 0 ? 'Direct Route' : '1 Connection'}</p>
        </div>

        {/* Walking Distance */}
        <div className="p-3.5 rounded-xl bg-slate-800/80 border border-slate-700/80">
          <div className="flex items-center gap-1.5 text-xs text-slate-400 font-mono mb-1">
            <Footprints className="w-3.5 h-3.5 text-amber-400" />
            <span>WALKING</span>
          </div>
          <p className="text-lg font-extrabold text-white">{route.totalWalkingDistanceKm} km</p>
          <p className="text-[11px] text-slate-400">Station transfers</p>
        </div>

      </div>

      {/* AI Recommendation Rationale Box */}
      <div className="p-4 rounded-xl bg-cyan-950/40 border border-cyan-500/30 space-y-2">
        <div className="flex items-center gap-2 text-cyan-300 text-xs font-bold uppercase font-mono">
          <CheckCircle2 className="w-4 h-4 text-cyan-400" />
          <span>AI DECISION RATIONALE</span>
        </div>
        <p className="text-xs text-cyan-100/90 leading-relaxed font-medium">
          "{route.explanation}"
        </p>
      </div>

      {/* Risk Indicator & Action Buttons */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
        <RiskIndicator
          riskScore={route.riskScore}
          riskLevel={route.riskLevel}
          historicalProbability={route.historicalDelayProbability}
          currentDelayMinutes={route.currentDelayMinutes}
          deadlineBreached={route.deadlineBreached}
          compact
        />

        <div className="flex items-center gap-2">
          <button
            onClick={() => onOpenScoreBreakdown(route)}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition-all"
          >
            <HelpCircle className="w-3.5 h-3.5 text-cyan-400" />
            Scoring Math
          </button>

          <button
            onClick={onSelectMap}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-extrabold shadow-lg shadow-emerald-600/20 transition-all"
          >
            View on Map
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

    </div>
  );
};
