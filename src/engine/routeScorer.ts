import { CandidateRoute, TravelPriority } from '../types/journey';
import { calculateRouteRisk } from './riskCalculator';

interface PriorityWeights {
  wTime: number;
  wCost: number;
  wTransfers: number;
  wRisk: number;
  wWalk: number;
}

const WEIGHTS_MAP: Record<TravelPriority, PriorityWeights> = {
  'fastest': { wTime: 0.45, wCost: 0.10, wTransfers: 0.10, wRisk: 0.25, wWalk: 0.10 },
  'cheapest': { wTime: 0.15, wCost: 0.50, wTransfers: 0.10, wRisk: 0.15, wWalk: 0.10 },
  'least-walking': { wTime: 0.15, wCost: 0.10, wTransfers: 0.15, wRisk: 0.20, wWalk: 0.40 },
  'fewest-transfers': { wTime: 0.15, wCost: 0.10, wTransfers: 0.45, wRisk: 0.20, wWalk: 0.10 },
  'most-reliable': { wTime: 0.15, wCost: 0.10, wTransfers: 0.10, wRisk: 0.55, wWalk: 0.10 }
};

export function evaluateAndRankRoutes(
  candidates: CandidateRoute[],
  priority: TravelPriority,
  targetArrivalMinutes: number = 600 // default 10:00 AM (600 mins from midnight)
): CandidateRoute[] {
  const weights = WEIGHTS_MAP[priority];

  const scoredCandidates = candidates.map(route => {
    // 1. Calculate risk score & risk level
    const riskAnalysis = calculateRouteRisk(
      route.segments,
      route.expectedArrivalMinutes,
      targetArrivalMinutes
    );

    const riskScore = riskAnalysis.riskScore;
    const riskLevel = riskAnalysis.riskLevel;

    // 2. Check deadline status
    const deadlineBreached = route.expectedArrivalMinutes > targetArrivalMinutes;
    const deadlinePenalty = deadlineBreached ? 35 : 0;

    // 3. Calculate component sub-scores (0 - 100, where higher is better)
    const timeScore = Math.max(0, Math.min(100, 100 - (route.totalTimeMinutes - 75) * 0.8));
    const costScore = Math.max(0, Math.min(100, 100 - (route.totalCostINR - 45) * 0.5));
    const transfersScore = Math.max(0, Math.min(100, 100 - route.totalTransfers * 40));
    const riskSubScore = Math.max(0, Math.min(100, 100 - riskScore));
    const walkScore = Math.max(0, Math.min(100, 100 - route.totalWalkingDistanceKm * 40));

    // 4. Calculate total utility score
    const rawUtility = (
      timeScore * weights.wTime +
      costScore * weights.wCost +
      transfersScore * weights.wTransfers +
      riskSubScore * weights.wRisk +
      walkScore * weights.wWalk
    );

    const utilityScore = Math.max(0, Math.round(rawUtility - deadlinePenalty));

    return {
      ...route,
      riskScore,
      riskLevel,
      utilityScore,
      deadlineBreached,
      scoreBreakdown: {
        timeScore: Math.round(timeScore),
        costScore: Math.round(costScore),
        transfersScore: Math.round(transfersScore),
        riskScore: Math.round(riskSubScore),
        walkScore: Math.round(walkScore),
        deadlinePenalty
      }
    };
  });

  // Sort descending by utility score
  scoredCandidates.sort((a, b) => b.utilityScore - a.utilityScore);

  // Set recommendation flag & generate human readable explanation for each candidate
  return scoredCandidates.map((route, idx) => {
    const isRecommended = idx === 0;
    const explanation = generateExplanation(route, priority, targetArrivalMinutes, isRecommended);

    return {
      ...route,
      isRecommended,
      explanation
    };
  });
}

function generateExplanation(
  route: CandidateRoute,
  priority: TravelPriority,
  targetArrivalMinutes: number,
  isRecommended: boolean
): string {
  const priorityLabels: Record<TravelPriority, string> = {
    'fastest': 'Fastest travel time',
    'cheapest': 'Cheapest fare cost',
    'least-walking': 'Least walking distance',
    'fewest-transfers': 'Fewest transfers',
    'most-reliable': 'Most reliable / lowest disruption risk'
  };

  const prefText = priorityLabels[priority];

  if (route.deadlineBreached) {
    return `🚨 Exceeds your target arrival deadline of ${minutesToTimeString(targetArrivalMinutes)} due to a ${route.currentDelayMinutes} min active disruption delay. Expected arrival is ${route.expectedArrivalTime}.`;
  }

  if (isRecommended) {
    if (route.currentDelayMinutes > 0) {
      return `⭐ AI RECOMMENDED ROUTE: Evaluated amidst active disruptions. This route delivers the optimal balance for your "${prefText}" preference with expected arrival at ${route.expectedArrivalTime} (Disruption Risk: ${route.riskLevel}).`;
    }
    return `⭐ AI RECOMMENDED ROUTE: Optimal choice for your "${prefText}" preference. Offers predictable ${route.totalTimeMinutes} min travel time, ₹${route.totalCostINR} fare, and ${route.riskLevel} disruption risk.`;
  }

  if (route.riskLevel === 'HIGH') {
    return `⚠️ High disruption risk (${route.historicalDelayProbability}% historical delay rate & active delays). Ranked lower for reliability.`;
  }

  return `Alternative option: Total travel time ${route.totalTimeMinutes} min, ₹${route.totalCostINR} fare, with ${route.totalTransfers} transfer(s).`;
}

function minutesToTimeString(minutes: number): string {
  const normalized = (minutes + 1440) % 1440;
  const hours24 = Math.floor(normalized / 60);
  const mins = normalized % 60;
  const period = hours24 >= 12 ? 'PM' : 'AM';
  const hours12 = hours24 % 12 === 0 ? 12 : hours24 % 12;
  const minsStr = mins < 10 ? `0${mins}` : `${mins}`;
  return `${hours12}:${minsStr} ${period}`;
}
