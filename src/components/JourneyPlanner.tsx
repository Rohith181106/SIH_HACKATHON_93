import React from 'react';
import { 
  MapPin, 
  Clock, 
  Search, 
  Zap, 
  DollarSign, 
  Footprints, 
  Shuffle, 
  ShieldCheck 
} from 'lucide-react';
import { TravelPriority, JourneyQueryParams } from '../types/journey';

interface JourneyPlannerProps {
  queryParams: JourneyQueryParams;
  setQueryParams: React.Dispatch<React.SetStateAction<JourneyQueryParams>>;
  onFindJourney: () => void;
}

export const JourneyPlanner: React.FC<JourneyPlannerProps> = ({
  queryParams,
  setQueryParams,
  onFindJourney
}) => {
  const priorities: { id: TravelPriority; label: string; icon: React.ReactNode; desc: string }[] = [
    { 
      id: 'fastest', 
      label: 'Fastest', 
      icon: <Zap className="w-4 h-4 text-cyan-400" />,
      desc: 'Minimizes overall travel time'
    },
    { 
      id: 'cheapest', 
      label: 'Cheapest', 
      icon: <DollarSign className="w-4 h-4 text-emerald-400" />,
      desc: 'Minimizes ticket fare cost'
    },
    { 
      id: 'least-walking', 
      label: 'Least Walking', 
      icon: <Footprints className="w-4 h-4 text-amber-400" />,
      desc: 'Minimizes foot distance'
    },
    { 
      id: 'fewest-transfers', 
      label: 'Fewest Transfers', 
      icon: <Shuffle className="w-4 h-4 text-purple-400" />,
      desc: 'Direct or single-mode routes'
    },
    { 
      id: 'most-reliable', 
      label: 'Most Reliable', 
      icon: <ShieldCheck className="w-4 h-4 text-blue-400" />,
      desc: 'Minimizes disruption risk'
    }
  ];

  const handlePrioritySelect = (p: TravelPriority) => {
    setQueryParams(prev => ({ ...prev, priority: p }));
  };

  return (
    <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-2xl backdrop-blur-md space-y-6">
      
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div>
          <h2 className="text-xl font-extrabold text-white flex items-center gap-2">
            <Search className="w-5 h-5 text-cyan-400" />
            Plan Your Journey
          </h2>
          <p className="text-xs text-slate-400">Configure origin, destination, deadline, and personalized travel priority.</p>
        </div>
        <span className="px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono">
          Route Engine v1.0
        </span>
      </div>

      {/* Input Fields Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        
        {/* FROM */}
        <div className="space-y-2">
          <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider">
            FROM
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-cyan-400">
              <MapPin className="w-4 h-4" />
            </div>
            <select
              value={queryParams.origin}
              onChange={e => setQueryParams(prev => ({ ...prev, origin: e.target.value }))}
              className="w-full pl-9 pr-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-white text-sm font-medium focus:ring-2 focus:ring-cyan-500 focus:outline-none transition-all"
            >
              <option value="Chennai">Chennai Central (MAS)</option>
              <option value="Koyambedu">Chennai CMBT (Bus Terminal)</option>
            </select>
          </div>
        </div>

        {/* TO */}
        <div className="space-y-2">
          <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider">
            TO
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-indigo-400">
              <MapPin className="w-4 h-4" />
            </div>
            <select
              value={queryParams.destination}
              onChange={e => setQueryParams(prev => ({ ...prev, destination: e.target.value }))}
              className="w-full pl-9 pr-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-white text-sm font-medium focus:ring-2 focus:ring-cyan-500 focus:outline-none transition-all"
            >
              <option value="Vellore">Vellore (Katpadi / Bus Stand)</option>
            </select>
          </div>
        </div>

        {/* ARRIVE BY */}
        <div className="space-y-2">
          <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider">
            ARRIVE BY DEADLINE
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-emerald-400">
              <Clock className="w-4 h-4" />
            </div>
            <select
              value={queryParams.targetArrivalTime}
              onChange={e => {
                const val = e.target.value;
                let mins = 600; // 10:00 AM
                if (val === '09:30 AM') mins = 570;
                else if (val === '09:45 AM') mins = 585;
                else if (val === '10:00 AM') mins = 600;
                else if (val === '10:15 AM') mins = 615;
                else if (val === '10:30 AM') mins = 630;

                setQueryParams(prev => ({
                  ...prev,
                  targetArrivalTime: val,
                  targetArrivalMinutes: mins
                }));
              }}
              className="w-full pl-9 pr-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-white text-sm font-medium focus:ring-2 focus:ring-cyan-500 focus:outline-none transition-all"
            >
              <option value="09:30 AM">09:30 AM</option>
              <option value="09:45 AM">09:45 AM</option>
              <option value="10:00 AM">10:00 AM (Target Deadline)</option>
              <option value="10:15 AM">10:15 AM</option>
              <option value="10:30 AM">10:30 AM</option>
            </select>
          </div>
        </div>

      </div>

      {/* Travel Priority Selection */}
      <div className="space-y-3 pt-2">
        <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider">
          PERSONALIZED TRAVEL PRIORITY
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {priorities.map(p => {
            const isSelected = queryParams.priority === p.id;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => handlePrioritySelect(p.id)}
                className={`p-3.5 rounded-xl border text-left transition-all ${
                  isSelected
                    ? 'bg-gradient-to-br from-cyan-600/30 to-blue-600/30 border-cyan-400 ring-2 ring-cyan-500/50 shadow-lg shadow-cyan-500/10'
                    : 'bg-slate-800/60 border-slate-700/80 hover:bg-slate-800 hover:border-slate-600'
                }`}
              >
                <div className="flex items-center gap-2 mb-1">
                  {p.icon}
                  <span className={`text-xs font-bold ${isSelected ? 'text-cyan-300' : 'text-slate-200'}`}>
                    {p.label}
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 leading-tight">
                  {p.desc}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Submit Action Button */}
      <div className="pt-2">
        <button
          onClick={onFindJourney}
          className="w-full py-4 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-extrabold text-base tracking-wide shadow-xl shadow-cyan-500/25 hover:shadow-cyan-500/40 transition-all flex items-center justify-center gap-3 transform hover:-translate-y-0.5"
        >
          <Search className="w-5 h-5" />
          Find My Journey
        </button>
      </div>

    </div>
  );
};
