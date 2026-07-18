import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Language } from '../types';
import { MOCK_CASES } from '../data/mockData';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import L from 'leaflet';

interface StateCommandScreenProps {
  language: Language;
  onTriggerToast: (msg: string, type?: 'success' | 'warning' | 'error' | 'info') => void;
}

export default function StateCommandScreen({
  language,
  onTriggerToast
}: StateCommandScreenProps) {
  const [directivesList, setDirectivesList] = useState<string[]>([
    'Initiate statewide audit on shell cargo logistics companies with offshore routing.',
    'Deploy immediate thermal hotspots cameras at entry checkpoints near Outer Ring Road.'
  ]);
  const [newDirective, setNewDirective] = useState('');

  const mapRef = useRef<L.Map | null>(null);

  const districtPerformanceData = [
    { name: 'Bengaluru', SolvedRatio: 88, ActiveCases: 42 },
    { name: 'Mysuru', SolvedRatio: 92, ActiveCases: 15 },
    { name: 'Hubballi', SolvedRatio: 84, ActiveCases: 21 },
    { name: 'Mangaluru', SolvedRatio: 90, ActiveCases: 11 },
    { name: 'Belagavi', SolvedRatio: 78, ActiveCases: 19 },
    { name: 'Kalaburagi', SolvedRatio: 81, ActiveCases: 25 }
  ];

  // Dynamic calculations for District Bubbles on Map
  const districtStats = useMemo(() => {
    const stats: Record<string, { total: number; heinous: number; nonHeinous: number; lat: number; lng: number }> = {};
    
    // District centroids for visual mapping on Karnataka scale
    const centroids: Record<string, [number, number]> = {
      'Bengaluru City': [12.9716, 77.5946],
      'Mysuru': [12.2958, 76.6394],
      'Hubballi-Dharwad': [15.3647, 75.1240],
      'Mangaluru City': [12.9141, 74.8560],
      'Belagavi': [15.8527, 74.5042],
      'Kalaburagi': [17.3291, 76.8343],
      'Shivamogga': [13.9299, 75.5681],
      'Udupi': [13.3409, 74.7421],
    };

    MOCK_CASES.forEach(c => {
      const dist = c.district || 'Bengaluru City';
      if (!stats[dist]) {
        const centroid = centroids[dist] || [13.0, 76.8];
        stats[dist] = {
          total: 0,
          heinous: 0,
          nonHeinous: 0,
          lat: centroid[0],
          lng: centroid[1],
        };
      }
      stats[dist].total += 1;
      if (c.gravityOffence === 'Heinous') {
        stats[dist].heinous += 1;
      } else {
        stats[dist].nonHeinous += 1;
      }
    });

    return Object.entries(stats).map(([name, data]) => {
      const heinousRatio = data.total > 0 ? (data.heinous / data.total) * 100 : 0;
      let bubbleColor = '#06b6d4'; // Cyan default
      if (heinousRatio > 30) {
        bubbleColor = '#ef4444'; // Red alarm
      } else if (heinousRatio >= 15) {
        bubbleColor = '#f59e0b'; // Amber warn
      }

      return {
        name,
        total: data.total,
        heinous: data.heinous,
        nonHeinous: data.nonHeinous,
        heinousRatio,
        lat: data.lat,
        lng: data.lng,
        color: bubbleColor,
      };
    });
  }, []);

  // Initialize and Render DGP Command Bubble Map
  useEffect(() => {
    const mapContainer = document.getElementById('dgp-command-map');
    if (!mapContainer) return;

    // Centered on Central Karnataka to fit all district bubbles elegantly
    const map = L.map('dgp-command-map', {
      center: [14.1, 76.2],
      zoom: 7,
      zoomControl: true,
    });

    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; OpenStreetMap contributors &copy; CARTO',
      subdomains: 'abcd',
      maxZoom: 20
    }).addTo(map);

    const layersGroup = L.layerGroup().addTo(map);
    mapRef.current = map;

    // Plot District Bubbles
    districtStats.forEach(d => {
      // Glow rings scaled to case count
      L.circle([d.lat, d.lng], {
        radius: Math.max(15000, d.total * 6500),
        className: d.heinousRatio > 30 
          ? 'heatmap-glow-heinous' 
          : d.heinousRatio >= 15 
            ? 'heatmap-glow-heinous-inner'
            : 'heatmap-glow-nonheinous',
      }).addTo(layersGroup);

      // Inner dense marker bubble
      L.circle([d.lat, d.lng], {
        radius: Math.max(7000, d.total * 3000),
        color: d.color,
        weight: 1.5,
        fillColor: d.color,
        fillOpacity: 0.55,
      }).bindPopup(`
        <div class="p-2 font-sans text-xs min-w-[170px]">
          <div class="flex items-center justify-between gap-2 border-b border-slate-800 pb-1 mb-1.5">
            <span class="font-mono text-[8px] font-bold text-slate-400 uppercase tracking-widest">DISTRICT SUMMARY</span>
            <span class="bg-slate-950 text-white font-mono text-[9px] font-bold px-1.5 py-0.5 rounded border border-slate-800">${d.total} Cases</span>
          </div>
          <p class="text-white font-bold text-sm mb-1">${d.name}</p>
          <div class="space-y-1 mt-1 text-[11px]">
            <div class="flex justify-between">
              <span class="text-slate-400">Heinous Offences:</span>
              <span class="text-red-400 font-bold font-mono">${d.heinous}</span>
            </div>
            <div class="flex justify-between">
              <span class="text-slate-400">Non-Heinous:</span>
              <span class="text-cyan-400 font-bold font-mono">${d.nonHeinous}</span>
            </div>
            <div class="flex justify-between border-t border-slate-900 pt-1 mt-1">
              <span class="text-slate-500 font-mono">Heinous Ratio:</span>
              <span class="font-bold font-mono" style="color: ${d.color}">${d.heinousRatio.toFixed(1)}%</span>
            </div>
          </div>
        </div>
      `).addTo(layersGroup);
    });

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, [districtStats]);

  const handleBroadcastDirective = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDirective.trim()) return;

    setDirectivesList(prev => [newDirective, ...prev]);
    onTriggerToast('Statewide DGP Directive broadcasted to all district grids!', 'success');
    setNewDirective('');
  };

  return (
    <div className="space-y-6">
      
      {/* DGP Command Stat blocks */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-4">
          <span className="text-[10px] font-mono text-slate-500 uppercase">State Districts Active</span>
          <span className="text-xl font-mono font-bold text-white block mt-1">8 GRIDS</span>
        </div>
        <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-4">
          <span className="text-[10px] font-mono text-slate-500 uppercase">Active Investigators</span>
          <span className="text-xl font-mono font-bold text-white block mt-1">45 OFFICERS</span>
        </div>
        <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-4">
          <span className="text-[10px] font-mono text-slate-500 uppercase">State Solved Ratio</span>
          <span className="text-xl font-mono font-bold text-teal-400 block mt-1">84.2 %</span>
        </div>
        <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-4">
          <span className="text-[10px] font-mono text-slate-500 uppercase">Supervisory Threat Index</span>
          <span className="text-xl font-mono font-bold text-red-400 block mt-1">CRITICAL (92%)</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: Solved Ratio and District Bubble Map */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Performance Chart Panel */}
          <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-5 space-y-4">
            <div className="border-b border-slate-800 pb-2">
              <span className="text-[9px] font-mono text-slate-500 uppercase font-bold">DISTRICT METRICS</span>
              <h3 className="text-xs font-bold text-white mt-0.5">District Crime Solved Performance %</h3>
            </div>

            <div className="h-64 w-full text-xs">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={districtPerformanceData}>
                  <CartesianGrid strokeDasharray="2 2" stroke="#1e293b" />
                  <XAxis dataKey="name" stroke="#64748b" />
                  <YAxis stroke="#64748b" />
                  <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155' }} />
                  <Bar dataKey="SolvedRatio" fill="#14b8a6" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Interactive District-Bubble Map Card */}
          <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-5 space-y-4">
            <div className="border-b border-slate-800 pb-2 flex justify-between items-center">
              <div>
                <span className="text-[9px] font-mono text-teal-400 uppercase font-bold">STATE COMMAND CENTER GRID</span>
                <h3 className="text-xs font-bold text-white mt-0.5">District Geospatial Threat Matrix</h3>
              </div>
              <span className="text-[8px] font-mono text-slate-500 uppercase">Realtime Bubble Scale</span>
            </div>

            <div className="relative">
              {/* Dark Map Canvas */}
              <div id="dgp-command-map" className="h-[340px] w-full rounded-xl border border-slate-800/80 overflow-hidden z-0"></div>

              {/* Float Legend for Command Map */}
              <div className="absolute bottom-4 right-4 bg-slate-950/90 border border-slate-800/80 p-2.5 rounded-lg flex flex-col gap-1.5 z-[1000] text-[9px] font-mono text-slate-400 shadow-xl">
                <span className="text-[8px] font-bold text-slate-500 uppercase tracking-widest block border-b border-slate-900 pb-1 mb-0.5">HEINOUS RATIO</span>
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500/70 border border-red-500"></span>
                  <span>Critical Risk (&gt;30%)</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500/70 border border-amber-500"></span>
                  <span>Moderate Risk (15%-30%)</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-cyan-400/70 border border-cyan-400"></span>
                  <span>Low Risk (&lt;15%)</span>
                </div>
                <div className="text-[7px] text-slate-500 mt-0.5 border-t border-slate-900 pt-1">
                  Bubble size matches total cases
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: DGP Directive broadcast center */}
        <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-5 flex flex-col justify-between h-[360px] lg:h-[460px] xl:h-[420px]">
          <form onSubmit={handleBroadcastDirective} className="space-y-4 flex-1">
            <div className="border-b border-slate-800 pb-2">
              <span className="text-[9px] font-mono text-teal-400 uppercase font-bold">SUPERVISORY RADAR</span>
              <h3 className="text-xs font-bold text-white mt-0.5">BROADCAST STATEWIDE DIRECTIVE</h3>
            </div>

            <textarea
              required
              rows={3}
              value={newDirective}
              onChange={(e) => setNewDirective(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white resize-none h-20 outline-none focus:border-red-500/50 transition-all font-sans"
              placeholder="e.g. Initiate look-out notice for suspect vehicles..."
            />

            <button
              type="submit"
              className="w-full py-2 bg-red-500 hover:bg-red-400 text-slate-950 font-bold text-xs rounded-lg transition-all cursor-pointer flex items-center justify-center gap-1 uppercase tracking-wide"
            >
              <span className="material-symbols-outlined text-base">campaign</span>
              Broadcast Alert
            </button>
          </form>

          {/* Active Broadcasts feed */}
          <div className="space-y-2 mt-4 pt-4 border-t border-slate-800/60 overflow-y-auto max-h-32">
            <span className="text-[8px] font-mono text-slate-500 uppercase block font-bold">ACTIVE BROADCASTS</span>
            {directivesList.map((dir, idx) => (
              <div key={idx} className="p-1.5 bg-slate-950 border border-slate-900 rounded text-[10px] text-slate-300 leading-normal font-sans">
                🚨 {dir}
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
