import React, { useState, useMemo } from 'react';
import { Navbar, ActiveTab } from './components/Navbar';
import { DemoWizardBar } from './components/DemoWizardBar';
import { LandingView } from './views/LandingView';
import { PlannerView } from './views/PlannerView';
import { DataView } from './views/DataView';
import { HistoryView } from './views/HistoryView';
import { AIChat } from './components/AIChat';

import { INITIAL_TRANSPORT_DATASET } from './data/transportData';
import { DisruptionState, JourneyQueryParams, TravelPriority } from './types/journey';
import { generateCandidateRoutes } from './engine/routeGenerator';
import { evaluateAndRankRoutes } from './engine/routeScorer';
import { AlertTriangle, Zap, ShieldCheck } from 'lucide-react';

export function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('planner');

  // Disruption State
  const [disruptionState, setDisruptionState] = useState<DisruptionState>({
    trainDelayMinutes: 0,
    busDelayMinutes: 0,
    signalFailure: false,
    activeDisruptionMessage: null
  });

  // Query Parameters
  const [queryParams, setQueryParams] = useState<JourneyQueryParams>({
    origin: 'Chennai',
    destination: 'Vellore',
    targetArrivalTime: '10:00 AM',
    targetArrivalMinutes: 600, // 10:00 AM = 600 mins from midnight
    priority: 'fastest'
  });

  // Dynamic Dataset reflecting active disruptions
  const activeDataset = useMemo(() => {
    return INITIAL_TRANSPORT_DATASET.map(item => {
      if (item.mode === 'train' && item.id === 'T101') {
        const currentDelayMinutes = disruptionState.trainDelayMinutes;
        const status = currentDelayMinutes > 0 ? 'delayed' : 'on-time';
        return {
          ...item,
          currentDelayMinutes,
          status: status as any,
          disruptionReason: currentDelayMinutes > 0 ? `Signal delay near Arakkonam (+${currentDelayMinutes}m)` : undefined
        };
      }

      if (disruptionState.signalFailure && item.mode === 'train') {
        return {
          ...item,
          currentDelayMinutes: 90,
          status: 'delayed' as any,
          disruptionReason: 'Major Signal Failure on Rail Corridor'
        };
      }

      return item;
    });
  }, [disruptionState]);

  // Algorithmic Candidate Route Evaluation & Ranking
  const rankedRoutes = useMemo(() => {
    const rawCandidates = generateCandidateRoutes(activeDataset);
    return evaluateAndRankRoutes(
      rawCandidates,
      queryParams.priority,
      queryParams.targetArrivalMinutes
    );
  }, [activeDataset, queryParams.priority, queryParams.targetArrivalMinutes]);

  const recommendedRoute = rankedRoutes.find(r => r.isRecommended) || rankedRoutes[0] || null;

  // Handlers for Disruption Controls
  const handleSimulateTrainDelay = (minutes: number) => {
    setDisruptionState({
      trainDelayMinutes: minutes,
      busDelayMinutes: 0,
      signalFailure: false,
      activeDisruptionMessage: `Train T101 delay set to +${minutes} minutes.`
    });
  };

  const handleSimulateSignalFailure = () => {
    setDisruptionState({
      trainDelayMinutes: 75,
      busDelayMinutes: 0,
      signalFailure: true,
      activeDisruptionMessage: 'Rail signal failure simulated. All train lines delayed.'
    });
  };

  const handleResetDisruptions = () => {
    setDisruptionState({
      trainDelayMinutes: 0,
      busDelayMinutes: 0,
      signalFailure: false,
      activeDisruptionMessage: null
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100 selection:bg-cyan-500 selection:text-slate-950 font-sans">
      
      {/* 1. Hackathon Review-1 Interactive Demo Wizard Bar */}
      <DemoWizardBar
        setActiveTab={setActiveTab}
        setPriority={(p: TravelPriority) => setQueryParams(prev => ({ ...prev, priority: p }))}
        onSimulateTrainDelay={handleSimulateTrainDelay}
        onResetDisruptions={handleResetDisruptions}
        onOpenAssistant={() => setActiveTab('assistant')}
      />

      {/* 2. Top Navigation Bar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        disruptionState={disruptionState}
      />

      {/* 3. Disruption Toast / Alert Banner if active */}
      {disruptionState.activeDisruptionMessage && (
        <div className="bg-red-500/15 border-b border-red-500/30 px-4 py-2.5 text-xs text-red-300 flex items-center justify-between animate-fade-in">
          <div className="max-w-7xl mx-auto w-full flex items-center justify-between">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-red-400 shrink-0" />
              <span className="font-bold">LIVE DISRUPTION INJECTED:</span>
              <span>{disruptionState.activeDisruptionMessage}</span>
            </div>
            <button
              onClick={handleResetDisruptions}
              className="text-red-400 hover:text-white underline font-semibold text-[11px]"
            >
              Clear Disruption
            </button>
          </div>
        </div>
      )}

      {/* 4. Main Body Views */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'home' && (
          <LandingView
            setActiveTab={setActiveTab}
            trainDelayMinutes={disruptionState.trainDelayMinutes}
          />
        )}

        {activeTab === 'planner' && (
          <PlannerView
            queryParams={queryParams}
            setQueryParams={setQueryParams}
            allRoutes={rankedRoutes}
            recommendedRoute={recommendedRoute}
            disruptionState={disruptionState}
            onSimulateTrainDelay={handleSimulateTrainDelay}
            onSimulateSignalFailure={handleSimulateSignalFailure}
            onResetDisruptions={handleResetDisruptions}
          />
        )}

        {activeTab === 'data' && (
          <DataView dataset={activeDataset} />
        )}

        {activeTab === 'assistant' && (
          <div className="py-4">
            <AIChat
              recommendedRoute={recommendedRoute}
              allRoutes={rankedRoutes}
              disruptionState={disruptionState}
              queryParams={queryParams}
            />
          </div>
        )}

        {activeTab === 'history' && (
          <HistoryView
            onRePlan={() => {
              setQueryParams(prev => ({ ...prev, priority: 'fastest' }));
              setActiveTab('planner');
            }}
            setActiveTab={setActiveTab}
          />
        )}
      </main>

      {/* 5. Footer */}
      <footer className="bg-slate-900/80 border-t border-slate-800/80 py-6 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-cyan-600 flex items-center justify-center text-white font-bold text-xs">
              S
            </div>
            <span className="font-bold text-slate-200">Smart Passenger Journey Assistant</span>
            <span>• Review-1 Prototype</span>
          </div>

          <p className="text-[11px]">
            Demonstrating Multimodal Risk-Aware Journey Scoring & Dynamic Rerouting Engine
          </p>
        </div>
      </footer>

    </div>
  );
}

export default App;
