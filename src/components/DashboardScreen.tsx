import React, { useMemo } from 'react';
import { Language } from '../types';
import { MOCK_CASES, MOCK_VEHICLE_ALERTS } from '../data/mockData';
import { StatCard, StatusBadge } from './SharedComponents';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  Legend
} from 'recharts';

interface DashboardScreenProps {
  language: Language;
  userRole: string;
  onNavigateToTab: (tab: string) => void;
  onSelectCase: (caseId: string) => void;
}

export default function DashboardScreen({
  language,
  userRole,
  onNavigateToTab,
  onSelectCase
}: DashboardScreenProps) {
  // Aggregate data for statistics
  const metrics = useMemo(() => {
    const totalCases = MOCK_CASES.length;
    const heinousCount = MOCK_CASES.filter(c => c.gravityOffence === 'Heinous').length;
    const activeSuspectsCount = MOCK_CASES.reduce((acc, c) => acc + c.accusedList.length, 0);
    const underInvestigationCount = MOCK_CASES.filter(c => c.caseStatus === 'Under Investigation').length;
    const hotlistHits = MOCK_VEHICLE_ALERTS.filter(v => v.status === 'flagged').length;

    return {
      totalCases,
      heinousCount,
      activeSuspectsCount,
      underInvestigationCount,
      hotlistHits
    };
  }, []);

  // Recharts structured mock lists
  const dailyTrendsData = [
    { name: 'July 10', Heinous: 2, NonHeinous: 5 },
    { name: 'July 11', Heinous: 3, NonHeinous: 7 },
    { name: 'July 12', Heinous: 1, NonHeinous: 4 },
    { name: 'July 13', Heinous: 4, NonHeinous: 9 },
    { name: 'July 14', Heinous: 3, NonHeinous: 6 },
    { name: 'July 15', Heinous: 6, NonHeinous: 10 },
    { name: 'July 16', Heinous: 4, NonHeinous: 8 }
  ];

  const districtDistributionData = useMemo(() => {
    const counts: Record<string, number> = {};
    MOCK_CASES.forEach(c => {
      counts[c.district] = (counts[c.district] || 0) + 1;
    });
    return Object.entries(counts).map(([name, count]) => ({ name, count }));
  }, []);

  const gravityPieData = [
    { name: 'Heinous Offences', value: metrics.heinousCount, color: '#f87171' },
    { name: 'Non-Heinous Offences', value: metrics.totalCases - metrics.heinousCount, color: '#38bdf8' }
  ];

  const isHighClearance = userRole === 'DGP' || userRole === 'SP' || userRole === 'Intelligence Officer';

  return (
    <div className="space-y-6">
      {/* Dynamic Role adaptive Welcome Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-5 bg-gradient-to-r from-slate-900 via-slate-950 to-slate-900 border border-slate-800 rounded-xl">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 bg-teal-500 text-slate-950 text-[10px] font-mono font-bold rounded">
              {userRole.toUpperCase()} CLEARANCE LEVEL
            </span>
            <span className="text-[11px] font-mono text-slate-500">SECURE SHELL</span>
          </div>
          <h2 className="text-xl font-bold text-white tracking-wide mt-1">
            {language === 'en' 
              ? `Welcome back, Officer. Accessing KSP Command console.`
              : `ಸ್ವಾಗತ ಅಧಿಕಾರಿ. ಕೆ.ಎಸ್.ಪಿ ಕಮಾಂಡ್ ಕನ್ಸೋಲ್ ಸಕ್ರಿಯವಾಗಿದೆ.`}
          </h2>
          <p className="text-[11px] text-slate-400 mt-0.5">
            Role: <span className="text-teal-400 font-bold">{userRole}</span> • Currently policing {isHighClearance ? 'State of Karnataka' : 'Authorized Local Jurisdictions'}
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => onNavigateToTab('aiChat')}
            className="px-3.5 py-2 bg-teal-500 hover:bg-teal-400 text-slate-950 font-sans font-bold text-xs rounded-lg transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <span className="material-symbols-outlined text-sm">psychology</span>
            {language === 'en' ? 'LAUNCH AI EVIDENCE ENGINE' : 'ಎಐ ಇಂಟೆಲಿಜೆನ್ಸ್ ಪ್ರಾರಂಭಿಸಿ'}
          </button>
        </div>
      </div>

      {/* KPI Stats Panel - Dynamic Title Based on Role */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title={language === 'en' ? 'TARGET SUSPECTS WATCHLIST' : 'ಶಂಕಿತರ ವೀಕ್ಷಣೆ ಪಟ್ಟಿ'}
          value={metrics.activeSuspectsCount}
          icon="groups"
          desc="Linked across 22 major dossiers"
          trend={{ value: '+4 New This Week', isUp: true }}
          onClick={() => onNavigateToTab('offenderRisk')}
        />
        <StatCard
          title={language === 'en' ? 'ACTIVE INVESTIGATIONS' : 'ಸಕ್ರಿಯ ತನಿಖೆಗಳು'}
          value={metrics.underInvestigationCount}
          icon="folder_shared"
          desc="Under active judicial review"
          trend={{ value: '88% rate', isUp: true }}
          onClick={() => onNavigateToTab('caseDetails')}
        />
        <StatCard
          title={language === 'en' ? 'ANPR VEHICLE WATCH HITS' : 'ಹಾಟ್‌ಲಿಸ್ಟ್ ವಾಹನಗಳು'}
          value={metrics.hotlistHits}
          icon="photo_camera"
          desc="Tactical camera alerts matched"
          trend={{ value: '2 Critical Flagged', isUp: true }}
          onClick={() => onNavigateToTab('alertsCenter')}
        />
        <StatCard
          title={language === 'en' ? 'HEINOUS OFFENCES RATIO' : 'ಘೋರ ಅಪರಾಧಗಳ ಪ್ರಮಾಣ'}
          value={`${((metrics.heinousCount / metrics.totalCases) * 100).toFixed(0)}%`}
          icon="gavel"
          desc={`${metrics.heinousCount} of ${metrics.totalCases} registered crimes`}
          trend={{ value: 'Steady', isUp: false }}
          onClick={() => onNavigateToTab('crimeAnalytics')}
        />
      </div>

      {/* Main Graph Content Panel based on Role */}
      {isHighClearance ? (
        /* ================= DGP / SP HIGH-LEVEL STRATEGIC VIEW ================= */
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="bg-slate-900/60 p-5 rounded-xl border border-slate-800 lg:col-span-2 flex flex-col justify-between space-y-4">
            <div>
              <div className="flex justify-between items-start border-b border-slate-800 pb-3">
                <div>
                  <h3 className="text-sm font-bold text-white tracking-wide uppercase font-mono">
                    {language === 'en' ? 'STATEWIDE DISTRICT CRIME DISTRIBUTION' : 'ರಾಜ್ಯಾದ್ಯಂತ ಜಿಲ್ಲಾವಾರು ಅಪರಾಧ ಹರಡುವಿಕೆ'}
                  </h3>
                  <p className="text-[10px] text-slate-400 mt-0.5">DGP macro visualization metric dashboard.</p>
                </div>
                <span className="px-2 py-0.5 bg-amber-500/10 text-amber-400 border border-amber-500/20 text-[9px] font-mono rounded">
                  STATE LEVEL
                </span>
              </div>
            </div>
            <div className="h-64 w-full mt-2 text-xs">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={districtDistributionData}>
                  <XAxis dataKey="name" stroke="#64748b" fontSize={10} />
                  <YAxis stroke="#64748b" fontSize={10} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155' }}
                    labelStyle={{ color: '#fff', fontSize: '10px' }}
                    itemStyle={{ color: '#2dd4bf', fontSize: '10px' }}
                  />
                  <Bar dataKey="count" fill="#2dd4bf" radius={[4, 4, 0, 0]}>
                    {districtDistributionData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={index % 2 === 0 ? '#14b8a6' : '#6366f1'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-slate-900/60 p-5 rounded-xl border border-slate-800 flex flex-col justify-between">
            <div>
              <h3 className="text-sm font-bold text-white tracking-wide uppercase font-mono border-b border-slate-800 pb-3">
                {language === 'en' ? 'GRAVITY OFFENCE COMPARISON' : 'ಅಪರಾಧದ ತೀವ್ರತೆ ಹೋಲಿಕೆ'}
              </h3>
            </div>
            <div className="h-44 w-full flex items-center justify-center relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={gravityPieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={70}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {gravityPieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155' }}
                    itemStyle={{ fontSize: '10px' }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute text-center">
                <span className="text-2xl font-bold font-mono text-white">{metrics.totalCases}</span>
                <p className="text-[8px] font-mono text-slate-500 uppercase tracking-widest block">Total Cases</p>
              </div>
            </div>
            <div className="space-y-2 mt-2">
              {gravityPieData.map((g, idx) => (
                <div key={idx} className="flex items-center justify-between text-[11px] font-sans">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: g.color }}></span>
                    <span className="text-slate-300">{g.name}</span>
                  </div>
                  <span className="font-mono font-bold text-white">{g.value} Cases</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        /* ================= INVESTIGATOR / ANALYST OPERATIONAL VIEW ================= */
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="bg-slate-900/60 p-5 rounded-xl border border-slate-800 lg:col-span-2 flex flex-col justify-between">
            <div>
              <h3 className="text-sm font-bold text-white tracking-wide uppercase font-mono border-b border-slate-800 pb-3">
                {language === 'en' ? '7-DAY JURISDICTIONAL INCIDENT VELOCITY' : '೭-ದಿನಗಳ ಅಪರಾಧ ವೇಗದ ಸೂಚ್ಯಂಕ'}
              </h3>
            </div>
            <div className="h-64 w-full mt-4 text-xs">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={dailyTrendsData}>
                  <defs>
                    <linearGradient id="colorHeinous" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#f87171" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#f87171" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorNonHeinous" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#38bdf8" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#38bdf8" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="name" stroke="#64748b" fontSize={10} />
                  <YAxis stroke="#64748b" fontSize={10} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155' }}
                    labelStyle={{ color: '#fff', fontSize: '10px' }}
                    itemStyle={{ fontSize: '10px' }}
                  />
                  <Legend wrapperStyle={{ fontSize: '10px' }} />
                  <Area type="monotone" dataKey="Heinous" stroke="#f87171" fillOpacity={1} fill="url(#colorHeinous)" />
                  <Area type="monotone" dataKey="NonHeinous" stroke="#38bdf8" fillOpacity={1} fill="url(#colorNonHeinous)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-slate-900/60 p-5 rounded-xl border border-slate-800 flex flex-col justify-between">
            <div>
              <h3 className="text-sm font-bold text-white tracking-wide uppercase font-mono border-b border-slate-800 pb-3">
                {language === 'en' ? 'HIGH RISK INVESTIGATION TARGETS' : 'ಉನ್ನತ ಮಟ್ಟದ ಶಂಕಿತ ವೀಕ್ಷಣೆ'}
              </h3>
            </div>
            <div className="space-y-3 flex-1 overflow-y-auto mt-4 max-h-[240px] pr-1">
              {MOCK_CASES.filter(c => c.gravityOffence === 'Heinous').slice(0, 4).map((c) => (
                <div
                  key={c.caseMasterID}
                  onClick={() => onSelectCase(c.caseMasterID)}
                  className="p-3 bg-slate-950/80 border border-slate-800 hover:border-teal-500/50 rounded-xl transition-all cursor-pointer flex items-center justify-between group"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-mono font-bold text-teal-400 group-hover:underline">
                        {c.caseMasterID}
                      </span>
                      <span className="text-[9px] font-mono text-slate-500">({c.policeStation})</span>
                    </div>
                    <p className="text-[10px] text-slate-300 line-clamp-1">{c.briefFacts}</p>
                  </div>
                  <span className="material-symbols-outlined text-slate-500 group-hover:text-white text-xs">arrow_forward</span>
                </div>
              ))}
            </div>
            <div className="pt-3 border-t border-slate-800/60 mt-4 text-center">
              <button
                onClick={() => onNavigateToTab('offenderRisk')}
                className="text-[10px] font-mono text-teal-400 hover:underline block w-full uppercase"
              >
                VIEW ALL RISK FILES →
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Grid: Live Tactical Alert Feeds & Active ANPR Alerts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-slate-900/60 p-5 rounded-xl border border-slate-800">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
            <div>
              <h3 className="text-sm font-bold text-white tracking-wide uppercase font-mono">
                {language === 'en' ? 'ACTIVE ANPR SENSOR INTERCEPTS' : 'ಸಕ್ರಿಯ ವಾಹನ ಸಿಗ್ನಲ್ ಕ್ಯಾಪ್ಚರ್'}
              </h3>
              <p className="text-[9px] font-mono text-slate-500">Real-time matching from Bangalore junctions</p>
            </div>
            <span className="w-2 h-2 rounded-full bg-red-500 animate-ping"></span>
          </div>

          <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
            {MOCK_VEHICLE_ALERTS.map((alert, idx) => (
              <div key={idx} className="p-3 bg-slate-950 border border-slate-800/80 rounded-xl flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-bold text-amber-400">{alert.plateNumber}</span>
                    <span className="text-[9px] font-mono text-slate-500">{alert.timestamp}</span>
                  </div>
                  <p className="text-[11px] text-slate-300 mt-1">
                    Detected: <span className="font-semibold text-white">{alert.cameraLocation}</span>
                  </p>
                </div>
                <StatusBadge status={alert.status === 'flagged' ? 'FLAGGED' : 'CLEARED'} />
              </div>
            ))}
          </div>
        </div>

        {/* State Command DGP Priority Bulletin Board */}
        <div className="bg-slate-900/60 p-5 rounded-xl border border-slate-800 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
              <h3 className="text-sm font-bold text-white tracking-wide uppercase font-mono">
                {language === 'en' ? 'KSP STATE COMMAND DIRECTIVES' : 'ಕರ್ನಾಟಕ ಪೊಲೀಸ್ ಅಧಿಕೃತ ಮಾರ್ಗಸೂಚಿಗಳು'}
              </h3>
              <span className="px-2 py-0.5 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-[9px] font-mono rounded">
                DGP BROADCAST
              </span>
            </div>
            <div className="space-y-3 text-xs leading-relaxed text-slate-300">
              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800/50">
                <p className="font-bold text-white mb-1">Directives on Inter-State Bank Fraud Investigations</p>
                <p className="text-[11px] text-slate-400">All Cyber Division units must log outbound transfers immediately. High-risk accounts are flagged in real-time on the Financial Trail screen.</p>
              </div>
              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800/50">
                <p className="font-bold text-white mb-1">Caste/Religion Demographics Restriction Check</p>
                <p className="text-[11px] text-slate-400">To maintain strict judicial integrity, all personal identifiers related to community classifications must not be logged or queried in the local dossiers.</p>
              </div>
            </div>
          </div>
          <div className="pt-3 border-t border-slate-800/60 mt-4 text-center">
            <span className="text-[9px] font-mono text-slate-500">
              Karnataka State Police Command Network • Encryption Active AES-256
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
