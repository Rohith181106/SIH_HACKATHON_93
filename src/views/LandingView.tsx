import React from 'react';
import { HeroSection } from '../components/HeroSection';
import { ActiveTab } from '../components/Navbar';
import { 
  Zap, 
  ShieldCheck, 
  Map, 
  Bot, 
  Sliders, 
  TrendingUp, 
  CheckCircle2, 
  ArrowRight 
} from 'lucide-react';

interface LandingViewProps {
  setActiveTab: (tab: ActiveTab) => void;
  trainDelayMinutes: number;
}

export const LandingView: React.FC<LandingViewProps> = ({ setActiveTab, trainDelayMinutes }) => {
  return (
    <div className="space-y-16 pb-12">
      
      {/* Hero Section */}
      <HeroSection
        onPlanClick={() => setActiveTab('planner')}
        onExploreDemoClick={() => setActiveTab('planner')}
        trainDelayMinutes={trainDelayMinutes}
      />

      {/* Feature Cards Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-2 mb-12">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Why Smart Passenger Journey Assistant?
          </h2>
          <p className="text-sm text-slate-400 max-w-xl mx-auto">
            Traditional mapping tools find physical routes. Our AI engine evaluates real-time disruption risks and personalized travel utility.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Card 1 */}
          <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-cyan-500/50 transition-all space-y-3 shadow-xl">
            <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white">Risk-Aware Evaluation</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Combines historical delay statistics, active track disruptions, transfer vulnerabilities, and arrival deadline risks into a transparent composite score.
            </p>
          </div>

          {/* Card 2 */}
          <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-blue-500/50 transition-all space-y-3 shadow-xl">
            <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400">
              <Sliders className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white">5 Personalization Profiles</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Customize preferences: Fastest, Cheapest, Least Walking, Fewest Transfers, or Most Reliable. The algorithm re-ranks recommendations dynamically.
            </p>
          </div>

          {/* Card 3 */}
          <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-indigo-500/50 transition-all space-y-3 shadow-xl">
            <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
              <Bot className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white">Explainable AI Assistant</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Query our conversational assistant for context-aware explanations behind route recommendations and live disruption rerouting advice.
            </p>
          </div>

        </div>
      </div>

      {/* CTA Footer Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-cyan-950 via-slate-900 to-indigo-950 border border-cyan-500/30 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="text-2xl font-extrabold text-white">Ready to test the Review-1 Prototype?</h3>
            <p className="text-sm text-cyan-200/80">Experience dynamic multimodal rerouting during simulated train disruptions.</p>
          </div>

          <button
            onClick={() => setActiveTab('planner')}
            className="px-6 py-3.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-extrabold text-sm shadow-xl shadow-cyan-500/20 transition-all flex items-center gap-2 shrink-0"
          >
            Launch Journey Planner
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

    </div>
  );
};
