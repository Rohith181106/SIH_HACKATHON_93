import React, { useState } from 'react';
import { Play, ChevronRight, ChevronLeft, RotateCcw, CheckCircle, Sparkles } from 'lucide-react';
import { ActiveTab } from './Navbar';
import { TravelPriority } from '../types/journey';

interface DemoWizardBarProps {
  setActiveTab: (tab: ActiveTab) => void;
  setPriority: (p: TravelPriority) => void;
  onSimulateTrainDelay: (mins: number) => void;
  onResetDisruptions: () => void;
  onOpenAssistant: () => void;
}

export const DemoWizardBar: React.FC<DemoWizardBarProps> = ({
  setActiveTab,
  setPriority,
  onSimulateTrainDelay,
  onResetDisruptions,
  onOpenAssistant
}) => {
  const [currentStep, setCurrentStep] = useState(1);

  const steps = [
    {
      step: 1,
      title: "Step 1: Enter Initial Journey Intent",
      description: "From: Chennai | To: Vellore | Deadline: 10:00 AM | Priority: Fastest",
      action: () => {
        setPriority('fastest');
        setActiveTab('planner');
      }
    },
    {
      step: 2,
      title: "Step 2 & 3: Load Dataset & Generate Route Candidates",
      description: "Dataset loaded (T101, B201, B202, T102, M301). Candidate options generated.",
      action: () => {
        setActiveTab('planner');
      }
    },
    {
      step: 4,
      title: "Step 4 & 5: Algorithmic Scoring & Selection",
      description: "Calculated time, cost, transfers, risk % & score. Top route selected.",
      action: () => {
        setActiveTab('planner');
      }
    },
    {
      step: 6,
      title: "Step 6: Leaflet Map Geographic Visualization",
      description: "Leaflet map displaying origin, destination, stations, and route lines.",
      action: () => {
        setActiveTab('planner');
      }
    },
    {
      step: 7,
      title: "Step 7: Simulate Live Train Disruption (+40 min)",
      description: "Trigger +40 min delay on Brindavan Express (T101).",
      action: () => {
        onSimulateTrainDelay(40);
        setActiveTab('planner');
      }
    },
    {
      step: 8,
      title: "Step 8: Dynamic Recalculation & Rerouting",
      description: "Engine elevates train risk to HIGH, breaches 10 AM deadline & switches top pick to Bus!",
      action: () => {
        setActiveTab('planner');
      }
    },
    {
      step: 9,
      title: "Step 9: AI Assistant Explainability Query",
      description: "Interact with AI Assistant to ask 'Why did recommendation change?'",
      action: () => {
        setActiveTab('assistant');
      }
    },
    {
      step: 10,
      title: "Step 10: Switch Priority to 'Cheapest'",
      description: "Change priority to Cheapest. System immediately re-ranks economy options.",
      action: () => {
        setPriority('cheapest');
        setActiveTab('planner');
      }
    }
  ];

  const handleNext = () => {
    if (currentStep < steps.length) {
      const nextStep = currentStep + 1;
      setCurrentStep(nextStep);
      steps[nextStep - 1].action();
    }
  };

  const handlePrev = () => {
    if (currentStep > 1) {
      const prevStep = currentStep - 1;
      setCurrentStep(prevStep);
      steps[prevStep - 1].action();
    }
  };

  const currentObj = steps[currentStep - 1];

  return (
    <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-slate-950 border-b border-cyan-500/30 p-3 shadow-xl text-xs">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
        
        {/* Left Label */}
        <div className="flex items-center gap-2.5">
          <div className="px-2.5 py-1 rounded-lg bg-cyan-500/20 border border-cyan-500/40 text-cyan-300 font-extrabold flex items-center gap-1.5 shrink-0">
            <Sparkles className="w-3.5 h-3.5" />
            <span>JUDGE DEMO SCRIPT</span>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-white">{currentObj.title}</span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                {currentStep} / {steps.length}
              </span>
            </div>
            <p className="text-[11px] text-slate-400">{currentObj.description}</p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => {
              setCurrentStep(1);
              onResetDisruptions();
              setPriority('fastest');
              setActiveTab('planner');
            }}
            className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white border border-slate-700 transition-all"
            title="Reset Demo Script"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          <button
            onClick={handlePrev}
            disabled={currentStep === 1}
            className="px-3 py-1.5 rounded-lg bg-slate-800 disabled:opacity-40 hover:bg-slate-700 text-slate-200 font-semibold flex items-center gap-1 transition-all"
          >
            <ChevronLeft className="w-4 h-4" />
            Prev
          </button>

          <button
            onClick={handleNext}
            disabled={currentStep === steps.length}
            className="px-4 py-1.5 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-extrabold shadow-md flex items-center gap-1.5 transition-all"
          >
            <span>Next Step</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
};
