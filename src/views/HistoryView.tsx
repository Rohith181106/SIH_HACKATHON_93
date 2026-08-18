import React from 'react';
import { BookmarkCheck, Clock, MapPin, Zap, ArrowRight, RotateCcw } from 'lucide-react';
import { ActiveTab } from '../components/Navbar';

interface HistoryViewProps {
  onRePlan: () => void;
  setActiveTab: (tab: ActiveTab) => void;
}

export const HistoryView: React.FC<HistoryViewProps> = ({ onRePlan, setActiveTab }) => {
  const recentJourneys = [
    {
      id: 'j1',
      origin: 'Chennai Central (MAS)',
      destination: 'Vellore (Katpadi Jn)',
      lastPlanned: 'Today, 08:00 AM',
      priority: 'Fastest',
      recommendedMode: 'Metro + AC Volvo Express Bypass',
      totalCost: '₹140',
      duration: '80 mins'
    },
    {
      id: 'j2',
      origin: 'Tambaram',
      destination: 'Chennai Central',
      lastPlanned: 'Yesterday, 06:15 PM',
      priority: 'Fewest Transfers',
      recommendedMode: 'Chennai Suburban Rail Direct',
      totalCost: '₹15',
      duration: '45 mins'
    },
    {
      id: 'j3',
      origin: 'Koyambedu (CMBT)',
      destination: 'Sriperumbudur Industrial Hub',
      lastPlanned: '3 days ago',
      priority: 'Most Reliable',
      recommendedMode: 'TNSTC Deluxe Bus 430',
      totalCost: '₹45',
      duration: '50 mins'
    }
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div>
          <h2 className="text-2xl font-extrabold text-white flex items-center gap-2.5">
            <BookmarkCheck className="w-6 h-6 text-cyan-400" />
            My Journeys
          </h2>
          <p className="text-xs text-slate-400">View recent search logs, saved commuter routes, and passenger travel profiles.</p>
        </div>

        <button
          onClick={() => {
            onRePlan();
            setActiveTab('planner');
          }}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs shadow-lg transition-all"
        >
          <Zap className="w-4 h-4" />
          Plan New Journey
        </button>
      </div>

      {/* Journeys Cards Feed */}
      <div className="space-y-4">
        {recentJourneys.map(j => (
          <div 
            key={j.id}
            className="p-5 rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition-all space-y-3 shadow-xl"
          >
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[11px] font-mono text-cyan-400 uppercase font-bold">LAST PLANNED: {j.lastPlanned}</span>
                <h3 className="text-lg font-bold text-white mt-0.5 flex items-center gap-2">
                  <span>{j.origin}</span>
                  <span className="text-cyan-400">→</span>
                  <span>{j.destination}</span>
                </h3>
              </div>

              <span className="px-3 py-1 rounded-full bg-slate-800 text-slate-300 text-xs font-semibold border border-slate-700">
                Priority: {j.priority}
              </span>
            </div>

            <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800 flex flex-wrap items-center justify-between gap-4 text-xs">
              <div>
                <span className="text-[11px] text-slate-400 block font-mono">RECOMMENDED OPTION</span>
                <span className="font-bold text-white">{j.recommendedMode}</span>
              </div>

              <div className="flex items-center gap-4 text-slate-300">
                <span>Duration: <strong>{j.duration}</strong></span>
                <span>Fare: <strong>{j.totalCost}</strong></span>
              </div>
            </div>

            <div className="flex justify-end pt-1">
              <button
                onClick={() => {
                  onRePlan();
                  setActiveTab('planner');
                }}
                className="flex items-center gap-1.5 text-xs text-cyan-400 hover:text-cyan-300 font-bold"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Re-evaluate Route
              </button>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};
