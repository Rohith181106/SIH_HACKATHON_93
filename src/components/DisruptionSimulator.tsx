import React from 'react';
import { AlertTriangle, RefreshCw, Zap, Sliders, ShieldAlert } from 'lucide-react';
import { DisruptionState } from '../types/journey';

interface DisruptionSimulatorProps {
  disruptionState: DisruptionState;
  onSimulateTrainDelay: (minutes: number) => void;
  onSimulateSignalFailure: () => void;
  onResetDisruptions: () => void;
}

export const DisruptionSimulator: React.FC<DisruptionSimulatorProps> = ({
  disruptionState,
  onSimulateTrainDelay,
  onSimulateSignalFailure,
  onResetDisruptions
}) => {
  const isTrainDelayed = disruptionState.trainDelayMinutes > 0;

  return (
    <div className="p-5 rounded-2xl bg-gradient-to-r from-slate-900 via-slate-900/95 to-slate-900 border border-slate-700/80 shadow-2xl backdrop-blur-md space-y-4">
      
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-lg bg-amber-500/20 text-amber-400">
            <Sliders className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-extrabold text-white flex items-center gap-2">
              Disruption Simulator Control
              <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-amber-500/10 border border-amber-500/30 text-amber-400 font-bold uppercase">
                Hackathon Demo Tool
              </span>
            </h3>
            <p className="text-xs text-slate-400">Simulate network delays to observe real-time algorithmic journey rerouting.</p>
          </div>
        </div>

        <button
          onClick={onResetDisruptions}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold border border-slate-700 transition-all"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          Reset All Delays
        </button>
      </div>

      {/* Preset Disruption Scenario Action Buttons */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-1">
        
        {/* Scenario 1: Train +40 min delay */}
        <button
          onClick={() => onSimulateTrainDelay(40)}
          className={`p-3 rounded-xl border text-left transition-all flex items-start gap-3 ${
            disruptionState.trainDelayMinutes === 40
              ? 'bg-red-500/20 border-red-500 text-red-200 ring-2 ring-red-500/40'
              : 'bg-slate-800/80 border-slate-700/80 hover:border-amber-500/50 text-slate-300'
          }`}
        >
          <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
          <div>
            <div className="flex items-center gap-1">
              <span className="text-xs font-bold text-white">Simulate Train Delay</span>
              <span className="px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-300 text-[10px] font-mono font-bold">+40 MIN</span>
            </div>
            <p className="text-[11px] text-slate-400 mt-0.5">Brindavan Express (T101) delayed near Arakkonam.</p>
          </div>
        </button>

        {/* Scenario 2: Severe Train +60 min delay */}
        <button
          onClick={() => onSimulateTrainDelay(60)}
          className={`p-3 rounded-xl border text-left transition-all flex items-start gap-3 ${
            disruptionState.trainDelayMinutes === 60
              ? 'bg-red-500/20 border-red-500 text-red-200 ring-2 ring-red-500/40'
              : 'bg-slate-800/80 border-slate-700/80 hover:border-red-500/50 text-slate-300'
          }`}
        >
          <ShieldAlert className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
          <div>
            <div className="flex items-center gap-1">
              <span className="text-xs font-bold text-white">Severe Rail Disruption</span>
              <span className="px-1.5 py-0.2 rounded bg-red-500/20 text-red-300 text-[10px] font-mono font-bold">+60 MIN</span>
            </div>
            <p className="text-[11px] text-slate-400 mt-0.5">Major track delay. Train breaches 10:00 AM deadline.</p>
          </div>
        </button>

        {/* Scenario 3: Signal Failure */}
        <button
          onClick={onSimulateSignalFailure}
          className={`p-3 rounded-xl border text-left transition-all flex items-start gap-3 ${
            disruptionState.signalFailure
              ? 'bg-purple-500/20 border-purple-500 text-purple-200 ring-2 ring-purple-500/40'
              : 'bg-slate-800/80 border-slate-700/80 hover:border-purple-500/50 text-slate-300'
          }`}
        >
          <Zap className="w-5 h-5 text-purple-400 shrink-0 mt-0.5" />
          <div>
            <div className="flex items-center gap-1">
              <span className="text-xs font-bold text-white">Rail Signal Failure</span>
              <span className="px-1.5 py-0.2 rounded bg-purple-500/20 text-purple-300 text-[10px] font-mono font-bold">FAILURE</span>
            </div>
            <p className="text-[11px] text-slate-400 mt-0.5">Full track hold. Forces rerouting to Highway Bus bypass.</p>
          </div>
        </button>

        {/* Reset / On Time */}
        <button
          onClick={onResetDisruptions}
          className={`p-3 rounded-xl border text-left transition-all flex items-start gap-3 ${
            !isTrainDelayed && !disruptionState.signalFailure
              ? 'bg-emerald-500/20 border-emerald-500 text-emerald-200 ring-2 ring-emerald-500/40'
              : 'bg-slate-800/80 border-slate-700/80 hover:border-emerald-500/50 text-slate-300'
          }`}
        >
          <RefreshCw className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
          <div>
            <div className="flex items-center gap-1">
              <span className="text-xs font-bold text-white">Normal Operation</span>
              <span className="px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-300 text-[10px] font-mono font-bold">0 MIN</span>
            </div>
            <p className="text-[11px] text-slate-400 mt-0.5">All transport modes operating on schedule.</p>
          </div>
        </button>

      </div>

    </div>
  );
};
