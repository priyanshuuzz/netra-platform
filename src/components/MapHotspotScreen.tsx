import React, { useState, useMemo, useEffect, useRef } from 'react';
import { Language } from '../types';
import { MOCK_CASES, MOCK_UNITS, MOCK_DISTRICTS } from '../data/mockData';
import { StatusBadge } from './SharedComponents';
import L from 'leaflet';

interface MapHotspotScreenProps {
  language: Language;
  onSelectCase: (caseId: string) => void;
}

// Coordinate configurations for districts and stations
const DISTRICT_CENTROIDS: Record<string, [number, number]> = {
  'Bengaluru City': [12.9716, 77.5946],
  'Mysuru': [12.3086, 76.6548],
  'Belagavi': [15.8527, 74.5042],
  'Mangaluru City': [12.9141, 74.8560],
  'Hubballi-Dharwad': [15.3647, 75.1240],
  'Shivamogga': [13.9299, 75.5681],
  'Udupi': [13.3409, 74.7421],
  'Kalaburagi': [17.3291, 76.8343],
};

const STATION_COORDINATES: Record<string, { lat: number; lng: number; type: string }> = {
  'Koramangala PS': { lat: 12.9340, lng: 77.6150, type: 'Police Station' },
  'Indiranagar PS': { lat: 12.9720, lng: 77.6480, type: 'Police Station' },
  'Vidyaranyapuram PS': { lat: 12.2850, lng: 76.6450, type: 'Police Station' },
  'Belagavi Town PS': { lat: 15.8520, lng: 74.5080, type: 'Police Station' },
  'Mangaluru East PS': { lat: 12.8710, lng: 74.8450, type: 'Police Station' },
  'Hubballi Town PS': { lat: 15.3520, lng: 75.1310, type: 'Police Station' },
  'Shivamogga Town PS': { lat: 13.9310, lng: 75.5680, type: 'Police Station' },
  'Cyber Crime PS': { lat: 12.9810, lng: 77.5950, type: 'Special Unit' },
  'Whitefield PS': { lat: 12.9690, lng: 77.7490, type: 'Police Station' },
  'Devaraja PS': { lat: 12.3110, lng: 76.6500, type: 'Police Station' },
  'Majestic PS': { lat: 12.9750, lng: 77.5680, type: 'Police Station' },
  'Hebbal PS': { lat: 13.0380, lng: 77.5890, type: 'Police Station' },
};

const getStationCoordinates = (stationName: string, districtName: string): { lat: number; lng: number; type: string } => {
  const cleanName = stationName.trim();
  if (STATION_COORDINATES[cleanName]) {
    return STATION_COORDINATES[cleanName];
  }
  
  const centroid = DISTRICT_CENTROIDS[districtName] || [13.0, 76.8];
  
  let hash = 0;
  for (let i = 0; i < cleanName.length; i++) {
    hash = cleanName.charCodeAt(i) + ((hash << 5) - hash);
  }
  
  const latOffset = ((hash % 100) / 1000) * 0.08;
  const lngOffset = (((hash >> 8) % 100) / 1000) * 0.08;
  
  const isCircleOffice = cleanName.toLowerCase().includes('circle') || cleanName.toLowerCase().includes('hq');
  
  return {
    lat: centroid[0] + latOffset,
    lng: centroid[1] + lngOffset,
    type: isCircleOffice ? 'Circle Office' : 'Police Station'
  };
};

const PREDICTED_HOTSPOTS = [
  { lat: 12.9300, lng: 77.6200, district: 'Bengaluru City', confidence: 91, radius: 2500, desc: 'Projected cyber fraud / extraction cluster increase near Koramangala Outer Ring Road' },
  { lat: 12.9820, lng: 77.6450, district: 'Bengaluru City', confidence: 84, radius: 2000, desc: 'Projected night-time high-risk commercial intrusion near Indiranagar tech lanes' },
  { lat: 12.2950, lng: 76.6580, district: 'Mysuru', confidence: 78, radius: 2200, desc: 'Projected property theft acceleration near Chamundi Hill commercial border' },
  { lat: 15.8600, lng: 74.5100, district: 'Belagavi', confidence: 82, radius: 1800, desc: 'Predicted cargo border transit smuggling spike near Belagavi north highway' },
  { lat: 12.9050, lng: 74.8600, district: 'Mangaluru City', confidence: 88, radius: 2400, desc: 'Projected digital wire network activity hotspot near port logistics centers' },
  { lat: 15.3700, lng: 75.1200, district: 'Hubballi-Dharwad', confidence: 75, radius: 1900, desc: 'Projected retail warehouse break-in surge near Hubballi bypass warehouse parks' },
];

