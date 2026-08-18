import React, { useEffect, useRef } from 'react';
import { CandidateRoute } from '../types/journey';
import { CHENNAI_COORDS, CMBT_COORDS, KATPADI_COORDS, VELLORE_BUS_COORDS, SRIPERUMBUDUR_COORDS } from '../data/transportData';
import L from 'leaflet';

interface MapViewProps {
  recommendedRoute: CandidateRoute | null;
  allRoutes: CandidateRoute[];
  selectedRouteId: string | null;
  onSelectRoute: (id: string) => void;
  trainDelayMinutes: number;
}

export const MapView: React.FC<MapViewProps> = ({
  recommendedRoute,
  allRoutes,
  selectedRouteId,
  onSelectRoute,
  trainDelayMinutes
}) => {
  const mapRef = useRef<L.Map | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const layersRef = useRef<L.LayerGroup | null>(null);

  const activeRoute = allRoutes.find(r => r.id === selectedRouteId) || recommendedRoute || allRoutes[0];

  useEffect(() => {
    if (!containerRef.current) return;

    // Initialize Map if not already initialized
    if (!mapRef.current) {
      const map = L.map(containerRef.current, {
        center: [13.0000, 79.7000],
        zoom: 9,
        zoomControl: true,
        scrollWheelZoom: true
      });

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors | Smart Journey Assistant'
      }).addTo(map);

      layersRef.current = L.layerGroup().addTo(map);
      mapRef.current = map;
    }

    const map = mapRef.current;
    const layerGroup = layersRef.current;
    if (!map || !layerGroup) return;

    // Clear previous vector layers
    layerGroup.clearLayers();

    // 1. Render Station / Stop Nodes
    const stationNodes = [
      { name: 'Chennai Central (MAS)', coords: CHENNAI_COORDS, icon: '📍', type: 'origin' },
      { name: 'Chennai CMBT (Bus Terminal)', coords: CMBT_COORDS, icon: '🚌', type: 'hub' },
      { name: 'Sriperumbudur Toll', coords: SRIPERUMBUDUR_COORDS, icon: '🛑', type: 'stop' },
      { name: 'Arakkonam Rail Junction', coords: [13.0784, 79.6681] as [number, number], icon: '🚉', type: 'stop' },
      { name: 'Katpadi Junction (KPD)', coords: KATPADI_COORDS, icon: '🏁', type: 'destination' },
      { name: 'Vellore New Bus Stand', coords: VELLORE_BUS_COORDS, icon: '🏁', type: 'destination' }
    ];

    stationNodes.forEach(node => {
      const isDestination = node.type === 'destination';
      const isOrigin = node.type === 'origin';

      const customIcon = L.divIcon({
        className: 'custom-map-pin',
        html: `
          <div style="
            background: ${isOrigin ? '#0284c7' : isDestination ? '#10b981' : '#1e293b'};
            color: #ffffff;
            padding: 6px 10px;
            border-radius: 20px;
            border: 2px solid ${isOrigin ? '#38bdf8' : isDestination ? '#34d399' : '#64748b'};
            font-size: 11px;
            font-weight: 700;
            white-space: nowrap;
            box-shadow: 0 4px 12px rgba(0,0,0,0.4);
            display: flex;
            align-items: center;
            gap: 4px;
          ">
            <span>${node.icon}</span>
            <span>${node.name.split(' ')[0]}</span>
          </div>
        `,
        iconSize: [120, 30],
        iconAnchor: [60, 15]
      });

      L.marker(node.coords, { icon: customIcon })
        .bindPopup(`
          <div style="font-family: sans-serif; padding: 4px;">
            <strong style="color: #38bdf8;">${node.name}</strong>
            <p style="margin: 4px 0 0 0; font-size: 11px; color: #94a3b8;">Multimodal Transport Node</p>
          </div>
        `)
        .addTo(layerGroup);
    });

    // 2. Render Route Polylines
    allRoutes.forEach(route => {
      const isSelected = route.id === activeRoute?.id;
      const isRecommended = route.isRecommended;

      route.segments.forEach(segment => {
        const isDisrupted = segment.isDisrupted || (segment.mode === 'train' && trainDelayMinutes > 0);

        let strokeColor = '#64748b'; // default slate
        let strokeWidth = 4;
        let strokeDash = undefined;

        if (isSelected) {
          strokeColor = isRecommended ? '#10b981' : '#0284c7'; // Emerald green if recommended, Cyan if selected alternative
          strokeWidth = 6;
        } else {
          strokeColor = '#475569';
          strokeWidth = 3;
          strokeDash = '5, 8';
        }

        if (isDisrupted && isSelected) {
          strokeColor = '#ef4444'; // Disrupted segment in Red
        }

        const polyline = L.polyline(segment.polylinePoints, {
          color: strokeColor,
          weight: strokeWidth,
          opacity: isSelected ? 0.95 : 0.4,
          dashArray: strokeDash
        }).addTo(layerGroup);

        // Add popup for segment
        polyline.bindPopup(`
          <div style="font-family: sans-serif; padding: 6px;">
            <div style="font-weight: 700; font-size: 13px; color: #f8fafc;">
              ${segment.mode === 'train' ? '🚆' : segment.mode === 'bus' ? '🚌' : '🚇'} ${segment.transportName}
            </div>
            <div style="font-size: 11px; color: #cbd5e1; margin-top: 4px;">
              Route: ${segment.from} → ${segment.to}<br/>
              Duration: ${segment.durationMinutes} mins | Fare: ₹${segment.costINR}<br/>
              ${isDisrupted ? `<span style="color: #f87171; font-weight: 700;">⚠️ ACTIVE DELAY: +${trainDelayMinutes}m</span>` : '<span style="color: #34d399;">🟢 On Time</span>'}
            </div>
          </div>
        `);
      });
    });

    // 3. Render Disruption Alert Badge Marker near Arakkonam if train delayed
    if (trainDelayMinutes > 0) {
      const disruptionCoords: [number, number] = [13.0784, 79.6681];
      const alertIcon = L.divIcon({
        className: 'disruption-alert-pin',
        html: `
          <div style="
            background: #ef4444;
            color: #ffffff;
            padding: 6px 12px;
            border-radius: 20px;
            border: 2px solid #ffffff;
            font-size: 11px;
            font-weight: 800;
            white-space: nowrap;
            box-shadow: 0 0 15px rgba(239, 68, 68, 0.8);
            animation: pulse 1.5s infinite;
          ">
            ⚠️ DELAYED TRACK SEGMENT (+${trainDelayMinutes}m)
          </div>
        `,
        iconSize: [180, 30],
        iconAnchor: [90, 15]
      });

      L.marker(disruptionCoords, { icon: alertIcon })
        .bindPopup(`
          <div style="font-family: sans-serif; padding: 6px;">
            <strong style="color: #ef4444;">⚠️ Active Track Disruption</strong>
            <p style="margin: 4px 0 0 0; font-size: 11px; color: #e2e8f0;">
              Brindavan Express (T101) experiencing a +${trainDelayMinutes} min delay on Arakkonam rail section.<br/>
              <em>System recommending highway bus bypass.</em>
            </p>
          </div>
        `)
        .addTo(layerGroup);
    }

  }, [allRoutes, selectedRouteId, recommendedRoute, trainDelayMinutes]);

  return (
    <div className="rounded-2xl bg-slate-900 border border-slate-800 p-4 shadow-2xl space-y-3">
      
      {/* Map Header & Controls */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-extrabold text-white flex items-center gap-2">
            <span>🗺️ Multimodal Geographic Journey Map</span>
            {activeRoute?.isRecommended && (
              <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-[10px] font-bold">
                ⭐ AI Recommended Route Active
              </span>
            )}
          </h3>
          <p className="text-[11px] text-slate-400">Interactive OpenStreetMap visualizing stations, routes, and active delay segments.</p>
        </div>

        {/* Route Selector Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto max-w-md p-1 bg-slate-800 rounded-lg border border-slate-700">
          {allRoutes.map(r => {
            const isSelected = r.id === activeRoute?.id;
            return (
              <button
                key={r.id}
                onClick={() => onSelectRoute(r.id)}
                className={`px-2.5 py-1 rounded text-xs font-semibold whitespace-nowrap transition-all ${
                  isSelected
                    ? r.isRecommended 
                      ? 'bg-emerald-600 text-white shadow-md' 
                      : 'bg-cyan-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-white hover:bg-slate-700'
                }`}
              >
                {r.title.split('—')[0].trim()}
              </button>
            );
          })}
        </div>
      </div>

      {/* Leaflet Map Canvas */}
      <div className="relative w-full h-[380px] sm:h-[450px] rounded-xl overflow-hidden border border-slate-800">
        <div ref={containerRef} className="w-full h-full dark-tiles" />
      </div>

      {/* Multimodal Steps Sequence Indicator */}
      {activeRoute && (
        <div className="p-3 rounded-xl bg-slate-800/70 border border-slate-700/80 flex items-center justify-between text-xs">
          <div className="flex items-center gap-2 font-mono text-slate-300">
            <span className="text-slate-400 font-sans font-bold">Selected Flow:</span>
            {activeRoute.segments.map((seg, idx) => (
              <React.Fragment key={seg.id}>
                {idx > 0 && <span className="text-cyan-400 font-bold">→</span>}
                <span className="px-2 py-0.5 rounded bg-slate-900 border border-slate-700 font-sans font-semibold text-white flex items-center gap-1">
                  {seg.mode === 'train' ? '🚆' : seg.mode === 'bus' ? '🚌' : '🚇'}
                  {seg.mode.toUpperCase()} ({seg.from.split(' ')[0]} to {seg.to.split(' ')[0]})
                </span>
              </React.Fragment>
            ))}
          </div>

          <div className="flex items-center gap-4 text-slate-300 text-[11px]">
            <span>Time: <strong>{activeRoute.totalTimeMinutes}m</strong></span>
            <span>Cost: <strong>₹{activeRoute.totalCostINR}</strong></span>
            <span>Risk: <strong className={activeRoute.riskLevel === 'HIGH' ? 'text-red-400' : activeRoute.riskLevel === 'MEDIUM' ? 'text-amber-400' : 'text-emerald-400'}>{activeRoute.riskLevel}</strong></span>
          </div>
        </div>
      )}

    </div>
  );
};
