import { TransportItem, RouteSegment } from '../types/journey';

export interface RiskAnalysisResult {
  riskScore: number; // 0 to 100
  riskLevel: 'LOW' | 'MEDIUM' | 'HIGH';
  factors: {
    historicalProbability: number;
    currentDelayMinutes: number;
    transferPenalty: number;
    deadlineRiskPenalty: number;
  };
  explanation: string;
}

export function calculateSegmentRisk(
  segment: RouteSegment,
  targetArrivalMinutes: number
): number {
  const baseHist = segment.historicalDelayProbability * 0.4;
  const currentDelayFactor = Math.min(40, segment.currentDelayMinutes * 1.2);
  const isTrain = segment.mode === 'train';
  const modeMultiplier = isTrain ? 1.15 : 0.9;

  return Math.min(100, Math.round((baseHist + currentDelayFactor) * modeMultiplier));
}

export function calculateRouteRisk(
  segments: RouteSegment[],
  expectedArrivalMinutes: number,
  targetArrivalMinutes: number
): RiskAnalysisResult {
  if (!segments.length) {
    return {
      riskScore: 0,
      riskLevel: 'LOW',
      factors: { historicalProbability: 0, currentDelayMinutes: 0, transferPenalty: 0, deadlineRiskPenalty: 0 },
      explanation: 'No segments'
    };
  }

  // Aggregate historical delay probability
  const maxHistProb = Math.max(...segments.map(s => s.historicalDelayProbability));
  const totalCurrentDelay = segments.reduce((sum, s) => sum + s.currentDelayMinutes, 0);
  const totalTransfers = segments.length - 1;

  const historicalFactor = Math.round(maxHistProb * 0.35);
  const currentDelayFactor = Math.min(45, Math.round(totalCurrentDelay * 1.1));
  const transferPenalty = totalTransfers * 12;

  // Deadline risk calculation
  let deadlineRiskPenalty = 0;
  const bufferMinutes = targetArrivalMinutes - expectedArrivalMinutes;
  if (bufferMinutes < 0) {
    deadlineRiskPenalty = 35; // Already late
  } else if (bufferMinutes < 15) {
    deadlineRiskPenalty = 20; // Very tight buffer
  } else if (bufferMinutes < 30) {
    deadlineRiskPenalty = 10;
  }

  const rawRiskScore = historicalFactor + currentDelayFactor + transferPenalty + deadlineRiskPenalty;
  const riskScore = Math.min(100, Math.max(5, rawRiskScore));

  let riskLevel: 'LOW' | 'MEDIUM' | 'HIGH' = 'LOW';
  if (riskScore >= 60) {
    riskLevel = 'HIGH';
  } else if (riskScore >= 30) {
    riskLevel = 'MEDIUM';
  }

  let explanation = '';
  if (totalCurrentDelay > 0) {
    explanation = `Active delay of ${totalCurrentDelay} min detected. Historical failure probability is ${maxHistProb}%.`;
  } else if (riskLevel === 'HIGH') {
    explanation = `High disruption risk (${maxHistProb}% historical delay rate & tight deadline buffer).`;
  } else if (riskLevel === 'MEDIUM') {
    explanation = `Moderate delay risk. Expected arrival provides a ${Math.max(0, bufferMinutes)} min buffer before target deadline.`;
  } else {
    explanation = `Low risk. Service operating on schedule with ${maxHistProb}% historical disruption probability.`;
  }

  return {
    riskScore,
    riskLevel,
    factors: {
      historicalProbability: maxHistProb,
      currentDelayMinutes: totalCurrentDelay,
      transferPenalty,
      deadlineRiskPenalty
    },
    explanation
  };
}
