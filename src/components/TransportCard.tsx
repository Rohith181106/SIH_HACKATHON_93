import React from 'react';
import { Train, Bus, Clock, DollarSign, AlertTriangle, ShieldCheck } from 'lucide-react';
import { TransportItem } from '../types/journey';

interface TransportCardProps {
  item: TransportItem;
}

export const TransportCard: React.FC<TransportCardProps> = ({ item }) => {
  const isTrain = item.mode === 'train';

  return (
    <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition-all space-y-4 shadow-xl">
      
      {/* Header */}
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-white ${
            isTrain ? 'bg-blue-600' : item.mode === 'bus' ? 'bg-emerald-600' : 'bg-purple-600'
          }`}>
            {isTrain ? <Train className="w-5 h-5" /> : <Bus className="w-5 h-5" />}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold text-cyan-400 bg-cyan-500/10 border border-cyan-500/30 px-2 py-0.5 rounded">
                ID: {item.id}
              </span>
              <span className="text-xs font-mono uppercase text-slate-400 font-semibold">{item.mode}</span>
            </div>
            <h4 className="text-base font-bold text-white mt-1">{item.name}</h4>
          </div>
        </div>

        <span className={`px-2.5 py-1 rounded-full text-xs font-bold border ${
          item.currentDelayMinutes > 0
            ? 'bg-red-500/20 text-red-300 border-red-500/40 animate-pulse'
            : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
        }`}>
          {item.currentDelayMinutes > 0 ? `⚠️ DELAYED (+${item.currentDelayMinutes}m)` : '🟢 ON TIME'}
        </span>
      </div>

      {/* Route & Times */}
      <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800/80 text-xs space-y-2">
        <div className="flex items-center justify-between font-medium text-slate-200">
          <span>{item.origin}</span>
          <span className="text-cyan-400 font-bold">→</span>
          <span>{item.destination}</span>
        </div>
        <div className="flex items-center justify-between text-slate-400 text-[11px] pt-1 border-t border-slate-800">
          <span>Dep: <strong className="text-white">{item.scheduledDeparture}</strong></span>
          <span>Arr: <strong className="text-white">{item.scheduledArrival}</strong></span>
          <span>Duration: <strong className="text-white">{item.durationMinutes} min</strong></span>
        </div>
      </div>

      {/* Numerical Metrics Grid */}
      <div className="grid grid-cols-3 gap-2 text-center text-xs">
        <div className="p-2.5 rounded-xl bg-slate-800/60 border border-slate-700/60">
          <span className="block text-[10px] text-slate-400 font-mono">Historical Risk</span>
          <span className="font-extrabold text-white">{item.historicalDelayProbability}%</span>
        </div>

        <div className="p-2.5 rounded-xl bg-slate-800/60 border border-slate-700/60">
          <span className="block text-[10px] text-slate-400 font-mono">Ticket Cost</span>
          <span className="font-extrabold text-emerald-400">₹{item.costINR}</span>
        </div>

        <div className="p-2.5 rounded-xl bg-slate-800/60 border border-slate-700/60">
          <span className="block text-[10px] text-slate-400 font-mono">Availability</span>
          <span className="font-bold text-slate-200 text-[11px]">{item.capacityStatus || 'High'}</span>
        </div>
      </div>

      {item.disruptionReason && (
        <p className="text-[11px] text-amber-300/80 bg-amber-500/10 border border-amber-500/20 p-2.5 rounded-lg flex items-center gap-1.5">
          <AlertTriangle className="w-3.5 h-3.5 text-amber-400 shrink-0" />
          <span>Note: {item.disruptionReason}</span>
        </p>
      )}

    </div>
  );
};
