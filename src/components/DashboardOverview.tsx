import React, { useState, useEffect } from 'react';
import { translations } from '../translations';
import { Alert, InvestigativeNode, Language } from '../types';
import {
  MOCK_CASES,
  MOCK_ACCUSED,
  MOCK_VEHICLE_ALERTS
} from '../data/mockData';

interface DashboardOverviewProps {
  language: Language;
  nodes: InvestigativeNode[];
  alerts: Alert[];
  onAddAlert: (alert: Alert) => void;
  onAddNode: (node: InvestigativeNode) => void;
  onNavigate: (tab: string) => void;
  onSelectCase?: (caseId: string) => void;
}

export default function DashboardOverview({
  language,
  nodes,
  alerts,
  onAddAlert,
  onAddNode,
  onNavigate,
  onSelectCase,
}: DashboardOverviewProps) {
  const t = translations[language];

  // Local form state for quick registration
  const [quickName, setQuickName] = useState('');
  const [quickType, setQuickType] = useState<'person' | 'vehicle' | 'phone' | 'bank_account'>('person');
  const [quickRisk, setQuickRisk] = useState(50);
  const [quickDetails, setQuickDetails] = useState('');

  // Count metrics dynamically from the new KSP mock schema
  const suspectCount = MOCK_ACCUSED.length;
  const bankCount = Array.from(new Set(MOCK_CASES.flatMap((c) => c.linkedAccounts))).length;
  const plateHits = MOCK_VEHICLE_ALERTS.length;
  const phoneCount = Array.from(new Set(MOCK_CASES.flatMap((c) => c.linkedPhones))).length;

  // Background Tactical Feed Simulation
  useEffect(() => {
    const alertPoolEn = [
      'ANPR hit on Black Mercedes plate S-9011 at Sector 4 checkpoint.',
      'Unusually large deposit of $450,000 flagged in offshore terminal.',
      'Encrypted voice intercept captured on burner +971-50-555-0192.',
      'New cellular registration detected on IMEI range 3591-102.',
      'Rapid money wire trace finished for suspect Tariq Mansoor.',
      'Vehicle surveillance log updated: Suspect exited luxury hotel.'
    ];

    const alertPoolKn = [
      'ಸೆಕ್ಟರ್ 4 ಚೆಕ್‌ಪಾಯಿಂಟ್‌ನಲ್ಲಿ ಕಪ್ಪು ಮರ್ಸಿಡಿಸ್ ಪತ್ತೆಯಾಗಿದೆ.',
      'ದುಬೈ ಕಾಮರ್ಸ್ ಖಾತೆಯಿಂದ ₹45 ಲಕ್ಷ ಹೊರಹರಿವಿನ ಎಚ್ಚರಿಕೆ ದಾಖಲಾಗಿದೆ.',
      'ಇಂಟರ್‌ಸೆಪ್ಟರ್‌ನಿಂದ ಕರಡು ಧ್ವನಿ ರೆಕಾರ್ಡಿಂಗ್ ಸ್ವೀಕರಿಸಲಾಗಿದೆ.',
      'ಹೊಸ ಮೊಬೈಲ್ ಸಂಪರ್ಕವು ಸೆಕ್ಟರ್ ಗೋಪುರ ವ್ಯಾಪ್ತಿಯಲ್ಲಿ ಕಂಡುಬಂದಿದೆ.',
      'ಶಂಕಿತ ತಾರಿಕ್ ಮನ್ಸೂರ್ ಖಾತೆಯ ಹಣಕಾಸು ತನಿಖೆ ಪೂರ್ಣಗೊಂಡಿದೆ.',
      'ವಾಹನ ಕಣ್ಗಾವಲು ಲಾಗ್ ನವೀಕರಿಸಲಾಗಿದೆ: ಶಂಕಿತ ಹೋಟೆಲ್‌ನಿಂದ ನಿರ್ಗಮಿಸಿದ್ದಾನೆ.'
    ];

    const alertCategories: ('financial' | 'anpr' | 'comms' | 'general')[] = [
      'anpr', 'financial', 'comms', 'general', 'financial', 'anpr'
    ];

    const alertLevels: ('critical' | 'warning' | 'info')[] = [
      'warning', 'critical', 'warning', 'info', 'warning', 'info'
    ];

    const interval = setInterval(() => {
      const idx = Math.floor(Math.random() * alertPoolEn.length);
      const randomCategory = alertCategories[idx];
      const randomLevel = alertLevels[idx];

      const newAlert: Alert = {
        id: `alert_${Date.now()}`,
        timestamp: new Date().toLocaleTimeString(language === 'en' ? 'en-US' : 'kn-IN', {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }),
        level: randomLevel,
        messageEn: alertPoolEn[idx],
        messageKn: alertPoolKn[idx],
        category: randomCategory,
      };

      onAddAlert(newAlert);
    }, 12000); // Trigger every 12 seconds for an immersive active look

    return () => clearInterval(interval);
  }, [language, onAddAlert]);

  const handleQuickRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickName.trim()) return;

    const newNode: InvestigativeNode = {
      id: `node_${Date.now()}`,
      label: quickName,
      type: quickType,
      riskScore: Number(quickRisk),
      details: {
        dossier: quickDetails || (language === 'en' ? 'Registered from quick command desk' : 'ತ್ವರಿತ ಕಾರ್ಯಾಚರಣೆ ಕೇಂದ್ರದಿಂದ ನೋಂದಾಯಿಸಲಾಗಿದೆ'),
        registeredAt: new Date().toLocaleDateString(),
      },
    };

    onAddNode(newNode);

    // Push associated info alert
    onAddAlert({
      id: `alert_reg_${Date.now()}`,
      timestamp: new Date().toLocaleTimeString(),
      level: 'info',
      messageEn: `Quick register: New ${quickType} "${quickName}" added with risk ${quickRisk}.`,
      messageKn: `ತ್ವರಿತ ನೋಂದಣಿ: ಹೊಸ ${quickType} "${quickName}" ಅನ್ನು ಸೇರಿಸಲಾಗಿದೆ.`,
      category: 'general',
    });

    setQuickName('');
    setQuickDetails('');
    setQuickRisk(50);
  };

  return (
    <div className="space-y-6">
      {/* Upper Brand Alert */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-outline-variant pb-6">
        <div>
          <h2 className="text-2xl font-sans font-bold text-white tracking-tight flex items-center gap-3">
            <span className="material-symbols-outlined text-primary text-3xl">terminal</span>
            {t.subtitle}
          </h2>
          <p className="text-[#c6c5d4] text-xs mt-1">
            {language === 'en' 
              ? 'Real-time telemetry and operational command center.' 
              : 'مركز القيادة التكتيكي وتحليل البيانات الفورية.'}
          </p>
        </div>
        <div className="flex items-center gap-3 bg-surface-container-low px-4 py-2 rounded-lg border border-outline-variant font-mono text-xs">
          <span className="w-2 h-2 rounded-full bg-tertiary pulse-ring"></span>
          <span className="text-[#3ce36a]">SYSTEM SECURED</span>
          <span className="text-outline">|</span>
          <span className="text-[#ffd799] uppercase">{language === 'en' ? 'Tactical Ops' : 'العمليات التكتيكية'}</span>
        </div>
      </div>

      {/* KPI Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Metric 1 */}
        <div 
          onClick={() => onNavigate('networkGraph')}
          className="bg-surface-container p-5 rounded-xl border border-outline-variant hover:border-primary cursor-pointer transition-all group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-sans font-medium text-outline uppercase tracking-wider">
              {t.activeSuspects}
            </span>
            <span className="material-symbols-outlined text-primary text-2xl group-hover:scale-110 transition-transform">
              person_search
            </span>
          </div>
          <div className="mt-4 flex items-baseline gap-3">
            <span className="text-3xl font-bold font-mono text-white">{suspectCount}</span>
            <span className="text-[10px] px-1.5 py-0.5 bg-error-container text-error rounded font-mono font-bold">
              ACTIVE
            </span>
          </div>
        </div>

        {/* Metric 2 */}
        <div 
          onClick={() => onNavigate('financialTrail')}
          className="bg-surface-container p-5 rounded-xl border border-outline-variant hover:border-primary cursor-pointer transition-all group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-sans font-medium text-outline uppercase tracking-wider">
              {t.monitoredAccounts}
            </span>
            <span className="material-symbols-outlined text-secondary text-2xl group-hover:scale-110 transition-transform">
              account_balance
            </span>
          </div>
          <div className="mt-4 flex items-baseline gap-3">
            <span className="text-3xl font-bold font-mono text-white">{bankCount}</span>
            <span className="text-[10px] px-1.5 py-0.5 bg-primary-container text-primary rounded font-mono font-bold">
              TRACKED
            </span>
          </div>
        </div>

        {/* Metric 3 */}
        <div 
          onClick={() => onNavigate('investigativeTools')}
          className="bg-surface-container p-5 rounded-xl border border-outline-variant hover:border-primary cursor-pointer transition-all group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-sans font-medium text-outline uppercase tracking-wider">
              {t.hotlistAlerts}
            </span>
            <span className="material-symbols-outlined text-tertiary text-2xl group-hover:scale-110 transition-transform">
              directions_car
            </span>
          </div>
          <div className="mt-4 flex items-baseline gap-3">
            <span className="text-3xl font-bold font-mono text-white">{plateHits}</span>
            <span className="text-[10px] px-1.5 py-0.5 bg-tertiary/10 text-tertiary rounded font-mono font-bold">
              ALERTS
            </span>
          </div>
        </div>

        {/* Metric 4 */}
        <div 
          onClick={() => onNavigate('investigativeTools')}
          className="bg-surface-container p-5 rounded-xl border border-outline-variant hover:border-primary cursor-pointer transition-all group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-sans font-medium text-outline uppercase tracking-wider">
              {t.cdrOverlaps}
            </span>
            <span className="material-symbols-outlined text-error text-2xl group-hover:scale-110 transition-transform">
              cell_tower
            </span>
          </div>
          <div className="mt-4 flex items-baseline gap-3">
            <span className="text-3xl font-bold font-mono text-white">{phoneCount}</span>
            <span className="text-[10px] px-1.5 py-0.5 bg-error/10 text-error rounded font-mono font-bold">
              INTERCEPT
            </span>
          </div>
        </div>
      </div>

      {/* Grid: Alert Feed & Quick Register */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Alert Feed (2 Columns on large screen) */}
        <div className="lg:col-span-2 bg-surface-container p-6 rounded-xl border border-outline-variant flex flex-col h-[460px]">
          <div className="flex items-center justify-between border-b border-outline-variant pb-4 mb-4">
            <div className="flex items-center gap-2.5">
              <span className="material-symbols-outlined text-error text-2xl pulse-red rounded-full p-1 bg-error/10">
                notifications_active
              </span>
              <div>
                <h3 className="font-sans font-bold text-white text-base">{t.liveAlertFeed}</h3>
                <p className="text-[10px] font-mono text-outline tracking-wider uppercase">{t.incomingFeed}</p>
              </div>
            </div>
            <span className="px-2 py-0.5 bg-error-container text-error rounded text-[10px] font-mono font-bold uppercase pulse-red">
              LIVE BROADCAST
            </span>
          </div>

          {/* Alert List */}
          <div className="flex-1 overflow-y-auto space-y-3 pr-2" id="alert-feed-list">
            {alerts.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-outline space-y-2">
                <span className="material-symbols-outlined text-4xl">radar</span>
                <p className="text-xs font-mono">Awaiting tactical data feed sync...</p>
              </div>
            ) : (
              alerts.map((alert) => {
                // Determine icon and color based on category
                let catIcon = 'emergency_home';
                let catColor = 'text-primary bg-primary/10 border-primary/20';
                let catLabel = t.alertGeneral;

                if (alert.category === 'financial') {
                  catIcon = 'payments';
                  catColor = 'text-[#ffd799] bg-[#ffd799]/10 border-[#ffd799]/20';
                  catLabel = t.alertFinancial;
                } else if (alert.category === 'anpr') {
                  catIcon = 'photo_camera';
                  catColor = 'text-[#3ce36a] bg-[#3ce36a]/10 border-[#3ce36a]/20';
                  catLabel = t.alertANPR;
                } else if (alert.category === 'comms') {
                  catIcon = 'hearing';
                  catColor = 'text-[#ffb4ab] bg-[#ffb4ab]/10 border-[#ffb4ab]/20';
                  catLabel = t.alertComms;
                }

                return (
                  <div
                    key={alert.id}
                    className={`flex items-start gap-3 p-3.5 bg-surface-container-low rounded-lg border border-outline-variant/50 hover:bg-surface-container-high transition-all`}
                  >
                    {/* Time */}
                    <span className="font-mono text-[10px] text-[#8690ee] pt-1 whitespace-nowrap">
                      {alert.timestamp}
                    </span>

                    {/* Category Icon Badge */}
                    <div className={`flex items-center gap-1.5 px-2 py-0.5 rounded-md border text-[10px] font-mono ${catColor}`}>
                      <span className="material-symbols-outlined text-[12px]">{catIcon}</span>
                      <span>{catLabel}</span>
                    </div>

                    {/* Alert Message */}
                    <p className="flex-1 text-xs text-white leading-normal">
                      {language === 'en' ? alert.messageEn : alert.messageKn}
                    </p>

                    {/* Level marker */}
                    <span className={`w-1.5 h-1.5 rounded-full mt-1.5 ${
                      alert.level === 'critical' ? 'bg-error pulse-red' : alert.level === 'warning' ? 'bg-secondary' : 'bg-primary'
                    }`}></span>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Quick Registry Suspect Form */}
        <div className="bg-surface-container p-6 rounded-xl border border-outline-variant flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 border-b border-outline-variant pb-4 mb-4">
              <span className="material-symbols-outlined text-[#ffd799] text-2xl">person_add</span>
              <h3 className="font-sans font-bold text-white text-base">
                {language === 'en' ? 'Quick Register Node' : 'تسجيل كيان سريع'}
              </h3>
            </div>

            <form onSubmit={handleQuickRegister} className="space-y-4">
              {/* Type */}
              <div>
                <label className="block text-xs font-sans font-medium text-[#c6c5d4] mb-1">{t.entityType}</label>
                <select
                  value={quickType}
                  onChange={(e: any) => setQuickType(e.target.value)}
                  className="w-full bg-surface-container-lowest border border-outline-variant text-white text-xs px-3 py-2 rounded-lg focus:border-primary outline-none transition-all"
                >
                  <option value="person">{t.person}</option>
                  <option value="phone">{t.phone}</option>
                  <option value="vehicle">{t.vehicle}</option>
                  <option value="bank_account">{t.bankAccount}</option>
                </select>
              </div>

              {/* Label/Name */}
              <div>
                <label className="block text-xs font-sans font-medium text-[#c6c5d4] mb-1">{t.entityLabel}</label>
                <input
                  type="text"
                  required
                  placeholder={quickType === 'person' ? 'e.g., Tariq Mansoor' : quickType === 'vehicle' ? 'e.g., Mercedes A-9012' : 'e.g., +971-55-1234'}
                  value={quickName}
                  onChange={(e) => setQuickName(e.target.value)}
                  className="w-full bg-surface-container-lowest border border-outline-variant text-white text-xs px-3 py-2 rounded-lg focus:border-primary outline-none transition-all placeholder-outline/50"
                />
              </div>

              {/* Risk Level */}
              <div>
                <div className="flex justify-between text-xs font-sans font-medium text-[#c6c5d4] mb-1">
                  <span>{t.riskScore}</span>
                  <span className="text-primary font-mono font-bold">{quickRisk}</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={quickRisk}
                  onChange={(e) => setQuickRisk(Number(e.target.value))}
                  className="w-full accent-primary bg-surface-container-lowest rounded-lg appearance-none h-1"
                />
              </div>

              {/* Details */}
              <div>
                <label className="block text-xs font-sans font-medium text-[#c6c5d4] mb-1">
                  {language === 'en' ? 'Dossier Notes' : 'ملاحظات الملف الجنائي'}
                </label>
                <textarea
                  placeholder={language === 'en' ? 'Provide background dossier notes...' : 'أدخل تفاصيل وملاحظات استخباراتية...'}
                  value={quickDetails}
                  onChange={(e) => setQuickDetails(e.target.value)}
                  rows={2}
                  className="w-full bg-surface-container-lowest border border-outline-variant text-white text-xs px-3 py-2 rounded-lg focus:border-primary outline-none transition-all placeholder-outline/50 resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2 bg-primary hover:bg-[#8690ee] text-on-primary rounded-lg text-xs font-sans font-semibold transition-all shadow-md shadow-primary/10 flex items-center justify-center gap-2"
              >
                <span className="material-symbols-outlined text-sm">shield_with_heart</span>
                {language === 'en' ? 'Authorize Registration' : 'اعتماد وتسجيل'}
              </button>
            </form>
          </div>

          <div className="mt-4 pt-3 border-t border-outline-variant text-center">
            <p className="text-[10px] text-outline italic">
              {language === 'en' 
                ? 'Nodes added here sync instantly with active Link Analysis graph.' 
                : 'الكيانات المسجلة تتزامن فورياً مع المخطط الشبكي للروابط الجنائية.'}
            </p>
          </div>
        </div>
      </div>

      {/* High-Priority Case Files Table */}
      <div className="bg-surface-container p-6 rounded-xl border border-outline-variant">
        <div className="flex items-center justify-between border-b border-outline-variant pb-4 mb-4">
          <div className="flex items-center gap-2.5">
            <span className="material-symbols-outlined text-primary text-2xl">
              gavel
            </span>
            <div>
              <h3 className="font-sans font-bold text-white text-base">
                {language === 'en' ? 'High-Priority Case Files (Heinous Crimes)' : 'ಉನ್ನತ ಮಟ್ಟದ ಆದ್ಯತೆಯ ಪ್ರಕರಣಗಳು (ಘೋರ ಅಪರಾಧಗಳು)'}
              </h3>
              <p className="text-[10px] font-mono text-outline tracking-wider uppercase">
                {language === 'en' ? 'Active Heinous Crimes Under Command Watch' : 'ಕಮಾಂಡ್ ಕಣ್ಗಾವಲಿನಲ್ಲಿರುವ ಸಕ್ರಿಯ ಘೋರ ಅಪರಾಧಗಳು'}
              </p>
            </div>
          </div>
          <span className="px-2.5 py-0.5 bg-error/10 text-error rounded text-[10px] font-mono font-bold uppercase tracking-wider border border-error/20">
            {language === 'en' ? 'CRITICAL WATCH' : 'ನಿರ್ಣಾಯಕ ವೀಕ್ಷಣೆ'}
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-outline-variant text-[10px] font-mono text-outline tracking-wider uppercase">
                <th className="py-3 px-4">{language === 'en' ? 'CASE ID / CRIME NO' : 'ಪ್ರಕರಣದ ಐಡಿ / ಸಂಖ್ಯೆ'}</th>
                <th className="py-3 px-4">{language === 'en' ? 'DISTRICT / PS' : 'ಜಿಲ್ಲೆ / ಪೊಲೀಸ್ ಠಾಣೆ'}</th>
                <th className="py-3 px-4">{language === 'en' ? 'ACTS & SECTIONS' : 'ಕಾನೂನು ಮತ್ತು ಸೆಕ್ಷನ್'}</th>
                <th className="py-3 px-4">{language === 'en' ? 'ACCUSED / SUSPECTS' : 'ಆರೋಪಿಗಳು'}</th>
                <th className="py-3 px-4">{language === 'en' ? 'STATUS' : 'ಸ್ಥಿತಿ'}</th>
                <th className="py-3 px-4 text-right">{language === 'en' ? 'ACTIONS' : 'ಕ್ರಮಗಳು'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/30">
              {MOCK_CASES.filter((c) => c.gravityOffence === 'Heinous').map((c) => (
                <tr 
                  key={c.caseMasterID}
                  className="hover:bg-surface-container-high/60 transition-colors group cursor-pointer"
                  onClick={() => {
                    if (onSelectCase) {
                      onSelectCase(c.caseMasterID);
                    } else {
                      onNavigate('caseDetails');
                    }
                  }}
                >
                  <td className="py-3 px-4">
                    <div className="flex flex-col">
                      <span className="font-mono font-bold text-teal-400 group-hover:underline text-sm">
                        {c.caseMasterID}
                      </span>
                      <span className="text-[10px] text-outline font-mono mt-0.5">
                        {c.crimeNo}
                      </span>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex flex-col">
                      <span className="text-slate-200 font-medium">{c.district}</span>
                      <span className="text-[10px] text-outline mt-0.5">{c.policeStation}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-[#c6c5d4] max-w-[180px] truncate" title={c.actSection}>
                    {c.actSection}
                  </td>
                  <td className="py-3 px-4">
                    {c.accusedList.length === 0 ? (
                      <span className="text-outline italic">{language === 'en' ? 'Unknown' : 'ಅಜ್ಞಾತ'}</span>
                    ) : (
                      <div className="flex flex-wrap gap-1">
                        {c.accusedList.map((a, i) => (
                          <span 
                            key={i} 
                            className="px-1.5 py-0.5 bg-slate-950/60 border border-slate-800 rounded font-sans text-[10px] font-bold text-slate-300"
                          >
                            {a.accusedName}
                          </span>
                        ))}
                      </div>
                    )}
                  </td>
                  <td className="py-3 px-4">
                    <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase ${
                      c.caseStatus === 'Under Investigation' 
                        ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' 
                        : c.caseStatus === 'Charge Sheeted' 
                        ? 'bg-teal-500/10 text-teal-400 border border-teal-500/20' 
                        : 'bg-slate-500/10 text-slate-400 border border-slate-500/20'
                    }`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${
                        c.caseStatus === 'Under Investigation' ? 'bg-amber-400 animate-pulse' : c.caseStatus === 'Charge Sheeted' ? 'bg-teal-400' : 'bg-slate-400'
                      }`}></span>
                      {c.caseStatus}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <button
                      className="px-2.5 py-1 bg-slate-950 hover:bg-teal-500 hover:text-slate-950 border border-slate-800 hover:border-teal-400 rounded text-[11px] font-sans font-bold text-slate-300 transition-all flex items-center gap-1 ml-auto cursor-pointer"
                      onClick={(e) => {
                        e.stopPropagation();
                        if (onSelectCase) {
                          onSelectCase(c.caseMasterID);
                        } else {
                          onNavigate('caseDetails');
                        }
                      }}
                    >
                      <span className="material-symbols-outlined text-[12px]">folder_open</span>
                      {language === 'en' ? 'Review' : 'ಪರಿಶೀಲಿಸಿ'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
