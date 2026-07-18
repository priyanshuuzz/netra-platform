import React, { useState, useMemo, useEffect } from 'react';
import { Language } from '../types';
import L from 'leaflet';
import { MOCK_CASES, DISTRICTS } from '../data/mockData';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
  Cell
} from 'recharts';

interface CrimeAnalyticsScreenProps {
  language: Language;
}

export default function CrimeAnalyticsScreen({ language }: CrimeAnalyticsScreenProps) {
  const [activeTab, setActiveTab] = useState<'trends' | 'districts' | 'seasonality' | 'calendar' | 'hotspots'>('trends');

  useEffect(() => {
    if (activeTab !== 'hotspots') return;
    
    let mapInstance: L.Map | null = null;

    const timer = setTimeout(() => {
      const mapContainer = document.getElementById('crime-hotspots-map');
      if (!mapContainer) return;

      mapInstance = L.map('crime-hotspots-map', {
        center: [13.0, 76.8],
        zoom: 7,
        zoomControl: true,
      });

      L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; OpenStreetMap contributors &copy; CARTO',
        subdomains: 'abcd',
        maxZoom: 20
      }).addTo(mapInstance);

      MOCK_CASES.forEach((c) => {
        if (!mapInstance) return;
        const isHeinous = c.gravityOffence === 'Heinous';
        
        L.circle([c.latitude, c.longitude], {
          radius: isHeinous ? 4000 : 2000,
          className: isHeinous ? 'heatmap-glow-heinous' : 'heatmap-glow-nonheinous',
        }).addTo(mapInstance);

        L.circle([c.latitude, c.longitude], {
          radius: isHeinous ? 1500 : 800,
          className: isHeinous ? 'heatmap-glow-heinous-inner' : 'heatmap-glow-nonheinous-inner',
        }).addTo(mapInstance);

        const customDot = L.divIcon({
          html: `<div class="w-2.5 h-2.5 rounded-full ${isHeinous ? 'bg-red-500 shadow shadow-red-500/50' : 'bg-cyan-400 shadow shadow-cyan-400/50'}"></div>`,
          className: 'custom-dot-icon',
          iconSize: [10, 10],
          iconAnchor: [5, 5]
        });

        const popupHTML = `
          <div class="p-1 font-sans text-xs">
            <div class="flex items-center justify-between gap-2 border-b border-slate-800 pb-1 mb-1">
              <span class="font-mono font-bold text-[10px] ${isHeinous ? 'text-red-400' : 'text-cyan-400'}">${c.caseMasterID}</span>
              <span class="text-[9px] text-slate-500 font-mono">${c.crimeRegisteredDate}</span>
            </div>
            <p class="text-white font-bold mb-0.5 text-[11px]">${c.policeStation}</p>
            <p class="text-[9px] text-slate-400 font-mono">${c.district}</p>
            <p class="text-[10px] text-slate-300 line-clamp-2 mt-1 leading-normal italic">"${c.briefFacts}"</p>
          </div>
        `;

        L.marker([c.latitude, c.longitude], { icon: customDot })
          .bindPopup(popupHTML)
          .addTo(mapInstance);
      });
    }, 100);

    return () => {
      clearTimeout(timer);
      if (mapInstance) {
        try {
          mapInstance.remove();
        } catch (e) {
          console.error("Cleanup error", e);
        }
      }
    };
  }, [activeTab, language]);

  // Aggregate cases by month
  const monthlyTrendsData = [
    { name: 'Jan 2026', Heinous: 10, NonHeinous: 24 },
    { name: 'Feb 2026', Heinous: 12, NonHeinous: 30 },
    { name: 'Mar 2026', Heinous: 15, NonHeinous: 28 },
    { name: 'Apr 2026', Heinous: 18, NonHeinous: 35 },
    { name: 'May 2026', Heinous: 22, NonHeinous: 40 },
    { name: 'Jun 2026', Heinous: 28, NonHeinous: 52 },
    { name: 'Jul 2026', Heinous: 31, NonHeinous: 48 }
  ];

  // District comparisons aggregated dynamically
  const districtData = useMemo(() => {
    const districtsCount: Record<string, { heinous: number; nonHeinous: number }> = {};
    DISTRICTS.forEach(d => {
      districtsCount[d] = { heinous: 0, nonHeinous: 0 };
    });

    MOCK_CASES.forEach(c => {
      if (!districtsCount[c.district]) {
        districtsCount[c.district] = { heinous: 0, nonHeinous: 0 };
      }
      if (c.gravityOffence === 'Heinous') {
        districtsCount[c.district].heinous += 1;
      } else {
        districtsCount[c.district].nonHeinous += 1;
      }
    });

    return Object.entries(districtsCount).map(([name, val]) => ({
      name,
      Heinous: val.heinous,
      NonHeinous: val.nonHeinous,
      Total: val.heinous + val.nonHeinous
    }));
  }, []);

  // Day of week seasonality
  const dayOfWeekData = [
    { name: 'Monday', Incidents: 12, Cyber: 8 },
    { name: 'Tuesday', Incidents: 14, Cyber: 11 },
    { name: 'Wednesday', Incidents: 19, Cyber: 15 },
    { name: 'Thursday', Incidents: 15, Cyber: 10 },
    { name: 'Friday', Incidents: 25, Cyber: 18 },
    { name: 'Saturday', Incidents: 32, Cyber: 22 },
    { name: 'Sunday', Incidents: 28, Cyber: 16 }
  ];

  // Calendar Heatmap simulated matrix of months and grid
  const calendarGrid = [
    { month: 'Jan 2026', density: [2, 4, 1, 5, 3, 2, 4, 6, 2, 1] },
    { month: 'Feb 2026', density: [3, 2, 5, 2, 1, 4, 6, 2, 3, 5] },
    { month: 'Mar 2026', density: [1, 5, 4, 3, 7, 2, 1, 4, 2, 6] },
    { month: 'Apr 2026', density: [4, 6, 2, 3, 5, 8, 4, 1, 3, 5] },
    { month: 'May 2026', density: [5, 3, 7, 8, 4, 6, 2, 9, 4, 3] },
    { month: 'Jun 2026', density: [9, 8, 6, 5, 12, 11, 4, 8, 6, 9] },
    { month: 'Jul 2026', density: [11, 10, 8, 12, 14, 9, 8, 11, 12, 10] }
  ];

  const getColorByIntensity = (val: number) => {
    if (val < 3) return 'bg-teal-950/20 text-teal-800';
    if (val < 6) return 'bg-teal-900/40 text-teal-600';
    if (val < 9) return 'bg-teal-700/60 text-teal-400 border border-teal-500/30';
    return 'bg-teal-500 text-slate-950 font-bold shadow-lg shadow-teal-500/20 animate-pulse';
  };

  return (
    <div className="space-y-6">
      {/* Tab Selectors header panel */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <h2 className="text-lg font-bold text-white tracking-wide uppercase font-mono">
            {language === 'en' ? 'POLICE ANALYTICS & MIS CENTER' : 'ಅಪರಾಧ ವಿಶ್ಲೇಷಣಾ ವಿಭಾಗ'}
          </h2>
          <p className="text-[11px] text-slate-400">
            Statistical crime insights, district heatmaps, and day-of-week seasonality index.
          </p>
        </div>

        {/* Action tabs buttons */}
        <div className="flex flex-wrap gap-1.5 bg-slate-950 p-1 rounded-xl border border-slate-900">
          <button
            onClick={() => setActiveTab('trends')}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
              activeTab === 'trends' ? 'bg-teal-500 text-slate-950' : 'text-slate-400 hover:text-white'
            }`}
          >
            TRENDS
          </button>
          <button
            onClick={() => setActiveTab('districts')}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
              activeTab === 'districts' ? 'bg-teal-500 text-slate-950' : 'text-slate-400 hover:text-white'
            }`}
          >
            DISTRICTS
          </button>
          <button
            onClick={() => setActiveTab('seasonality')}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
              activeTab === 'seasonality' ? 'bg-teal-500 text-slate-950' : 'text-slate-400 hover:text-white'
            }`}
          >
            SEASONALITY
          </button>
          <button
            onClick={() => setActiveTab('calendar')}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
              activeTab === 'calendar' ? 'bg-teal-500 text-slate-950' : 'text-slate-400 hover:text-white'
            }`}
          >
            CALENDAR
          </button>
          <button
            onClick={() => setActiveTab('hotspots')}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
              activeTab === 'hotspots' ? 'bg-teal-500 text-slate-950' : 'text-slate-400 hover:text-white'
            }`}
          >
            HOTSPOT HEATMAP
          </button>
        </div>
      </div>

      {/* Render Active Tab Visualization */}
      {activeTab === 'trends' && (
        <div className="bg-slate-900/60 p-6 rounded-xl border border-slate-800 space-y-4">
          <div className="border-b border-slate-800 pb-3 flex justify-between items-center">
            <div>
              <h3 className="text-sm font-bold text-white uppercase font-mono">
                {language === 'en' ? 'Long-Term Incident Velocity (2026)' : 'ದೀರ್ಘಕಾಲದ ಅಪರಾಧ ವೇಗ (೨೦೨೬)'}
              </h3>
              <p className="text-[10px] text-slate-400">Macro timelines analyzing Heinous vs Non-Heinous crime registration rates.</p>
            </div>
          </div>

          <div className="h-80 w-full text-xs">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyTrendsData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="name" stroke="#64748b" />
                <YAxis stroke="#64748b" />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155' }}
                  labelStyle={{ color: '#fff', fontSize: '11px' }}
                />
                <Legend wrapperStyle={{ fontSize: '11px' }} />
                <Area type="monotone" dataKey="Heinous" stroke="#f87171" fillOpacity={0.15} fill="#f87171" />
                <Area type="monotone" dataKey="NonHeinous" stroke="#38bdf8" fillOpacity={0.1} fill="#38bdf8" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {activeTab === 'districts' && (
        <div className="bg-slate-900/60 p-6 rounded-xl border border-slate-800 space-y-4">
          <div className="border-b border-slate-800 pb-3">
            <h3 className="text-sm font-bold text-white uppercase font-mono">
              {language === 'en' ? 'District Threat Matrix Breakdown' : 'ಜಿಲ್ಲಾವಾರು ಬೆದರಿಕೆ ಸೂಚ್ಯಂಕ ವಿಶ್ಲೇಷಣೆ'}
            </h3>
            <p className="text-[10px] text-slate-400">Comparing active investigations, gravity offences, and localized hotspots.</p>
          </div>

          <div className="h-80 w-full text-xs">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={districtData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="name" stroke="#64748b" fontSize={10} />
                <YAxis stroke="#64748b" />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155' }}
                  labelStyle={{ color: '#fff' }}
                />
                <Legend wrapperStyle={{ fontSize: '11px' }} />
                <Bar dataKey="Heinous" stackId="a" fill="#ef4444" />
                <Bar dataKey="NonHeinous" stackId="a" fill="#14b8a6" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {activeTab === 'seasonality' && (
        <div className="bg-slate-900/60 p-6 rounded-xl border border-slate-800 space-y-4">
          <div className="border-b border-slate-800 pb-3">
            <h3 className="text-sm font-bold text-white uppercase font-mono">
              {language === 'en' ? 'Weekly Peak Demands Index (Seasonality)' : 'ವಾರದ ಗರಿಷ್ಠ ಜಾಗೃತಿ ಸೂಚ್ಯಂಕ'}
            </h3>
            <p className="text-[10px] text-slate-400">Day-of-week incident spike profiling showing weekend volume siphons.</p>
          </div>

          <div className="h-80 w-full text-xs">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dayOfWeekData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="name" stroke="#64748b" />
                <YAxis stroke="#64748b" />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155' }}
                />
                <Legend wrapperStyle={{ fontSize: '11px' }} />
                <Bar dataKey="Incidents" fill="#6366f1" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Cyber" fill="#eab308" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {activeTab === 'calendar' && (
        <div className="bg-slate-900/60 p-6 rounded-xl border border-slate-800 space-y-6">
          <div className="border-b border-slate-800 pb-3">
            <h3 className="text-sm font-bold text-white uppercase font-mono">
              {language === 'en' ? 'State Command Incident Density Calendar' : 'ರಾಜ್ಯ ಕಮಾಂಡ್ ಅಪರಾಧ ಸಾಂದ್ರತೆಯ ಕ್ಯಾಲೆಂಡರ್'}
            </h3>
            <p className="text-[10px] text-slate-400">Heat-grid showing incident volume velocity per month block in 2026.</p>
          </div>

          <div className="space-y-4">
            {calendarGrid.map((row, idx) => (
              <div key={idx} className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3 bg-slate-950 rounded-xl border border-slate-900">
                <span className="text-xs font-mono font-bold text-white w-24 shrink-0">{row.month}</span>
                <div className="flex-1 grid grid-cols-10 gap-1.5">
                  {row.density.map((val, dIdx) => (
                    <div
                      key={dIdx}
                      className={`h-8 rounded flex items-center justify-center font-mono text-[10px] transition-all cursor-pointer hover:border-white/50 border border-transparent ${getColorByIntensity(val)}`}
                      title={`Monthly Block ${dIdx + 1}: Intensity Index ${val}`}
                    >
                      {val}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-3 justify-end text-[10px] font-mono text-slate-500 pt-3 border-t border-slate-900">
            <span>LOW INTENSITY</span>
            <span className="w-3 h-3 rounded bg-teal-950/20 border border-teal-500/10"></span>
            <span className="w-3 h-3 rounded bg-teal-900/40"></span>
            <span className="w-3 h-3 rounded bg-teal-700/60"></span>
            <span className="w-3 h-3 rounded bg-teal-500"></span>
            <span>CRITICAL INCIDENT SPIKE</span>
          </div>
        </div>
      )}

      {activeTab === 'hotspots' && (
        <div className="bg-slate-900/60 p-6 rounded-xl border border-slate-800 space-y-4 animate-fadeIn">
          <div className="border-b border-slate-800 pb-3 flex flex-col sm:flex-row justify-between sm:items-center gap-2">
            <div>
              <h3 className="text-sm font-bold text-white uppercase font-mono">
                {language === 'en' ? 'Geospatial Incident Density (Historical Heatmap)' : 'ಸ್ಥಳೀಯ ಅಪರಾಧ ಸಾಂದ್ರತೆ (ಐತಿಹಾಸಿಕ ನಕ್ಷೆ)'}
              </h3>
              <p className="text-[10px] text-slate-400">
                Density mapping weighted by offense gravity (Heinous cases contribute greater color intensity).
              </p>
            </div>
          </div>

          <div className="relative">
            <div id="crime-hotspots-map" className="h-[380px] w-full rounded-xl border border-slate-800 overflow-hidden z-0"></div>
            
            {/* Embedded custom Legend */}
            <div className="absolute bottom-4 left-4 bg-slate-950/90 border border-slate-800/80 p-3 rounded-lg flex flex-col gap-1.5 z-[1000] text-[10px] font-mono text-slate-400">
              <span className="text-[8px] font-bold text-slate-500 uppercase tracking-wider block mb-1">DENSITY INDEX</span>
              <div className="flex items-center gap-2">
                <span className="w-3.5 h-3.5 rounded-full bg-cyan-400/40 border border-cyan-400/30 flex items-center justify-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
                </span>
                <span>Low / Moderate (Non-Heinous)</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3.5 h-3.5 rounded-full bg-red-500/40 border border-red-500/30 flex items-center justify-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span>
                </span>
                <span>High Density (Heinous Zone)</span>
              </div>
              <div className="h-1.5 w-full bg-gradient-to-r from-cyan-500/20 via-cyan-400/60 via-red-400/60 to-red-600/95 rounded-full mt-1"></div>
              <div className="flex justify-between text-[8px] text-slate-500 mt-0.5">
                <span>LOW</span>
                <span>HIGH</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
