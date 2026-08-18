import React, { useState } from 'react';
import { JourneyPlanner } from '../components/JourneyPlanner';
import { DisruptionSimulator } from '../components/DisruptionSimulator';
import { RecommendedRoute } from '../components/RecommendedRoute';
import { RouteCard } from '../components/RouteCard';
import { MapView } from '../components/MapView';
import { ScoreBreakdownModal } from '../components/ScoreBreakdownModal';
import { CandidateRoute, DisruptionState, JourneyQueryParams } from '../types/journey';

interface PlannerViewProps {
  queryParams: JourneyQueryParams;
  setQueryParams: React.Dispatch<React.SetStateAction<JourneyQueryParams>>;
  allRoutes: CandidateRoute[];
  recommendedRoute: CandidateRoute | null;
  disruptionState: DisruptionState;
  onSimulateTrainDelay: (mins: number) => void;
  onSimulateSignalFailure: () => void;
  onResetDisruptions: () => void;
}

export const PlannerView: React.FC<PlannerViewProps> = ({
  queryParams,
  setQueryParams,
  allRoutes,
  recommendedRoute,
  disruptionState,
  onSimulateTrainDelay,
  onSimulateSignalFailure,
  onResetDisruptions
}) => {
  const [selectedRouteId, setSelectedRouteId] = useState<string | null>(recommendedRoute?.id || null);
  const [modalRoute, setModalRoute] = useState<CandidateRoute | null>(null);

  const activeSelectedRouteId = selectedRouteId || recommendedRoute?.id || (allRoutes[0]?.id ?? null);

  return (
    <div className="space-y-8">
      
      {/* 1. Journey Planner Controls */}
      <JourneyPlanner
        queryParams={queryParams}
        setQueryParams={setQueryParams}
        onFindJourney={() => {
          if (recommendedRoute) setSelectedRouteId(recommendedRoute.id);
        }}
      />

      {/* 2. Disruption Simulator Controls Panel */}
      <DisruptionSimulator
        disruptionState={disruptionState}
        onSimulateTrainDelay={onSimulateTrainDelay}
        onSimulateSignalFailure={onSimulateSignalFailure}
        onResetDisruptions={onResetDisruptions}
      />

      {/* 3. Top AI Recommendation Highlight */}
      {recommendedRoute && (
        <RecommendedRoute
          route={recommendedRoute}
          onOpenScoreBreakdown={(r) => setModalRoute(r)}
          onSelectMap={() => setSelectedRouteId(recommendedRoute.id)}
        />
      )}

      {/* 4. Split Grid: Map View & Candidate Alternatives */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Interactive Map */}
        <div className="lg:col-span-7">
          <MapView
            recommendedRoute={recommendedRoute}
            allRoutes={allRoutes}
            selectedRouteId={activeSelectedRouteId}
            onSelectRoute={(id) => setSelectedRouteId(id)}
            trainDelayMinutes={disruptionState.trainDelayMinutes}
          />
        </div>

        {/* Right Column: Candidate Route Cards */}
        <div className="lg:col-span-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-extrabold text-white uppercase tracking-wider font-mono">
              Evaluated Routes ({allRoutes.length})
            </h3>
            <span className="text-xs text-slate-400">Ranked by Utility Score</span>
          </div>

          <div className="space-y-4 max-h-[680px] overflow-y-auto pr-1">
            {allRoutes.map(route => (
              <RouteCard
                key={route.id}
                route={route}
                isSelected={route.id === activeSelectedRouteId}
                onSelect={() => setSelectedRouteId(route.id)}
                onOpenScoreBreakdown={(r) => setModalRoute(r)}
              />
            ))}
          </div>
        </div>

      </div>

      {/* Score Breakdown Modal */}
      <ScoreBreakdownModal
        route={modalRoute}
        onClose={() => setModalRoute(null)}
      />

    </div>
  );
};
