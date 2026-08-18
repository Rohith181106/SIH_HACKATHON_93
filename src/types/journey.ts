export type TravelPriority = 
  | 'fastest' 
  | 'cheapest' 
  | 'least-walking' 
  | 'fewest-transfers' 
  | 'most-reliable';

export type TransportMode = 'train' | 'bus' | 'metro' | 'walk';

export type TransportStatus = 'on-time' | 'delayed' | 'cancelled' | 'rerouted';

export interface TransportItem {
  id: string;
  name: string;
  mode: TransportMode;
  origin: string;
  originCoords: [number, number];
  destination: string;
  destinationCoords: [number, number];
  intermediateStops?: { name: string; coords: [number, number] }[];
  scheduledDeparture: string;
  scheduledArrival: string;
  departureMinutes: number; // e.g., 480 for 08:00 AM
  durationMinutes: number;
  currentDelayMinutes: number;
  historicalDelayProbability: number; // Percentage 0 - 100
  costINR: number;
  walkingDistanceKm: number;
  transfersCount: number;
  status: TransportStatus;
  disruptionReason?: string;
  capacityStatus?: 'High Availability' | 'Moderate' | 'Nearly Full';
}

export interface RouteSegment {
  id: string;
  mode: TransportMode;
  transportId?: string;
  transportName: string;
  from: string;
  fromCoords: [number, number];
  to: string;
  toCoords: [number, number];
  polylinePoints: [number, number][];
  departureTime: string;
  arrivalTime: string;
  durationMinutes: number;
  currentDelayMinutes: number;
  historicalDelayProbability: number;
  costINR: number;
  walkingDistanceKm: number;
  isDisrupted?: boolean;
}

export interface CandidateRoute {
  id: string;
  title: string;
  tagline: string;
  modes: TransportMode[];
  segments: RouteSegment[];
  totalTimeMinutes: number;
  scheduledArrivalTime: string;
  expectedArrivalTime: string;
  expectedArrivalMinutes: number;
  totalCostINR: number;
  totalTransfers: number;
  totalWalkingDistanceKm: number;
  currentDelayMinutes: number;
  historicalDelayProbability: number; // Aggregate risk %
  riskScore: number; // 0 - 100
  riskLevel: 'LOW' | 'MEDIUM' | 'HIGH';
  utilityScore: number; // Overall ranking score
  deadlineBreached: boolean;
  explanation: string;
  isRecommended: boolean;
  scoreBreakdown: {
    timeScore: number;
    costScore: number;
    transfersScore: number;
    riskScore: number;
    walkScore: number;
    deadlinePenalty: number;
  };
}

export interface DisruptionState {
  trainDelayMinutes: number;
  busDelayMinutes: number;
  signalFailure: boolean;
  activeDisruptionMessage: string | null;
}

export interface JourneyQueryParams {
  origin: string;
  destination: string;
  targetArrivalTime: string; // e.g. "10:00 AM"
  targetArrivalMinutes: number; // e.g. 600
  priority: TravelPriority;
}