export default function MapHotspotScreen({ language, onSelectCase }: MapHotspotScreenProps) {
  const [selectedDistrict, setSelectedDistrict] = useState<string>('ALL');
  const [selectedGravity, setSelectedGravity] = useState<string>('ALL');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [startDate, setStartDate] = useState<string>('2026-01-01');
  const [endDate, setEndDate] = useState<string>('2026-12-31');

  const [showHeatmap, setShowHeatmap] = useState(true);
  const [showClusters, setShowClusters] = useState(true); // Treated as "Station Markers"
  const [showPredicted, setShowPredicted] = useState(true);
  const [activeMarkerId, setActiveMarkerId] = useState<string | null>(null);

  const mapRef = useRef<L.Map | null>(null);
  const layersGroupRef = useRef<L.LayerGroup | null>(null);

  // Dynamic Case categories
  const crimeTypes = useMemo(() => {
    const types = new Set<string>();
    MOCK_CASES.forEach(c => {
      if (c.caseCategory) types.add(c.caseCategory);
    });
    return Array.from(types);
  }, []);

  const activeMarkerCase = useMemo(() => {
    return MOCK_CASES.find(c => c.caseMasterID === activeMarkerId) || null;
  }, [activeMarkerId]);

  // Filter cases on map dynamically
  const filteredCases = useMemo(() => {
    return MOCK_CASES.filter(c => {
      if (selectedDistrict !== 'ALL' && c.district !== selectedDistrict) return false;
      if (selectedGravity !== 'ALL' && c.gravityOffence !== selectedGravity) return false;
      if (selectedCategory !== 'ALL' && c.caseCategory !== selectedCategory) return false;
      if (c.crimeRegisteredDate < startDate || c.crimeRegisteredDate > endDate) return false;
      return true;
    });
  }, [selectedDistrict, selectedGravity, selectedCategory, startDate, endDate]);

  const districts = ['Bengaluru City', 'Mysuru', 'Hubballi-Dharwad', 'Mangaluru City', 'Belagavi', 'Kalaburagi', 'Shivamogga', 'Udupi'];

  // Mount popup navigation helper to window
  useEffect(() => {
    (window as any).viewCaseDetails = (id: string) => {
      onSelectCase(id);
    };
    return () => {
      delete (window as any).viewCaseDetails;
    };
  }, [onSelectCase]);

  // Initialize Map
  useEffect(() => {
    const mapContainer = document.getElementById('tactical-geospatial-map');
    if (!mapContainer) return;

    const map = L.map('tactical-geospatial-map', {
      center: [13.0, 76.8],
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
    layersGroupRef.current = layersGroup;

    const handleZoomIn = () => {
      map.zoomIn();
    };
    const handleZoomOut = () => {
      map.zoomOut();
    };
    window.addEventListener('map-zoom-in', handleZoomIn);
    window.addEventListener('map-zoom-out', handleZoomOut);

    return () => {
      map.remove();
      mapRef.current = null;
      layersGroupRef.current = null;
      window.removeEventListener('map-zoom-in', handleZoomIn);
      window.removeEventListener('map-zoom-out', handleZoomOut);
    };
  }, []);

  // Update Map Layers and Markers Reactively
  useEffect(() => {
    const map = mapRef.current;
    const layersGroup = layersGroupRef.current;
    if (!map || !layersGroup) return;

    layersGroup.clearLayers();

    // 1. Draw Density Heatmap
    if (showHeatmap) {
      filteredCases.forEach(c => {
        const isHeinous = c.gravityOffence === 'Heinous';
        L.circle([c.latitude, c.longitude], {
          radius: isHeinous ? 4500 : 2500,
          className: isHeinous ? 'heatmap-glow-heinous' : 'heatmap-glow-nonheinous',
        }).addTo(layersGroup);

        L.circle([c.latitude, c.longitude], {
          radius: isHeinous ? 1800 : 1000,
          className: isHeinous ? 'heatmap-glow-heinous-inner' : 'heatmap-glow-nonheinous-inner',
        }).addTo(layersGroup);
      });
    }

    // 2. Draw Station Markers
    if (showClusters) {
      const stationCaseCounts: Record<string, number> = {};
      MOCK_CASES.forEach(c => {
        stationCaseCounts[c.policeStation] = (stationCaseCounts[c.policeStation] || 0) + 1;
      });

      MOCK_UNITS.forEach(unit => {
        const distObj = MOCK_DISTRICTS.find(d => d.DistrictID === unit.DistrictID);
        const distName = distObj ? distObj.DistrictName : 'Bengaluru City';
        
        // Skip station if we have selected a specific district and this is not in it
        if (selectedDistrict !== 'ALL' && distName !== selectedDistrict) return;

        const coords = getStationCoordinates(unit.UnitName, distName);
        const caseCount = stationCaseCounts[unit.UnitName] || 0;

        const isSpecial = coords.type === 'Special Unit' || coords.type === 'Circle Office';
        const iconBg = isSpecial ? 'bg-amber-950/90 border-amber-500/80' : 'bg-teal-950/90 border-teal-500/80';
        const iconColor = isSpecial ? '#f59e0b' : '#22d3ee';

        const stationIcon = L.divIcon({
          html: `<div class="flex items-center justify-center w-7 h-7 rounded-lg ${iconBg} border shadow-lg relative">
                   <span class="material-symbols-outlined text-[15px]" style="color: ${iconColor}">local_police</span>
                   ${caseCount > 0 ? `<span class="absolute -top-1.5 -right-1.5 bg-red-500 text-white font-mono text-[8px] font-bold px-1.5 rounded-full border border-slate-950">${caseCount}</span>` : ''}
                 </div>`,
          className: 'custom-station-icon',
          iconSize: [28, 28],
          iconAnchor: [14, 14],
        });

        const stationPopupHTML = `
          <div class="p-2 font-sans text-xs min-w-[170px]">
            <div class="flex items-center justify-between gap-2 border-b border-slate-800 pb-1 mb-1.5">
              <span class="font-mono text-[8px] font-bold text-slate-400 uppercase tracking-wider">${coords.type}</span>
              <span class="bg-teal-500/10 text-teal-400 font-mono text-[8px] font-bold px-1.5 py-0.5 rounded border border-teal-500/20">${caseCount} Cases</span>
            </div>
            <p class="text-white font-bold text-xs">${unit.UnitName}</p>
            <p class="text-[9px] text-slate-400 mt-0.5">District: ${distName}</p>
            <div class="mt-2 text-[8px] text-slate-500 border-t border-slate-900 pt-1 uppercase font-mono">
              Karnataka Police Network
            </div>
          </div>
        `;

        L.marker([coords.lat, coords.lng], { icon: stationIcon })
          .bindPopup(stationPopupHTML)
          .addTo(layersGroup);
      });
    }

    // 3. Draw AI Predicted Hotspots
    if (showPredicted) {
      PREDICTED_HOTSPOTS.forEach(p => {
        if (selectedDistrict !== 'ALL' && p.district !== selectedDistrict) return;

        L.circle([p.lat, p.lng], {
          radius: p.radius,
          className: 'forecast-zone-outer',
        }).addTo(layersGroup);

        L.circle([p.lat, p.lng], {
          radius: p.radius * 0.4,
          className: 'forecast-zone-inner',
        }).addTo(layersGroup);

        const radarIcon = L.divIcon({
          html: `<div class="flex items-center justify-center w-6 h-6 rounded-full bg-amber-950/80 border border-amber-500/50 shadow shadow-amber-950 animate-pulse">
                   <span class="material-symbols-outlined text-[13px] text-amber-400">radar</span>
                 </div>`,
          className: 'custom-radar-icon',
          iconSize: [24, 24],
          iconAnchor: [12, 12],
        });

        const forecastPopupHTML = `
          <div class="p-2.5 font-sans text-xs max-w-[200px]">
            <div class="flex items-center justify-between gap-2 border-b border-slate-800 pb-1 mb-1.5">
              <span class="font-mono text-[8px] font-bold text-amber-400 uppercase tracking-wider bg-amber-500/10 border border-amber-500/20 px-1 py-0.5 rounded">AI FORECAST</span>
              <span class="font-mono text-[10px] text-amber-400 font-bold">${p.confidence}% Conf.</span>
            </div>
            <p class="text-[11px] text-slate-300 font-medium mb-1">${p.desc}</p>
            <div class="mt-2 pt-1 border-t border-slate-900 bg-red-500/10 px-1.5 py-1 rounded text-red-400 text-[9px] font-mono font-semibold uppercase text-center border border-red-500/10">
              Forecast — not observed crime data
            </div>
          </div>
        `;

        L.marker([p.lat, p.lng], { icon: radarIcon })
          .bindPopup(forecastPopupHTML)
          .addTo(layersGroup);
      });
    }

    // 4. Draw Case Markers (Pins)
    filteredCases.forEach(c => {
      const isHeinous = c.gravityOffence === 'Heinous';
      const pinColor = isHeinous ? '#ef4444' : '#22d3ee';
      const pinBg = isHeinous ? 'bg-red-950/80 border-red-500' : 'bg-cyan-950/80 border-cyan-500';

      const caseIcon = L.divIcon({
        html: `<div class="flex items-center justify-center w-6 h-6 rounded-full ${pinBg} border shadow-md hover:scale-125 transition-transform cursor-pointer">
                 <span class="material-symbols-outlined text-[14px]" style="color: ${pinColor}">location_on</span>
               </div>`,
        className: 'custom-case-icon',
        iconSize: [24, 24],
        iconAnchor: [12, 12],
      });

      const popupHTML = `
        <div class="p-2 font-sans text-xs min-w-[190px]">
          <div class="flex items-center justify-between gap-2 border-b border-slate-800 pb-1 mb-1">
            <span class="font-mono font-bold text-[10px] ${isHeinous ? 'text-red-400' : 'text-cyan-400'}">${c.caseMasterID}</span>
            <span class="bg-slate-950 text-slate-400 font-mono text-[8px] font-semibold px-1 rounded uppercase">${c.caseStatus}</span>
          </div>
          <p class="text-[10px] text-slate-500 font-mono mb-1">No: ${c.crimeNo}</p>
          <p class="text-white font-bold text-xs mb-0.5">${c.policeStation}</p>
          <p class="text-[10px] text-slate-300 italic mb-2 line-clamp-2 leading-relaxed">"${c.briefFacts}"</p>
          <button onclick="window.viewCaseDetails('${c.caseMasterID}')" class="w-full py-1.5 bg-teal-500 hover:bg-teal-400 text-slate-950 font-mono font-bold text-[9px] rounded uppercase cursor-pointer text-center">
            View Case Details
          </button>
        </div>
      `;

      L.marker([c.latitude, c.longitude], { icon: caseIcon })
        .on('click', () => {
          setActiveMarkerId(c.caseMasterID);
        })
        .bindPopup(popupHTML)
        .addTo(layersGroup);
    });

  }, [filteredCases, showHeatmap, showClusters, showPredicted, selectedDistrict, selectedGravity, selectedCategory, startDate, endDate, language]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Map Box */}
      <div className="lg:col-span-2 bg-slate-900/40 border border-slate-800 rounded-xl p-5 flex flex-col justify-between">
        
        {/* Advanced Grid Filter Header */}
        <div className="border-b border-slate-800 pb-3 mb-4 flex flex-col xl:flex-row xl:items-center justify-between gap-3">
          <div>
            <h3 className="text-sm font-bold text-white uppercase font-mono">
              {language === 'en' ? 'TACTICAL GEOSPATIAL COMMAND CORE' : 'ಭೂಪ್ರದೇಶ ಅಪರಾಧ ಹಾಟ್‌ಸ್ಪಾಟ್ ನಕ್ಷೆ'}
            </h3>
            <p className="text-[10px] text-slate-500 font-mono">MAPPED COORDINATES & PREDICTIVE RADAR</p>
          </div>

          <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2">
            <div className="flex flex-col gap-1">
              <span className="text-[8px] font-mono text-slate-500 uppercase">DISTRICT</span>
              <select
                value={selectedDistrict}
                onChange={(e) => setSelectedDistrict(e.target.value)}
                className="bg-slate-950 border border-slate-800 rounded px-2 py-1 text-xs text-teal-400 font-bold font-mono outline-none"
              >
                <option value="ALL">ALL DISTRICTS</option>
                {districts.map(d => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>

            <div className="flex flex-col gap-1">
              <span className="text-[8px] font-mono text-slate-500 uppercase">GRAVITY</span>
              <select
                value={selectedGravity}
                onChange={(e) => setSelectedGravity(e.target.value)}
                className="bg-slate-950 border border-slate-800 rounded px-2 py-1 text-xs text-teal-400 font-bold font-mono outline-none"
              >
                <option value="ALL">ALL GRAVITY</option>
                <option value="Heinous">Heinous</option>
                <option value="Non-Heinous">Non-Heinous</option>
              </select>
            </div>

            <div className="flex flex-col gap-1">
              <span className="text-[8px] font-mono text-slate-500 uppercase">CRIME TYPE</span>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="bg-slate-950 border border-slate-800 rounded px-2 py-1 text-xs text-teal-400 font-bold font-mono outline-none"
              >
                <option value="ALL">ALL TYPES</option>
                {crimeTypes.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>

            <div className="flex flex-col gap-1">
              <span className="text-[8px] font-mono text-slate-500 uppercase">FROM DATE</span>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="bg-slate-950 border border-slate-800 rounded px-2 py-0.5 text-[11px] text-teal-400 font-bold font-mono h-[26px] outline-none"
              />
            </div>

            <div className="flex flex-col gap-1">
              <span className="text-[8px] font-mono text-slate-500 uppercase">TO DATE</span>
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="bg-slate-950 border border-slate-800 rounded px-2 py-0.5 text-[11px] text-teal-400 font-bold font-mono h-[26px] outline-none"
              />
            </div>
          </div>
        </div>

        {/* Real Map Canvas Container */}
        <div className="relative w-full h-[450px] bg-slate-950 rounded-xl border border-slate-900 overflow-hidden">
          <div id="tactical-geospatial-map" className="w-full h-full z-0"></div>

          {/* Map Layer Toggle Panel overlayed top-right */}
          <div className="absolute top-4 right-4 bg-slate-950/90 border border-slate-800/80 p-3 rounded-xl space-y-2.5 text-[10px] font-mono text-slate-400 z-[1000] shadow-xl">
            <span className="text-[8px] text-slate-500 uppercase font-bold tracking-widest block border-b border-slate-900 pb-1 mb-1.5">MAP LAYERS</span>
            
            <label className="flex items-center gap-2 cursor-pointer hover:text-white transition-all select-none">
              <input
                type="checkbox"
                checked={showHeatmap}
                onChange={() => setShowHeatmap(!showHeatmap)}
                className="rounded bg-slate-900 border-slate-800 accent-teal-400 cursor-pointer"
              />
              <span>Heatmap Density</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer hover:text-white transition-all select-none">
              <input
                type="checkbox"
                checked={showClusters}
                onChange={() => setShowClusters(!showClusters)}
                className="rounded bg-slate-900 border-slate-800 accent-teal-400 cursor-pointer"
              />
              <span>Station Markers</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer hover:text-white transition-all select-none">
              <input
                type="checkbox"
                checked={showPredicted}
                onChange={() => setShowPredicted(!showPredicted)}
                className="rounded bg-slate-900 border-slate-800 accent-teal-400 cursor-pointer"
              />
              <span className="text-amber-400 font-bold">AI Predictive Zones</span>
            </label>
          </div>

          {/* Compass & Scale Overlay top-left */}
          <div className="absolute top-4 left-14 bg-slate-950/80 border border-slate-900/60 p-2 rounded-lg text-[8px] font-mono text-slate-500 z-[1000] pointer-events-none">
            <div>COMPASS: N 12° 58&apos; 12&quot;</div>
            <div className="mt-1 border-t border-slate-900 pt-1">SCALE: 1 cm = 1.2 km</div>
          </div>
        </div>
      </div>

      {/* Right Column: Case Inspector Drawer Card */}
      <div className="bg-slate-900/60 p-5 rounded-xl border border-slate-800 flex flex-col justify-between">
        {activeMarkerCase ? (
          <div className="space-y-5">
            <div className="border-b border-slate-800 pb-3">
              <span className="text-[10px] font-mono text-slate-500 uppercase block">GEOLOCATION PIN MATCH</span>
              <h3 className="text-base font-bold text-white mt-1 flex items-center justify-between">
                <span>{activeMarkerCase.policeStation}</span>
                <span className="text-xs font-mono font-bold text-teal-400">{activeMarkerCase.caseMasterID}</span>
              </h3>
              <p className="text-[9px] font-mono text-slate-400 uppercase tracking-widest mt-1">
                District: {activeMarkerCase.district}
              </p>
            </div>

            <div className="space-y-3">
              <div className="bg-slate-950 p-3 rounded-lg border border-slate-900/50 text-[11px] font-sans space-y-1">
                <span className="text-[8px] font-mono text-slate-500 uppercase block">COORDINATE SECTOR</span>
                <span className="font-mono text-white font-bold">
                  Lat: {activeMarkerCase.latitude.toFixed(4)}° N • Long: {activeMarkerCase.longitude.toFixed(4)}° E
                </span>
              </div>

              <div className="bg-slate-950 p-3 rounded-lg border border-slate-900/50 text-[11px] font-sans space-y-1">
                <span className="text-[8px] font-mono text-slate-500 uppercase block">BRIEF INCIDENT SUMMARY</span>
                <p className="text-slate-300 leading-normal">{activeMarkerCase.briefFacts}</p>
              </div>

              <div className="bg-slate-950 p-3 rounded-lg border border-slate-900/50 text-[11px] font-sans space-y-2">
                <span className="text-[8px] font-mono text-slate-500 uppercase block">GRAVITY & CATEGORY STATUS</span>
                <div className="flex flex-wrap gap-2">
                  <StatusBadge status={activeMarkerCase.gravityOffence} />
                  <StatusBadge status={activeMarkerCase.caseCategory} />
                  <StatusBadge status={activeMarkerCase.caseStatus} />
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-800">
              <button
                onClick={() => onSelectCase(activeMarkerCase.caseMasterID)}
                className="w-full py-2 bg-teal-500 hover:bg-teal-400 text-slate-950 font-sans font-bold text-xs rounded-lg transition-all shadow shadow-teal-500/10 cursor-pointer"
              >
                OPEN COMPREHENSIVE CASE FILE
              </button>
            </div>
          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-center p-6 text-slate-500">
            <span className="material-symbols-outlined text-4xl mb-3 text-slate-600">travel_explore</span>
            <p className="text-xs italic leading-relaxed">
              {language === 'en' 
                ? 'Select any geolocated pin on the tactical map screen to inspect specific incident coordinates, police sector details and case filings.'
                : 'ನಕ್ಷೆಯಲ್ಲಿನ ಯಾವುದೇ ಮಾರ್ಕರ್ ಬಿಂದುವನ್ನು ಆಯ್ಕೆಮಾಡಿ.'}
            </p>
          </div>
        )}

        <div className="pt-3 border-t border-slate-800/60 mt-4 text-center">
          <span className="text-[9px] font-mono text-slate-500 uppercase">
            KARNATAKA SATELLITE COMMAND • SECURE RADAR ACTIVE
          </span>
        </div>
      </div>
    </div>
  );
}
