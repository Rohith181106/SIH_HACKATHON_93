import React from 'react';
import { 
  Navigation, 
  MapPin, 
  Database, 
  Bot, 
  BookmarkCheck, 
  AlertTriangle,
  Zap,
  CheckCircle2
} from 'lucide-react';
import { DisruptionState } from '../types/journey';

export type ActiveTab = 'home' | 'planner' | 'data' | 'assistant' | 'history';

interface NavbarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  disruptionState: DisruptionState;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  disruptionState
}) => {
  const isDisrupted = disruptionState.trainDelayMinutes > 0 || disruptionState.busDelayMinutes > 0 || disruptionState.signalFailure;

  return (
    <header className="sticky top-0 z-50 bg-slate-900/90 backdrop-blur-md border-b border-slate-800/80 shadow-lg transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo */}
          <div 
            onClick={() => setActiveTab('home')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-600 via-blue-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-cyan-500/20 group-hover:scale-105 transition-transform">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-lg text-white tracking-tight">Smart</span>
                <span className="font-semibold text-lg text-cyan-400">Journey</span>
              </div>
              <p className="text-[10px] text-slate-400 font-mono tracking-wide hidden sm:block">MULTIMODAL AI ASSISTANT</p>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center space-x-1 bg-slate-800/50 p-1.5 rounded-xl border border-slate-700/50">
            <button
              onClick={() => setActiveTab('home')}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                activeTab === 'home'
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-md'
                  : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
              }`}
            >
              <Navigation className="w-3.5 h-3.5" />
              Home
            </button>

            <button
              onClick={() => setActiveTab('planner')}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                activeTab === 'planner'
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-md'
                  : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
              }`}
            >
              <MapPin className="w-3.5 h-3.5" />
              Plan Journey
            </button>

            <button
              onClick={() => setActiveTab('data')}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                activeTab === 'data'
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-md'
                  : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
              }`}
            >
              <Database className="w-3.5 h-3.5" />
              Transport Data
            </button>

            <button
              onClick={() => setActiveTab('assistant')}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                activeTab === 'assistant'
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-md'
                  : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
              }`}
            >
              <Bot className="w-3.5 h-3.5" />
              AI Assistant
            </button>

            <button
              onClick={() => setActiveTab('history')}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                activeTab === 'history'
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-md'
                  : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
              }`}
            >
              <BookmarkCheck className="w-3.5 h-3.5" />
              My Journeys
            </button>
          </nav>

          {/* Disruption Status Indicator */}
          <div className="flex items-center gap-3">
            {isDisrupted ? (
              <div 
                onClick={() => setActiveTab('planner')}
                className="flex items-center gap-2 bg-red-500/10 border border-red-500/30 px-3 py-1.5 rounded-full text-red-400 text-xs font-medium cursor-pointer hover:bg-red-500/20 transition-all animate-pulse"
              >
                <AlertTriangle className="w-3.5 h-3.5 text-red-400" />
                <span className="hidden sm:inline">Active Disruption:</span>
                <span className="font-semibold">{disruptionState.trainDelayMinutes > 0 ? `Train +${disruptionState.trainDelayMinutes}m` : 'Network Alert'}</span>
              </div>
            ) : (
              <div className="flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/30 px-3 py-1.5 rounded-full text-emerald-400 text-xs font-medium">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span className="hidden sm:inline">Network Status:</span>
                <span className="font-semibold">Normal</span>
              </div>
            )}

            {/* Mobile Nav Menu Buttons */}
            <div className="flex md:hidden items-center gap-1 bg-slate-800 rounded-lg p-1">
              <button
                onClick={() => setActiveTab('planner')}
                className={`p-2 rounded ${activeTab === 'planner' ? 'bg-cyan-600 text-white' : 'text-slate-400'}`}
                title="Plan"
              >
                <MapPin className="w-4 h-4" />
              </button>
              <button
                onClick={() => setActiveTab('assistant')}
                className={`p-2 rounded ${activeTab === 'assistant' ? 'bg-cyan-600 text-white' : 'text-slate-400'}`}
                title="AI Assistant"
              >
                <Bot className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>
      </div>
    </header>
  );
};
