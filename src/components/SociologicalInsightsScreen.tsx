import React from 'react';
import { Language } from '../types';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, PieChart, Pie, Cell } from 'recharts';

interface SociologicalInsightsScreenProps {
  language: Language;
}

export default function SociologicalInsightsScreen({ language }: SociologicalInsightsScreenProps) {
  
  // High fidelity sociodemographic mock data (excluding religion/caste completely)
  const educationData = [
    { name: 'No Formal Education', Count: 45, percentage: 30 },
    { name: 'Primary Education', Count: 52, percentage: 34 },
    { name: 'Secondary (High School)', Count: 38, percentage: 25 },
    { name: 'Higher Secondary/College', Count: 15, percentage: 11 }
  ];

  const employmentData = [
    { name: 'Daily Wager / Unskilled', value: 65, color: '#f59e0b' },
    { name: 'Unemployed', value: 48, color: '#ef4444' },
    { name: 'Self-Employed / Petty Trader', value: 25, color: '#10b981' },
    { name: 'Salaried employee', value: 12, color: '#6366f1' }
  ];

  const incomeBracketData = [
    { name: 'BPL (Below Poverty Line)', Count: 78 },
    { name: 'APL Low Income Bracket', Count: 42 },
    { name: 'APL Middle Income Bracket', Count: 25 },
    { name: 'High Income Segment', Count: 5 }
  ];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="border-b border-slate-800 pb-4">
        <h2 className="text-lg font-bold text-white uppercase font-mono tracking-wide">
          {language === 'en' ? 'SOCIOLOGICAL INSIGHTS & CRIMINOGENIC ANALYSIS' : 'ಸಾಮಾಜಿಕ ಅಪರಾಧ ಪ್ರವೃತ್ತಿ ವಿಶ್ಲೇಷಣೆ'}
        </h2>
        <p className="text-[11px] text-slate-400 mt-1">
          Correlating offender backgrounds, livelihood constraints, and educational indices to support preventive rehabilitation.
        </p>
      </div>

      {/* Grid of charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Education background breakdown */}
        <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-5 space-y-4">
          <div className="border-b border-slate-800 pb-2">
            <span className="text-[9px] font-mono text-slate-500 uppercase font-bold">EDUCATIONAL ATTAINMENT</span>
            <h3 className="text-xs font-bold text-white mt-0.5">Offender Educational Index</h3>
          </div>

          <div className="h-56 w-full text-xs">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={educationData} layout="vertical">
                <CartesianGrid strokeDasharray="2 2" stroke="#1e293b" />
                <XAxis type="number" stroke="#64748b" />
                <YAxis dataKey="name" type="category" stroke="#64748b" width={110} fontSize={9} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155' }} />
                <Bar dataKey="Count" fill="#14b8a6" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Livelihood status breakdown */}
        <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-5 space-y-4">
          <div className="border-b border-slate-800 pb-2">
            <span className="text-[9px] font-mono text-slate-500 uppercase font-bold">LIVELIHOOD & EMPLOYMENT</span>
            <h3 className="text-xs font-bold text-white mt-0.5">Livelihood Profiling of Accused</h3>
          </div>

          <div className="h-56 w-full text-xs flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={employmentData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {employmentData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          {/* Legend index */}
          <div className="grid grid-cols-2 gap-2 pt-2 text-[9px] font-mono text-slate-400">
            {employmentData.map((entry, idx) => (
              <div key={idx} className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }}></span>
                <span className="truncate">{entry.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Financial profile status breakdown */}
        <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-5 space-y-4">
          <div className="border-b border-slate-800 pb-2">
            <span className="text-[9px] font-mono text-slate-500 uppercase font-bold">FINANCIAL PROFILE STATUS</span>
            <h3 className="text-xs font-bold text-white mt-0.5">Economic Bracket Distribution</h3>
          </div>

          <div className="h-56 w-full text-xs">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={incomeBracketData}>
                <CartesianGrid strokeDasharray="2 2" stroke="#1e293b" />
                <XAxis dataKey="name" stroke="#64748b" fontSize={8} />
                <YAxis stroke="#64748b" />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155' }} />
                <Bar dataKey="Count" fill="#6366f1" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Core Policy Governance Warning / Disclaimer Panel */}
      <div className="bg-slate-950 p-5 rounded-xl border border-slate-800 space-y-3 font-mono text-[11px] leading-relaxed text-slate-400">
        <div className="flex items-center gap-2 text-amber-500 border-b border-slate-900 pb-2 mb-2">
          <span className="material-symbols-outlined text-sm">gavel</span>
          <span className="font-bold uppercase tracking-wider">ARTICLE 14 GOVERNANCE FILTERS ACTIVE</span>
        </div>
        <p>
          Karnataka State Police adheres to strict anti-profiling mandates. To ensure unbiased, evidence-based policing:
        </p>
        <ul className="list-disc pl-5 space-y-1 text-[10px] text-slate-500">
          <li>Religion, caste, creed, or community indices are entirely redacted from all datasets and systems.</li>
          <li>System profiling focuses solely on systemic socioeconomic stress markers (e.g., lack of vocational access, education dropout, daily wage instability).</li>
          <li>The data is utilized strictly for rehabilitative policymaking and deploying localized civic grievance camps.</li>
        </ul>
      </div>
    </div>
  );
}
