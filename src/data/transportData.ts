import { TransportItem } from '../types/journey';

export const CHENNAI_COORDS: [number, number] = [13.0827, 80.2707];
export const CMBT_COORDS: [number, number] = [13.0694, 80.1948];
export const SRIPERUMBUDUR_COORDS: [number, number] = [12.9697, 79.9419];
export const KATPADI_COORDS: [number, number] = [12.9717, 79.1378];
export const VELLORE_BUS_COORDS: [number, number] = [12.9250, 79.1350];

export const INITIAL_TRANSPORT_DATASET: TransportItem[] = [
  {
    id: 'T101',
    name: 'Brindavan Superfast Express (Train 12639)',
    mode: 'train',
    origin: 'Chennai Central (MAS)',
    originCoords: CHENNAI_COORDS,
    destination: 'Katpadi Junction (KPD / Vellore)',
    destinationCoords: KATPADI_COORDS,
    intermediateStops: [
      { name: 'Arakkonam Jn', coords: [13.0784, 79.6681] }
    ],
    scheduledDeparture: '08:00 AM',
    scheduledArrival: '09:30 AM',
    departureMinutes: 480, // 8:00 AM
    durationMinutes: 90,
    currentDelayMinutes: 0,
    historicalDelayProbability: 62, // 62% historical disruption risk on track segment
    costINR: 120,
    walkingDistanceKm: 0.4,
    transfersCount: 0,
    status: 'on-time',
    disruptionReason: 'Signal failure vulnerability near Arakkonam section',
    capacityStatus: 'Moderate'
  },
  {
    id: 'B201',
    name: 'TNSTC Deluxe Express Bus (Route 430)',
    mode: 'bus',
    origin: 'Chennai CMBT (Koyambedu)',
    originCoords: CMBT_COORDS,
    destination: 'Vellore New Bus Stand',
    destinationCoords: VELLORE_BUS_COORDS,
    intermediateStops: [
      { name: 'Sriperumbudur Toll', coords: SRIPERUMBUDUR_COORDS }
    ],
    scheduledDeparture: '08:15 AM',
    scheduledArrival: '09:45 AM',
    departureMinutes: 495, // 8:15 AM
    durationMinutes: 90,
    currentDelayMinutes: 0,
    historicalDelayProbability: 18, // 18% historical delay risk (dedicated highway lane)
    costINR: 90,
    walkingDistanceKm: 0.6,
    transfersCount: 0,
    status: 'on-time',
    capacityStatus: 'High Availability'
  },
  {
    id: 'B202',
    name: 'SETC Air Conditioned Volvo Coach (Route 435-AC)',
    mode: 'bus',
    origin: 'Chennai CMBT (Koyambedu)',
    originCoords: CMBT_COORDS,
    destination: 'Vellore New Bus Stand',
    destinationCoords: VELLORE_BUS_COORDS,
    scheduledDeparture: '08:30 AM',
    scheduledArrival: '09:50 AM',
    departureMinutes: 510, // 8:30 AM
    durationMinutes: 80,
    currentDelayMinutes: 0,
    historicalDelayProbability: 12, // 12% delay risk
    costINR: 180,
    walkingDistanceKm: 0.2,
    transfersCount: 0,
    status: 'on-time',
    capacityStatus: 'Moderate'
  },
  {
    id: 'T102',
    name: 'Vellore Passenger Shuttle (Train 56007)',
    mode: 'train',
    origin: 'Chennai Central (MAS)',
    originCoords: CHENNAI_COORDS,
    destination: 'Katpadi Junction (KPD / Vellore)',
    destinationCoords: KATPADI_COORDS,
    scheduledDeparture: '07:30 AM',
    scheduledArrival: '09:15 AM',
    departureMinutes: 450, // 7:30 AM
    durationMinutes: 105,
    currentDelayMinutes: 0,
    historicalDelayProbability: 45,
    costINR: 45,
    walkingDistanceKm: 0.8,
    transfersCount: 0,
    status: 'on-time',
    capacityStatus: 'High Availability'
  },
  {
    id: 'M301',
    name: 'Metro Line + Intercity Express Shuttle',
    mode: 'metro',
    origin: 'Chennai Central Metro',
    originCoords: CHENNAI_COORDS,
    destination: 'Vellore New Bus Stand',
    destinationCoords: VELLORE_BUS_COORDS,
    intermediateStops: [
      { name: 'Koyambedu Metro Transfer', coords: CMBT_COORDS }
    ],
    scheduledDeparture: '08:10 AM',
    scheduledArrival: '09:35 AM',
    departureMinutes: 490, // 8:10 AM
    durationMinutes: 85,
    currentDelayMinutes: 0,
    historicalDelayProbability: 25,
    costINR: 140,
    walkingDistanceKm: 0.5,
    transfersCount: 1,
    status: 'on-time',
    capacityStatus: 'High Availability'
  }
];
