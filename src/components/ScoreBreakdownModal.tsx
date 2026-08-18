import React from 'react';
import { X, Calculator, CheckCircle2, AlertTriangle } from 'lucide-react';
import { CandidateRoute } from '../types/journey';

interface ScoreBreakdownModalProps {
  route: CandidateRoute | null;
  onClose: () => void;
}

export const ScoreBreakdownModal: React.FC<ScoreBreakdownModalProps> = ({
  route,
  onClose
}) => {
  if (!route) return null;

  const { scoreBreakdown } = route;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-xl p-6 rounded-2xl bg-slate-900 border border-slate-700 shadow-2xl space-y-6">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-cyan-500/20 text-cyan-400">
              <Calculator className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-extrabold text-white">Algorithmic Scoring Breakdown</h3>
              <p className="text-xs text-slate-400">{route.title}</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Formula Explanation */}
        <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 text-xs font-mono text-cyan-300 space-y-1">
          <p className="font-bold text-white font-sans">Scoring Utility Equation:</p>
          <p>Score = w_time·Time + w_cost·Cost + w_transfers·Transfers + w_risk·Risk + w_walk·Walk - DeadlinePenalty</p>
        </div>

        {/* Score Components */}
        <div className="space-y-3">
          
          <div className="flex items-center justify-between p-3 rounded-xl bg-slate-800/60 border border-slate-700/60 text-xs">
            <span className="text-slate-300 font-semibold">Travel Time Component</span>
            <span className="font-extrabold text-white">{scoreBreakdown.timeScore} / 100</span>
          </div>

          <div className="flex items-center justify-between p-3 rounded-xl bg-slate-800/60 border border-slate-700/60 text-xs">
            <span className="text-slate-300 font-semibold">Ticket Cost Component</span>
            <span className="font-extrabold text-white">{scoreBreakdown.costScore} / 100</span>
          </div>

          <div className="flex items-center justify-between p-3 rounded-xl bg-slate-800/60 border border-slate-700/60 text-xs">
            <span className="text-slate-300 font-semibold">Transfer Simplicity Component</span>
            <span className="font-extrabold text-white">{scoreBreakdown.transfersScore} / 100</span>
          </div>

          <div className="flex items-center justify-between p-3 rounded-xl bg-slate-800/60 border border-slate-700/60 text-xs">
            <span className="text-slate-300 font-semibold">Disruption Risk Component (Inverse Risk)</span>
            <span className="font-extrabold text-white">{scoreBreakdown.riskScore} / 100</span>
          </div>

          <div className="flex items-center justify-between p-3 rounded-xl bg-slate-800/60 border border-slate-700/60 text-xs">
            <span className="text-slate-300 font-semibold">Walking Comfort Component</span>
            <span className="font-extrabold text-white">{scoreBreakdown.walkScore} / 100</span>
          </div>

          {scoreBreakdown.deadlinePenalty > 0 && (
            <div className="flex items-center justify-between p-3 rounded-xl bg-red-500/20 border border-red-500/40 text-xs text-red-300">
              <span className="font-bold flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4 text-red-400" />
                Target Arrival Deadline Penalty
              </span>
              <span className="font-extrabold">-{scoreBreakdown.deadlinePenalty} pts</span>
            </div>
          )}

        </div>

        {/* Total Score Footer */}
        <div className="flex items-center justify-between pt-3 border-t border-slate-800">
          <span className="text-sm font-bold text-slate-200">Final Calculated Utility Score</span>
          <span className="text-xl font-extrabold text-cyan-400 font-mono">
            {route.utilityScore} / 100
          </span>
        </div>

        <button
          onClick={onClose}
          className="w-full py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs transition-all"
        >
          Close Inspector
        </button>

      </div>
    </div>
  );
};
