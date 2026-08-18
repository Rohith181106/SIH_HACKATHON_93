import React from 'react';
import { 
  ArrowRight, 
  Sparkles, 
  AlertTriangle, 
  Train, 
  Bus, 
  ShieldCheck, 
  GitCompare, 
  Compass, 
  MapPin, 
  CheckCircle2 
} from 'lucide-react';

interface HeroSectionProps {
  onPlanClick: () => void;
  onExploreDemoClick: () => void;
  trainDelayMinutes: number;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onPlanClick,
  onExploreDemoClick,
  trainDelayMinutes
}) => {
  return (
    <div className="relative overflow-hidden pt-8 pb-16 lg:py-24">
      {/* Background Glow effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-cyan-600/20 via-blue-600/10 to-transparent blur-3xl pointer-events-none rounded-full" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Copy & Actions */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Hackathon Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-medium">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Review-1 Prototype • Multimodal Risk-Aware Engine</span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.1]">
              Your Journey. <br />
              <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent">
                Our Intelligence.
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-xl sm:text-2xl font-medium text-slate-200">
              Plan smarter. React faster. Travel confidently.
            </p>

            {/* Description */}
            <p className="text-base text-slate-400 max-w-2xl leading-relaxed">
              An intelligent passenger assistant that evaluates journey risks, detects real-time transport disruptions, 
              and recommends better multimodal routes tailored to your travel preferences.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={onPlanClick}
                className="flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-semibold text-sm shadow-xl shadow-cyan-500/25 hover:shadow-cyan-500/40 transition-all transform hover:-translate-y-0.5"
              >
                Plan My Journey
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={onExploreDemoClick}
                className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700 text-slate-200 font-semibold text-sm transition-all"
              >
                Explore Demo Scenario
              </button>
            </div>

            {/* Core Pipeline Indicator */}
            <div className="pt-8 border-t border-slate-800/80">
              <p className="text-xs font-mono text-slate-400 mb-3 tracking-wider uppercase">Technical Pipeline</p>
              <div className="grid grid-cols-4 gap-2 sm:gap-4 text-center">
                <div className="p-2.5 rounded-lg bg-slate-900/80 border border-slate-800">
                  <Compass className="w-4 h-4 text-cyan-400 mx-auto mb-1" />
                  <span className="block text-[11px] font-bold text-slate-300">1. PLAN</span>
                </div>
                <div className="p-2.5 rounded-lg bg-slate-900/80 border border-slate-800">
                  <ShieldCheck className="w-4 h-4 text-amber-400 mx-auto mb-1" />
                  <span className="block text-[11px] font-bold text-slate-300">2. ASSESS RISK</span>
                </div>
                <div className="p-2.5 rounded-lg bg-slate-900/80 border border-slate-800">
                  <GitCompare className="w-4 h-4 text-blue-400 mx-auto mb-1" />
                  <span className="block text-[11px] font-bold text-slate-300">3. COMPARE</span>
                </div>
                <div className="p-2.5 rounded-lg bg-slate-900/80 border border-slate-800">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 mx-auto mb-1" />
                  <span className="block text-[11px] font-bold text-slate-300">4. RECOMMEND</span>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Visual Journey Illustration & Live Alert Card */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Visual Journey Card */}
            <div className="p-6 rounded-2xl bg-gradient-to-b from-slate-800/90 to-slate-900/90 border border-slate-700/80 shadow-2xl backdrop-blur-md relative overflow-hidden">
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-700/60">
                <span className="text-xs font-mono text-cyan-400 tracking-wide uppercase font-semibold">Active Demonstration Route</span>
                <span className="px-2.5 py-0.5 rounded-full bg-slate-700 text-slate-300 text-[11px]">Chennai → Vellore</span>
              </div>

              {/* Journey Diagram */}
              <div className="space-y-4 relative before:absolute before:left-6 before:top-4 before:bottom-4 before:w-0.5 before:bg-gradient-to-b before:from-cyan-500 before:via-blue-500 before:to-indigo-500">
                
                {/* Node 1: Chennai */}
                <div className="flex items-center gap-4 relative z-10">
                  <div className="w-12 h-12 rounded-full bg-slate-900 border-2 border-cyan-400 flex items-center justify-center text-cyan-400 shadow-lg shadow-cyan-500/20">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">Chennai Central</h4>
                    <p className="text-xs text-slate-400">Scheduled Departure: 08:00 AM</p>
                  </div>
                </div>

                {/* Transport Mode Connector */}
                <div className="pl-14 py-1 flex items-center gap-3">
                  <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-medium">
                    <Train className="w-4 h-4" />
                    <span>Brindavan Express (T101)</span>
                  </div>
                  {trainDelayMinutes > 0 && (
                    <span className="text-xs font-bold text-red-400 bg-red-500/10 border border-red-500/30 px-2 py-0.5 rounded">
                      +{trainDelayMinutes}m Delayed
                    </span>
                  )}
                </div>

                {/* Node 2: Vellore */}
                <div className="flex items-center gap-4 relative z-10">
                  <div className="w-12 h-12 rounded-full bg-slate-900 border-2 border-indigo-400 flex items-center justify-center text-indigo-400 shadow-lg shadow-indigo-500/20">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">Vellore (Katpadi)</h4>
                    <p className="text-xs text-slate-400">Target Arrival: 10:00 AM</p>
                  </div>
                </div>

              </div>
            </div>

            {/* Intelligent Alert Card */}
            <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 backdrop-blur-md flex items-start gap-3.5 shadow-lg">
              <div className="p-2 rounded-lg bg-amber-500/20 text-amber-400 shrink-0 mt-0.5">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-bold text-amber-300">⚠️ Disruption Detected</h4>
                  <span className="text-[10px] font-mono text-amber-400/80">REAL-TIME RISK ENGINE</span>
                </div>
                <p className="text-xs text-amber-200/80 leading-relaxed">
                  {trainDelayMinutes > 0
                    ? `Train T101 is delayed by ${trainDelayMinutes} minutes. Risk engine is evaluating high-frequency bus and metro alternatives.`
                    : 'Train delay risk vulnerability detected on Arakkonam rail corridor. Alternative routes are pre-computed.'}
                </p>
              </div>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
};
