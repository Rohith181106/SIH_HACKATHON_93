import { TransportItem, RouteSegment, CandidateRoute } from '../types/journey';
import { CHENNAI_COORDS, CMBT_COORDS, KATPADI_COORDS, VELLORE_BUS_COORDS, SRIPERUMBUDUR_COORDS } from '../data/transportData';

// Helper to convert departure minutes to time string (e.g. 520 -> 08:40 AM)
export function minutesToTimeString(minutes: number): string {
  const normalized = (minutes + 1440) % 1440;
  const hours24 = Math.floor(normalized / 60);
  const mins = normalized % 60;
  const period = hours24 >= 12 ? 'PM' : 'AM';
  const hours12 = hours24 % 12 === 0 ? 12 : hours24 % 12;
  const minsStr = mins < 10 ? `0${mins}` : `${mins}`;
  return `${hours12}:${minsStr} ${period}`;
}

export function generateCandidateRoutes(dataset: TransportItem[]): CandidateRoute[] {
  const trainItem = dataset.find(d => d.id === 'T101') || dataset[0];
  const busItem = dataset.find(d => d.id === 'B201') || dataset[1];
  const acBusItem = dataset.find(d => d.id === 'B202') || dataset[2];
  const shuttleTrainItem = dataset.find(d => d.id === 'T102') || dataset[3];
  const metroItem = dataset.find(d => d.id === 'M301') || dataset[4];

  // Route A: Express Train (T101)
  const routeA_segments: RouteSegment[] = [
    {
      id: 'seg-a1',
      mode: 'train',
      transportId: trainItem.id,
      transportName: trainItem.name,
      from: trainItem.origin,
      fromCoords: trainItem.originCoords,
      to: trainItem.destination,
      toCoords: trainItem.destinationCoords,
      polylinePoints: [
        CHENNAI_COORDS,
        [13.0784, 79.6681], // Arakkonam
        KATPADI_COORDS
      ],
      departureTime: trainItem.scheduledDeparture,
      arrivalTime: minutesToTimeString(trainItem.departureMinutes + trainItem.durationMinutes + trainItem.currentDelayMinutes),
      durationMinutes: trainItem.durationMinutes,
      currentDelayMinutes: trainItem.currentDelayMinutes,
      historicalDelayProbability: trainItem.historicalDelayProbability,
      costINR: trainItem.costINR,
      walkingDistanceKm: trainItem.walkingDistanceKm,
      isDisrupted: trainItem.currentDelayMinutes > 0
    }
  ];

  // Route B: Deluxe Bus (B201)
  const routeB_segments: RouteSegment[] = [
    {
      id: 'seg-b1',
      mode: 'bus',
      transportId: busItem.id,
      transportName: busItem.name,
      from: busItem.origin,
      fromCoords: busItem.originCoords,
      to: busItem.destination,
      toCoords: busItem.destinationCoords,
      polylinePoints: [
        CMBT_COORDS,
        SRIPERUMBUDUR_COORDS,
        [12.9287, 79.3323], // Ranipet
        VELLORE_BUS_COORDS
      ],
      departureTime: busItem.scheduledDeparture,
      arrivalTime: minutesToTimeString(busItem.departureMinutes + busItem.durationMinutes + busItem.currentDelayMinutes),
      durationMinutes: busItem.durationMinutes,
      currentDelayMinutes: busItem.currentDelayMinutes,
      historicalDelayProbability: busItem.historicalDelayProbability,
      costINR: busItem.costINR,
      walkingDistanceKm: busItem.walkingDistanceKm,
      isDisrupted: busItem.currentDelayMinutes > 0
    }
  ];

  // Route C: Multimodal Train + Express Bus Bypass (T101 / local + Highway Express)
  const routeC_segments: RouteSegment[] = [
    {
      id: 'seg-c1',
      mode: 'metro',
      transportName: 'Metro Green Line (Chennai Central → CMBT)',
      from: 'Chennai Central Metro',
      fromCoords: CHENNAI_COORDS,
      to: 'Koyambedu Metro (CMBT)',
      toCoords: CMBT_COORDS,
      polylinePoints: [CHENNAI_COORDS, CMBT_COORDS],
      departureTime: '08:05 AM',
      arrivalTime: '08:20 AM',
      durationMinutes: 15,
      currentDelayMinutes: 0,
      historicalDelayProbability: 5,
      costINR: 30,
      walkingDistanceKm: 0.2
    },
    {
      id: 'seg-c2',
      mode: 'bus',
      transportId: acBusItem.id,
      transportName: acBusItem.name,
      from: acBusItem.origin,
      fromCoords: acBusItem.originCoords,
      to: acBusItem.destination,
      toCoords: acBusItem.destinationCoords,
      polylinePoints: [CMBT_COORDS, SRIPERUMBUDUR_COORDS, VELLORE_BUS_COORDS],
      departureTime: '08:30 AM',
      arrivalTime: minutesToTimeString(acBusItem.departureMinutes + acBusItem.durationMinutes + acBusItem.currentDelayMinutes),
      durationMinutes: acBusItem.durationMinutes,
      currentDelayMinutes: acBusItem.currentDelayMinutes,
      historicalDelayProbability: acBusItem.historicalDelayProbability,
      costINR: acBusItem.costINR,
      walkingDistanceKm: 0.2,
      isDisrupted: acBusItem.currentDelayMinutes > 0
    }
  ];

  // Route D: Budget Passenger Shuttle Train (T102)
  const routeD_segments: RouteSegment[] = [
    {
      id: 'seg-d1',
      mode: 'train',
      transportId: shuttleTrainItem.id,
      transportName: shuttleTrainItem.name,
      from: shuttleTrainItem.origin,
      fromCoords: shuttleTrainItem.originCoords,
      to: shuttleTrainItem.destination,
      toCoords: shuttleTrainItem.destinationCoords,
      polylinePoints: [CHENNAI_COORDS, [13.0784, 79.6681], KATPADI_COORDS],
      departureTime: shuttleTrainItem.scheduledDeparture,
      arrivalTime: minutesToTimeString(shuttleTrainItem.departureMinutes + shuttleTrainItem.durationMinutes + shuttleTrainItem.currentDelayMinutes),
      durationMinutes: shuttleTrainItem.durationMinutes,
      currentDelayMinutes: shuttleTrainItem.currentDelayMinutes,
      historicalDelayProbability: shuttleTrainItem.historicalDelayProbability,
      costINR: shuttleTrainItem.costINR,
      walkingDistanceKm: shuttleTrainItem.walkingDistanceKm,
      isDisrupted: shuttleTrainItem.currentDelayMinutes > 0
    }
  ];

  // Build Route Candidates list
  const candidates: { id: string; title: string; tagline: string; segments: RouteSegment[] }[] = [
    {
      id: 'route-a',
      title: 'Route A — Brindavan Express Direct Train',
      tagline: 'Direct rail corridor from Chennai Central to Katpadi Jn.',
      segments: routeA_segments
    },
    {
      id: 'route-b',
      title: 'Route B — TNSTC Highway Deluxe Bus',
      tagline: 'Direct highway coach via NH48 express bypass.',
      segments: routeB_segments
    },
    {
      id: 'route-c',
      title: 'Route C — Metro Transfer + Volvo AC Coach',
      tagline: 'Rapid Metro connection to Koyambedu + Premium Volvo Bus.',
      segments: routeC_segments
    },
    {
      id: 'route-d',
      title: 'Route D — Vellore Passenger Shuttle Train',
      tagline: 'Economy rail option with early departure.',
      segments: routeD_segments
    }
  ];

  return candidates.map(c => {
    const modes = Array.from(new Set(c.segments.map(s => s.mode)));
    const totalTimeMinutes = c.segments.reduce((sum, s) => sum + s.durationMinutes + s.currentDelayMinutes, 0);
    const totalCostINR = c.segments.reduce((sum, s) => sum + s.costINR, 0);
    const totalTransfers = c.segments.length - 1;
    const totalWalkingDistanceKm = c.segments.reduce((sum, s) => sum + s.walkingDistanceKm, 0);
    const currentDelayMinutes = c.segments.reduce((sum, s) => sum + s.currentDelayMinutes, 0);
    const historicalDelayProbability = Math.round(
      c.segments.reduce((sum, s) => sum + s.historicalDelayProbability, 0) / c.segments.length
    );

    // Calculate arrival time in minutes from midnight
    // Base departure: first segment departure
    const firstSeg = c.segments[0];
    let depMins = 480; // default 8:00 AM
    if (firstSeg.departureTime.includes('07:30')) depMins = 450;
    else if (firstSeg.departureTime.includes('08:00')) depMins = 480;
    else if (firstSeg.departureTime.includes('08:05')) depMins = 485;
    else if (firstSeg.departureTime.includes('08:15')) depMins = 495;
    else if (firstSeg.departureTime.includes('08:30')) depMins = 510;

    const expectedArrivalMinutes = depMins + totalTimeMinutes;
    const scheduledArrivalMinutes = depMins + c.segments.reduce((sum, s) => sum + s.durationMinutes, 0);

    return {
      id: c.id,
      title: c.title,
      tagline: c.tagline,
      modes,
      segments: c.segments,
      totalTimeMinutes,
      scheduledArrivalTime: minutesToTimeString(scheduledArrivalMinutes),
      expectedArrivalTime: minutesToTimeString(expectedArrivalMinutes),
      expectedArrivalMinutes,
      totalCostINR,
      totalTransfers,
      totalWalkingDistanceKm: parseFloat(totalWalkingDistanceKm.toFixed(1)),
      currentDelayMinutes,
      historicalDelayProbability,
      riskScore: 0,
      riskLevel: 'LOW',
      utilityScore: 0,
      deadlineBreached: false,
      explanation: '',
      isRecommended: false,
      scoreBreakdown: {
        timeScore: 0,
        costScore: 0,
        transfersScore: 0,
        riskScore: 0,
        walkScore: 0,
        deadlinePenalty: 0
      }
    };
  });
}
