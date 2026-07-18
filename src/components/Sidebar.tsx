import React from 'react';
import { Language } from '../types';
import { translations } from '../translations';

interface SidebarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  language: Language;
  userRole: string;
}

export default function Sidebar({ currentTab, setCurrentTab, language, userRole }: SidebarProps) {
  const t = translations[language];

  // Grouped items to make navigation gorgeous and logical
  const groups = [
    {
      title: language === 'en' ? 'COMMAND & ANALYTICS' : 'ಕಮಾಂಡ್ ಮತ್ತು ವಿಶ್ಲೇಷಣೆ',
      items: [
        { id: 'dashboard', label: language === 'en' ? 'Command Overview' : 'ಕಮಾಂಡ್ ಅವಲೋಕನ', icon: 'query_stats' },
        { id: 'stateCommand', label: language === 'en' ? 'State Command (DGP)' : 'ರಾಜ್ಯ ಕಮಾಂಡ್ (ಡಿಜಿಪಿ)', icon: 'account_balance' },
        { id: 'crimeAnalytics', label: language === 'en' ? 'Crime Analytics' : 'ಅಪರಾಧ ವಿಶ್ಲೇಷಣೆ', icon: 'monitoring' },
        { id: 'mapHotspot', label: language === 'en' ? 'Map / Hotspot View' : 'ಹಾಟ್‌ಸ್ಪಾಟ್ ಮ್ಯಾಪ್', icon: 'map' },
        { id: 'sociological', label: language === 'en' ? 'Sociological Insights' : 'ಸಾಮಾಜಿಕ ಒಳನೋಟಗಳು', icon: 'bubble_chart' }
      ]
    },
    {
      title: language === 'en' ? 'INVESTIGATION SUITE' : 'ತನಿಖಾ ಸೂಟ್',
      items: [
        { id: 'aiChat', label: language === 'en' ? 'AI Evidence Console' : 'ಎಐ ಸಾಕ್ಷ್ಯ ಕನ್ಸೋಲ್', icon: 'neurology', isBadge: true },
        { id: 'networkGraph', label: language === 'en' ? 'Network Link Graph' : 'ನೆಟ್‌ವರ್ಕ್ ಲಿಂಕ್ ಗ್ರಾಫ್', icon: 'hub' },
        { id: 'financialTrail', label: language === 'en' ? 'Financial Trails' : 'ಹಣಕಾಸು ಹರಿವು', icon: 'payments' },
        { id: 'offenderRisk', label: language === 'en' ? 'Offender Risk Profile' : 'ಅಪರಾಧಿಗಳ ಅಪಾಯ ಪ್ರೊಫೈಲ್', icon: 'local_police' },
        { id: 'timeline', label: language === 'en' ? 'Investigation Timeline' : 'ತನಿಖಾ ಟೈಮ್‌ಲೈನ್', icon: 'timeline' },
        { id: 'caseDetails', label: language === 'en' ? 'Case details File' : 'ಪ್ರಕರಣ ವಿವರಗಳು', icon: 'folder_zip' },
        { id: 'decisionSupport', label: language === 'en' ? 'Decision Support' : 'ನಿರ್ಧಾರ ಬೆಂಬಲ', icon: 'troubleshoot' },
        { id: 'voiceInteraction', label: language === 'en' ? 'Voice Interceptor' : 'ಧ್ವನಿ ಪ್ರತಿಬಂಧಕ', icon: 'mic' }
      ]
    },
    {
      title: language === 'en' ? 'SYSTEM & AUDITS' : 'ಸಿಸ್ಟಮ್ ಮತ್ತು ಆಡಿಟ್',
      items: [
        { id: 'alertsCenter', label: language === 'en' ? 'Alerts Center' : 'ಎಚ್ಚರಿಕೆಗಳ ಕೇಂದ್ರ', icon: 'emergency_home' },
        { id: 'governanceAudit', label: language === 'en' ? 'Governance & Audit' : 'ಆಡಳಿತ ಮತ್ತು ಆಡಿಟ್', icon: 'verified_user' },
        { id: 'reportsMis', label: language === 'en' ? 'Reports & MIS' : 'ವರದಿಗಳು ಮತ್ತು ಎಂಐಎಸ್', icon: 'task' },
        { id: 'settings', label: language === 'en' ? 'System Settings' : 'ಸಿಸ್ಟಮ್ ಸೆಟ್ಟಿಂಗ್‌ಗಳು', icon: 'settings_suggest' }
      ]
    }
  ];

  return (
    <aside
      id="main-sidebar"
      className="w-72 bg-slate-950 border-r border-slate-800 flex flex-col h-screen sticky top-0 overflow-y-auto"
    >
      {/* Brand Header */}
      <div className="p-5 border-b border-slate-900 flex items-center gap-3">
        <div className="w-10 h-10 bg-teal-500/10 border border-teal-500/30 rounded-xl flex items-center justify-center text-teal-400 shrink-0">
          <span className="material-symbols-outlined text-2xl animate-pulse">shield</span>
        </div>
        <div>
          <h1 className="font-sans font-black tracking-tight text-white text-base">
            NETRA <span className="text-teal-400 font-normal text-xs font-mono ml-0.5">KSP</span>
          </h1>
          <p className="text-[9px] font-mono tracking-widest text-slate-500 uppercase">
            {language === 'en' ? 'CRIME INTEL PLATFORM' : 'ಅಪರಾಧ ಗುಪ್ತಚರ ವೇದಿಕೆ'}
          </p>
        </div>
      </div>

      {/* Role Indicator Banner */}
      <div className="px-5 py-3 border-b border-slate-900 bg-slate-900/20">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-ping"></span>
          <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">
            {language === 'en' ? 'KSP INTEL PROFILE' : 'ಕೆಎಸ್ಪಿ ಪ್ರೊಫೈಲ್'}:
          </span>
        </div>
        <div className="text-xs font-bold text-white mt-0.5 truncate flex items-center justify-between">
          <span>{userRole}</span>
          <span className="px-1.5 py-0.5 bg-slate-800 text-teal-400 rounded text-[9px] font-mono border border-slate-700">
            SECURE
          </span>
        </div>
      </div>

      {/* Grouped Sidebar Navigation Items */}
      <div className="flex-1 p-4 space-y-6">
        {groups.map((group, groupIdx) => (
          <div key={groupIdx} className="space-y-1.5">
            <h3 className="text-[10px] font-mono font-bold text-slate-500 tracking-wider px-3 uppercase">
              {group.title}
            </h3>
            <nav className="space-y-0.5">
              {group.items.map((item) => {
                const isActive = currentTab === item.id;
                return (
                  <button
                    key={item.id}
                    id={`sidebar-tab-${item.id}`}
                    onClick={() => setCurrentTab(item.id)}
                    className={`w-full flex items-center px-3 py-2.5 rounded-lg text-xs font-sans font-medium transition-all gap-3 cursor-pointer ${
                      isActive
                        ? 'bg-teal-500 text-slate-950 shadow-md shadow-teal-500/10 font-bold'
                        : 'text-slate-400 hover:bg-slate-900 hover:text-white'
                    }`}
                  >
                    <span className={`material-symbols-outlined text-lg ${isActive ? 'text-slate-950' : 'text-teal-400'}`}>
                      {item.icon}
                    </span>
                    <span className="flex-1 text-left truncate">{item.label}</span>
                    {item.isBadge && !isActive && (
                      <span className="bg-teal-500/10 text-teal-400 font-mono font-bold text-[8px] px-1.5 py-0.5 rounded border border-teal-500/20 animate-pulse">
                        LIVE AI
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
          </div>
        ))}
      </div>

      {/* Secure Operational Footer */}
      <div className="p-4 border-t border-slate-900 bg-slate-900/10">
        <div className="bg-slate-950 border border-slate-900 p-3 rounded-lg text-[9px] font-mono text-slate-500 leading-normal">
          <div className="flex items-center gap-1.5 mb-1 text-teal-400">
            <span className="w-1 h-1 rounded-full bg-teal-400 pulse-ring"></span>
            <span>SECURE COMMAND CORE</span>
          </div>
          <p className="line-clamp-2 leading-relaxed">
            {t.bilingualNotice}
          </p>
        </div>
      </div>
    </aside>
  );
}
