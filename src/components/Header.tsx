import React, { useState, useMemo, useEffect } from 'react';
import { Language } from '../types';
import { MOCK_CASES } from '../data/mockData';
import { translations } from '../translations';

interface HeaderProps {
  language: Language;
  setLanguage: (lang: Language) => void;
  userRole: string;
  onLogout: () => void;
  onSelectCase: (caseId: string) => void;
  onTriggerToast: (msg: string, type?: 'success' | 'warning' | 'error' | 'info') => void;
  onDownloadPDF: () => void;
}

export default function Header({
  language,
  setLanguage,
  userRole,
  onLogout,
  onSelectCase,
  onTriggerToast,
  onDownloadPDF
}: HeaderProps) {
  const t = translations[language];
  const [searchQuery, setSearchQuery] = useState('');
  const [showNotifications, setShowNotifications] = useState(false);
  const [timeStr, setTimeStr] = useState('');

  // Local clock sync
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTimeStr(now.toISOString().replace('T', ' ').substring(0, 19) + ' UTC');
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  // Notifications mock
  const [notifs, setNotifs] = useState([
    { id: 1, text: 'ANPR Alert: KA-01-MJ-9812 intercepted at Sony World Junction', type: 'critical', read: false },
    { id: 2, text: 'New suspect registered in Koramangala cyber heist', type: 'warning', read: false },
    { id: 3, text: 'DGP state-wide audit check schedule update', type: 'info', read: true }
  ]);

  const unreadCount = notifs.filter(n => !n.read).length;

  // Search filter options
  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const lower = searchQuery.toLowerCase();
    return MOCK_CASES.filter(c => 
      c.caseMasterID.toLowerCase().includes(lower) ||
      c.crimeNo.toLowerCase().includes(lower) ||
      c.policeStation.toLowerCase().includes(lower) ||
      c.district.toLowerCase().includes(lower) ||
      c.briefFacts.toLowerCase().includes(lower) ||
      c.accusedList.some(acc => acc.accusedName.toLowerCase().includes(lower)) ||
      c.victimList.some(v => v.victimName.toLowerCase().includes(lower))
    ).slice(0, 5);
  }, [searchQuery]);

  const handleSearchResultClick = (caseId: string) => {
    onSelectCase(caseId);
    setSearchQuery('');
    onTriggerToast(`Navigated to Case File ${caseId}`, 'success');
  };

  const handleLangToggle = () => {
    setLanguage(language === 'en' ? 'kn' : 'en');
    onTriggerToast(language === 'en' ? 'ಭಾಷೆಯನ್ನು ಕನ್ನಡಕ್ಕೆ ಬದಲಾಯಿಸಲಾಗಿದೆ' : 'Interface language set to English', 'info');
  };

  const clearNotifs = () => {
    setNotifs(prev => prev.map(n => ({ ...n, read: true })));
    onTriggerToast('Cleared operational alerts queue', 'info');
  };

  return (
    <header className="sticky top-0 z-40 bg-slate-950/80 backdrop-blur-md border-b border-slate-800 px-6 py-4 flex items-center justify-between gap-4">
      {/* Search Input bar */}
      <div className="relative flex-1 max-w-lg">
        <div className="flex items-center bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 focus-within:border-teal-500/80 focus-within:shadow-md focus-within:shadow-teal-500/5 transition-all">
          <span className="material-symbols-outlined text-slate-500 mr-2 text-xl select-none">search</span>
          <input
            type="text"
            placeholder={language === 'en' ? 'Search Case ID, suspects, station, or act section...' : 'ಪ್ರಕರಣ ಐಡಿ, ಶಂಕಿತರು, ಅಥವಾ ಕಾನೂನು ಸೆಕ್ಷನ್ ಹುಡುಕಿ...'}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-transparent text-xs text-white placeholder-slate-500 outline-none w-full font-sans"
          />
          {searchQuery && (
            <button onClick={() => setSearchQuery('')} className="text-slate-400 hover:text-white text-xs mr-1">✕</button>
          )}
        </div>

        {/* Floating results modal */}
        {searchResults.length > 0 && (
          <div className="absolute top-full left-0 right-0 mt-2 bg-slate-900 border border-slate-800 rounded-xl shadow-2xl p-2 space-y-1 overflow-hidden z-50 animate-slideDown">
            <div className="text-[10px] font-mono text-slate-500 px-3 py-1 border-b border-slate-800">
              FOUND {searchResults.length} INTEL RECORD(S)
            </div>
            {searchResults.map((res) => (
              <button
                key={res.caseMasterID}
                onClick={() => handleSearchResultClick(res.caseMasterID)}
                className="w-full text-left p-2.5 rounded-lg hover:bg-slate-800 transition-all flex items-center justify-between group"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-bold text-teal-400">{res.caseMasterID}</span>
                    <span className="text-[10px] text-slate-400 font-mono">({res.crimeNo})</span>
                  </div>
                  <div className="text-[11px] text-slate-300 truncate max-w-sm mt-0.5 font-sans">
                    {res.briefFacts}
                  </div>
                </div>
                <span className="material-symbols-outlined text-slate-500 group-hover:text-white text-sm">arrow_forward</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Operational Actions */}
      <div className="flex items-center gap-4">
        {/* Real-time sync clock display */}
        <div className="hidden xl:flex items-center gap-2 bg-slate-900/60 border border-slate-800 px-3 py-1.5 rounded-lg text-[10px] font-mono text-slate-400">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span>
          <span>SYSTEM TIME: {timeStr}</span>
        </div>

        {/* EN/KN language toggle */}
        <button
          onClick={handleLangToggle}
          className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-lg text-xs font-mono font-bold text-teal-400 transition-all cursor-pointer"
          title={language === 'en' ? 'ಕನ್ನಡಕ್ಕೆ ಬದಲಾಯಿಸಿ' : 'Switch to English'}
        >
          {language === 'en' ? 'ಕನ್ನಡ' : 'ENGLISH'}
        </button>

        {/* Download PDF button */}
        <button
          onClick={onDownloadPDF}
          className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 hover:text-white border border-slate-800 rounded-lg text-xs font-mono font-bold text-teal-400 transition-all cursor-pointer flex items-center gap-1.5"
          title={language === 'en' ? 'Download Current View as PDF Report' : 'ಪ್ರಸ್ತುತ ವರದಿಯನ್ನು ಪಿಡಿಎಫ್ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ'}
        >
          <span className="material-symbols-outlined text-sm">picture_as_pdf</span>
          <span className="hidden sm:inline">{language === 'en' ? 'PDF REPORT' : 'ಪಿಡಿಎಫ್ ವರದಿ'}</span>
        </button>

        {/* Notification Bell */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2 hover:bg-slate-800 rounded-xl text-slate-400 hover:text-white transition-all border border-slate-800/50 relative cursor-pointer"
          >
            <span className="material-symbols-outlined text-xl block">notifications</span>
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full ring-2 ring-slate-950 animate-bounce"></span>
            )}
          </button>

          {/* Notifications dropdown list */}
          {showNotifications && (
            <div className="absolute right-0 mt-3 w-80 bg-slate-950 border border-slate-800 rounded-xl shadow-2xl z-50 overflow-hidden animate-slideDown p-2">
              <div className="flex items-center justify-between border-b border-slate-800/80 px-3 py-2 mb-1">
                <span className="text-[10px] font-mono text-slate-400 font-bold uppercase tracking-widest">TACTICAL ALERTS ({unreadCount})</span>
                {unreadCount > 0 && (
                  <button onClick={clearNotifs} className="text-[9px] font-mono text-teal-400 hover:underline">
                    MARK ALL READ
                  </button>
                )}
              </div>
              <div className="space-y-1 max-h-64 overflow-y-auto pr-1">
                {notifs.map(n => (
                  <div key={n.id} className={`p-2 rounded-lg text-[11px] leading-relaxed border ${n.read ? 'bg-slate-900/30 border-slate-900/40 text-slate-400' : 'bg-slate-900 border-slate-800 text-slate-200'}`}>
                    <div className="flex items-center justify-between mb-0.5">
                      <span className={`w-1.5 h-1.5 rounded-full ${n.type === 'critical' ? 'bg-red-500' : 'bg-amber-500'}`}></span>
                      <span className="text-[8px] font-mono text-slate-500">RECENT</span>
                    </div>
                    {n.text}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* User Identity Avatar Badge */}
        <div className="flex items-center gap-3 bg-slate-900/50 border border-slate-800 pl-3 pr-1 py-1 rounded-xl">
          <div className="text-right hidden sm:block">
            <div className="text-xs font-bold text-white tracking-wide font-sans">
              {language === 'en' ? 'Officer KSP' : 'ಅಧಿಕಾರಿ ಕೆ.ಎಸ್.ಪಿ'}
            </div>
            <div className="text-[9px] font-mono text-teal-400 uppercase tracking-widest">
              ROLE: {userRole}
            </div>
          </div>
          <button
            onClick={onLogout}
            className="w-8 h-8 rounded-lg bg-teal-500 text-slate-950 flex items-center justify-center font-bold text-xs hover:bg-teal-400 transition-all shadow-md shadow-teal-500/10 cursor-pointer"
            title="Log out of system"
          >
            <span className="material-symbols-outlined text-sm">logout</span>
          </button>
        </div>
      </div>
    </header>
  );
}
