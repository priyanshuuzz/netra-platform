import React, { useState, useMemo } from 'react';
import { Language } from '../types';
import { MOCK_CASES, MOCK_CDR_RECORDS, MOCK_VEHICLE_ALERTS } from '../data/mockData';
import { StatusBadge } from './SharedComponents';

interface CaseDetailsScreenProps {
  language: Language;
  selectedCaseId: string;
  onSelectCase: (caseId: string) => void;
  onUpdateCaseStatus: (caseId: string, status: string) => void;
  onTriggerToast: (msg: string, type?: 'success' | 'warning' | 'error' | 'info') => void;
}

function calculateDuration(fromStr: string, toStr: string, language: Language): string {
  if (!fromStr || !toStr) return language === 'en' ? 'N/A' : 'ಲಭ್ಯವಿಲ್ಲ';
  try {
    const fromDate = new Date(fromStr.replace(' ', 'T'));
    const toDate = new Date(toStr.replace(' ', 'T'));
    const diffMs = toDate.getTime() - fromDate.getTime();
    if (isNaN(diffMs) || diffMs < 0) return language === 'en' ? 'Continuous/Ongoing' : 'ನಿರಂತರ/ಪ್ರಗತಿಯಲ್ಲಿದೆ';
    
    const diffMins = Math.floor(diffMs / (1000 * 60));
    const hours = Math.floor(diffMins / 60);
    const mins = diffMins % 60;
    const days = Math.floor(hours / 24);
    const remainingHours = hours % 24;

    if (days > 0) {
      if (language === 'en') {
        return `${days}d ${remainingHours}h ${mins}m`;
      } else {
        return `${days} ದಿನ ${remainingHours} ಗಂಟೆ ${mins} ನಿಮಿಷ`;
      }
    } else if (hours > 0) {
      if (language === 'en') {
        return `${hours}h ${mins}m`;
      } else {
        return `${hours} ಗಂಟೆ ${mins} ನಿಮಿಷ`;
      }
    } else {
      if (language === 'en') {
        return `${mins}m`;
      } else {
        return `${mins} ನಿಮಿಷ`;
      }
    }
  } catch (e) {
    return language === 'en' ? 'Undetermined' : 'ನಿರ್ಧರಿಸಲಾಗದ';
  }
}

interface TimelineEvent {
  id: string;
  timestamp: string;
  titleEn: string;
  titleKn: string;
  descEn: string;
  descKn: string;
  icon: string;
  badgeEn?: string;
  badgeKn?: string;
  type: 'commencement' | 'conclusion' | 'intake' | 'registration' | 'diary';
}

export default function CaseDetailsScreen({
  language,
  selectedCaseId,
  onSelectCase,
  onUpdateCaseStatus,
  onTriggerToast
}: CaseDetailsScreenProps) {
  const [activeCaseId, setActiveCaseId] = useState<string>(selectedCaseId || 'C-001');

  const activeCase = useMemo(() => {
    return MOCK_CASES.find(c => c.caseMasterID === activeCaseId) || MOCK_CASES[0];
  }, [activeCaseId]);

  // Find CDR overlaps for this case's prime suspect phone or case burner lines
  const linkedCDRs = useMemo(() => {
    return MOCK_CDR_RECORDS.filter(cdr => {
      // Return related CDR records based on matched phone listings or district
      return cdr.cellTowerId.toLowerCase().includes('tow') || cdr.caller.includes('+91-98450');
    });
  }, [activeCase]);

  // Find vehicle alerts overlapping with district
  const linkedVehicles = useMemo(() => {
    return MOCK_VEHICLE_ALERTS.filter(v => v.cameraLocation.toLowerCase().includes('world') || v.plateNumber === 'KA-01-MJ-9812');
  }, [activeCase]);

  // Chronological timeline mapping CaseMaster incident dates and diary entries
  const timelineEvents = useMemo(() => {
    const list: TimelineEvent[] = [];

    if (activeCase.incidentFromDate) {
      list.push({
        id: 'evt-from',
        timestamp: activeCase.incidentFromDate,
        titleEn: 'Offence Commencement',
        titleKn: 'ಅಪರಾಧ ಪ್ರಾರಂಭದ ಸಮಯ',
        descEn: 'The suspected commencement of the illicit activity or offence event window.',
        descKn: 'ಅಕ್ರಮ ಚಟುವಟಿಕೆ ಅಥವಾ ಅಪರಾಧ ಘಟನೆಯ ಶಂಕಿತ ಆರಂಭದ ಸಮಯ.',
        icon: 'play_circle',
        badgeEn: 'Commencement',
        badgeKn: 'ಪ್ರಾರಂಭ',
        type: 'commencement'
      });
    }

    if (activeCase.incidentToDate) {
      list.push({
        id: 'evt-to',
        timestamp: activeCase.incidentToDate,
        titleEn: 'Offence Cessation',
        titleKn: 'ಅಪರಾಧ ಮುಕ್ತಾಯದ ಸಮಯ',
        descEn: `The conclusion of the immediate offence event window. Duration: ${calculateDuration(activeCase.incidentFromDate, activeCase.incidentToDate, 'en')}`,
        descKn: `ಅಪರಾಧ ಘಟನೆಯ ಮುಕ್ತಾಯದ ಸಮಯ. ಒಟ್ಟು ಅವಧಿ: ${calculateDuration(activeCase.incidentFromDate, activeCase.incidentToDate, 'kn')}`,
        icon: 'stop_circle',
        badgeEn: 'Cessation',
        badgeKn: 'ಮುಕ್ತಾಯ',
        type: 'conclusion'
      });
    }

    if (activeCase.infoReceivedPSDate) {
      list.push({
        id: 'evt-intake',
        timestamp: activeCase.infoReceivedPSDate,
        titleEn: 'Information Desk Intake',
        titleKn: 'ಮಾಹಿತಿ ಸ್ವೀಕೃತಿ',
        descEn: 'First official intelligence registered by the local Police Station duty desk.',
        descKn: 'ಸ್ಥಳೀಯ ಪೊಲೀಸ್ ಠಾಣೆಯ ಕರ್ತವ್ಯದ ಮೇಜಿನ ಮೂಲಕ ಸ್ವೀಕರಿಸಲ್ಪಟ್ಟ ಮೊದಲ ಮಾಹಿತಿ ದಾಖಲು.',
        icon: 'contact_phone',
        badgeEn: 'Desk Intake',
        badgeKn: 'ಮಾಹಿತಿ ಸ್ವೀಕೃತಿ',
        type: 'intake'
      });
    }

    if (activeCase.crimeRegisteredDate) {
      const timestamp = activeCase.crimeRegisteredDate.includes(' ') 
        ? activeCase.crimeRegisteredDate 
        : `${activeCase.crimeRegisteredDate} 10:00:00`;
      list.push({
        id: 'evt-reg',
        timestamp: timestamp,
        titleEn: 'Official FIR Registration',
        titleKn: 'ಪ್ರಥಮ ಮಾಹಿತಿ ವರದಿ ದಾಖಲು',
        descEn: `Case ledger registered under standard legal procedure. Class Category: ${activeCase.caseCategory}`,
        descKn: `ಕಾನೂನು ಪ್ರಕ್ರಿಯೆಯಡಿ ಅಧಿಕೃತವಾಗಿ ಪ್ರಕರಣ ದಾಖಲಾಗಿದೆ. ವರ್ಗ: ${activeCase.caseCategory}`,
        icon: 'gavel',
        badgeEn: 'FIR Lodged',
        badgeKn: 'ಎಫ್ಐಆರ್ ದಾಖಲು',
        type: 'registration'
      });
    }

    if (activeCase.diaryEntries && activeCase.diaryEntries.length > 0) {
      activeCase.diaryEntries.forEach((entry, idx) => {
        list.push({
          id: `evt-diary-${idx}`,
          timestamp: entry.timestamp,
          titleEn: `Case Diary Entry — ${entry.enteredBy}`,
          titleKn: `ತನಿಖಾ ಡೈರಿ ದಾಖಲು — ${entry.enteredBy}`,
          descEn: entry.narrative,
          descKn: entry.narrative,
          icon: 'history_edu',
          badgeEn: 'Investigator Note',
          badgeKn: 'ತನಿಖಾ ಟಿಪ್ಪಣಿ',
          type: 'diary'
        });
      });
    }

    // Sort chronologically (ascending order of timestamp)
    return list.sort((a, b) => {
      const timeA = new Date(a.timestamp.replace(' ', 'T')).getTime();
      const timeB = new Date(b.timestamp.replace(' ', 'T')).getTime();
      return timeA - timeB;
    });
  }, [activeCase]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Left Column: Case Selector & Core Parameters */}
      <div className="space-y-6">
        <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-5 space-y-4">
          <div className="border-b border-slate-800 pb-3">
            <span className="text-[10px] font-mono text-slate-500 uppercase block">INVESTIGATION DOSSIERS</span>
            <h3 className="text-sm font-bold text-white mt-1 uppercase font-mono">Select Case Ledger</h3>
          </div>

          <div className="space-y-2.5 max-h-[380px] overflow-y-auto pr-1">
            {MOCK_CASES.map(c => (
              <button
                key={c.caseMasterID}
                onClick={() => {
                  setActiveCaseId(c.caseMasterID);
                  onTriggerToast(`Opened case file ${c.caseMasterID}`, 'success');
                }}
                className={`w-full p-3 rounded-xl border text-left transition-all cursor-pointer flex justify-between items-center ${
                  activeCaseId === c.caseMasterID
                    ? 'bg-teal-500/10 border-teal-500 text-white'
                    : 'bg-slate-950 border-slate-900/80 hover:border-slate-800 text-slate-400'
                }`}
              >
                <div>
                  <span className="text-xs font-bold font-mono">{c.caseMasterID}</span>
                  <p className="text-[10px] text-slate-500 truncate w-40 mt-0.5">{c.policeStation}</p>
                </div>
                <StatusBadge status={c.caseStatus} />
              </button>
            ))}
          </div>
        </div>

        {/* Case state controller actions */}
        <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-5 space-y-3">
          <span className="text-[9px] font-mono text-slate-500 uppercase font-bold block">CASE STATE MANAGEMENT</span>
          
          <button
            onClick={() => {
              onUpdateCaseStatus(activeCase.caseMasterID, 'Chargesheet Filed');
              onTriggerToast('Chargesheet brief dispatched to judicial court ledger.', 'success');
            }}
            className="w-full py-2 bg-teal-500 hover:bg-teal-400 text-slate-950 text-xs font-mono font-bold rounded-lg transition-all cursor-pointer"
          >
            DISPATCH CHARGESHEET (IPC 420)
          </button>

          <button
            onClick={() => {
              onUpdateCaseStatus(activeCase.caseMasterID, 'Solved');
              onTriggerToast('Case status committed as Solved.', 'info');
            }}
            className="w-full py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 text-xs font-mono font-bold rounded-lg transition-all cursor-pointer"
          >
            MARK INVESTIGATION SOLVED
          </button>
        </div>
      </div>

      {/* Center & Right Column: Case File details */}
      <div className="lg:col-span-2 space-y-6">
        
        {/* Main Brief Info and facts */}
        <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-6 space-y-4">
          <div className="border-b border-slate-800 pb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <span className="text-[10px] font-mono text-teal-400 font-bold uppercase tracking-widest">
                {activeCase.gravityOffence} THREAT PROFILE
              </span>
              <h2 className="text-base font-bold text-white mt-0.5 font-sans">
                {activeCase.caseMasterID} — {activeCase.policeStation}
              </h2>
            </div>
            <StatusBadge status={activeCase.caseStatus} />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-1.5 border-b border-slate-900 pb-4">
            <div>
              <span className="text-[8px] font-mono text-slate-500 uppercase">District Siphon</span>
              <span className="text-xs font-bold text-white mt-1 block">{activeCase.district}</span>
            </div>
            <div>
              <span className="text-[8px] font-mono text-slate-500">FIR Date Log</span>
              <span className="text-xs font-bold text-white mt-1 block">{activeCase.crimeRegisteredDate}</span>
            </div>
            <div>
              <span className="text-[8px] font-mono text-slate-500">Case Class Code</span>
              <span className="text-xs font-bold text-white mt-1 block">{activeCase.caseCategory}</span>
            </div>
            <div>
              <span className="text-[8px] font-mono text-slate-500">Primary IO ID</span>
              <span className="text-xs font-bold text-teal-400 mt-1 block font-mono">KSP-IO-44</span>
            </div>
          </div>

          <div className="space-y-1.5 bg-slate-950 p-4 rounded-xl border border-slate-900">
            <span className="text-[9px] font-mono text-slate-500 uppercase font-bold block">SUBSTANTIAL CASE FACTS</span>
            <p className="text-xs text-slate-300 leading-relaxed font-sans">{activeCase.briefFacts}</p>
          </div>
        </div>

        {/* Associated Forensic Overlaps lists (CDR + Vehicles) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Linked cellular CDR alerts */}
          <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-5 space-y-3.5">
            <div className="border-b border-slate-800 pb-2">
              <span className="text-[9px] font-mono text-slate-500 uppercase font-bold">CDR CELLULAR OVERLAPS</span>
              <h3 className="text-xs font-bold text-white mt-0.5">Linked CDR Towers</h3>
            </div>

            <div className="space-y-2.5 max-h-48 overflow-y-auto pr-1">
              {linkedCDRs.length === 0 ? (
                <p className="text-[10px] text-slate-600 italic">No cellular overlaps found in this district grid.</p>
              ) : (
                linkedCDRs.map(cdr => (
                  <div key={cdr.id} className="p-2.5 bg-slate-950 border border-slate-900 rounded-lg text-[10.5px] font-mono space-y-1">
                    <div className="flex justify-between items-center text-white">
                      <span>📱 {cdr.caller} ➔ {cdr.receiver}</span>
                      <span className="text-red-400 font-bold">{cdr.duration}s</span>
                    </div>
                    <p className="text-[9px] text-slate-500">Tower Sector: {cdr.cellTowerId}</p>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Linked vehicles */}
          <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-5 space-y-3.5">
            <div className="border-b border-slate-800 pb-2">
              <span className="text-[9px] font-mono text-slate-500 uppercase font-bold">ANPR CAR RADAR OVERLAPS</span>
              <h3 className="text-xs font-bold text-white mt-0.5">Linked Vehicle Watches</h3>
            </div>

            <div className="space-y-2.5 max-h-48 overflow-y-auto pr-1">
              {linkedVehicles.length === 0 ? (
                <p className="text-[10px] text-slate-600 italic">No suspicious vehicles registered in this grid segment.</p>
              ) : (
                linkedVehicles.map((v, idx) => (
                  <div key={v.plateNumber + idx} className="p-2.5 bg-slate-950 border border-slate-900 rounded-lg text-[10.5px] font-mono space-y-1">
                    <div className="flex justify-between items-center text-white">
                      <span>🚗 {v.plateNumber}</span>
                      <span className="text-teal-400 font-bold">{v.status}</span>
                    </div>
                    <p className="text-[9px] text-slate-500">Last Spotted: {v.cameraLocation}</p>
                  </div>
                ))
              )}
            </div>
          </div>

        </div>

        {/* Incident Timeline Component */}
        <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-6 space-y-5">
          <div className="border-b border-slate-800 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <span className="text-[9px] font-mono text-teal-400 uppercase font-bold tracking-wider block">
                {language === 'en' ? 'OFFENCE CHRONOLOGY & DURATION' : 'ಅಪರಾಧ ಘಟನೆಯ ಕಾಲಾನುಕ್ರಮ ಮತ್ತು ಅವಧಿ'}
              </span>
              <h3 className="text-sm font-bold text-white mt-1 font-sans">
                {language === 'en' ? 'Incident Duration Timeline' : 'ಅಪರಾಧದ ಸಮಯದ ವಿವರ ಮತ್ತು ಟೈಮ್‌ಲೈನ್'}
              </h3>
            </div>
            
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-teal-500/10 border border-teal-500/20 text-teal-400 rounded-lg font-mono text-xs font-bold">
              <span className="material-symbols-outlined text-[14px]">timelapse</span>
              <span>
                {language === 'en' ? 'Total Offence Window: ' : 'ಒಟ್ಟು ಅಪರಾಧದ ಅವಧಿ: '}
                {calculateDuration(activeCase.incidentFromDate, activeCase.incidentToDate, language)}
              </span>
            </div>
          </div>

          {/* Scrollable vertical timeline body */}
          <div className="relative max-h-80 overflow-y-auto pr-2 custom-scrollbar">
            {/* Thread timeline line */}
            <div className="absolute left-[15px] top-2 bottom-2 w-0.5 bg-slate-800/80"></div>

            <div className="space-y-6 relative">
              {timelineEvents.map((evt) => (
                <div key={evt.id} className="flex gap-4 items-start pl-1">
                  {/* Icon Badge Indicator */}
                  <div className={`relative z-10 flex items-center justify-center w-8 h-8 rounded-full border bg-slate-950 transition-colors ${
                    evt.type === 'commencement' 
                      ? 'border-emerald-500 text-emerald-400' 
                      : evt.type === 'conclusion' 
                      ? 'border-red-500 text-red-400' 
                      : evt.type === 'intake' 
                      ? 'border-amber-500 text-amber-400' 
                      : evt.type === 'registration' 
                      ? 'border-cyan-500 text-cyan-400' 
                      : 'border-teal-500 text-teal-400'
                  }`}>
                    <span className="material-symbols-outlined text-[16px]">{evt.icon}</span>
                  </div>

                  {/* Content Container */}
                  <div className="flex-1 bg-slate-950/40 border border-slate-900 rounded-xl p-4 hover:border-slate-800 transition-colors">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-900/50 pb-2 mb-2">
                      <span className="text-xs font-bold text-white font-sans">
                        {language === 'en' ? evt.titleEn : evt.titleKn}
                      </span>
                      <span className="text-[10px] text-slate-500 font-mono flex items-center gap-1 bg-slate-950/60 px-2 py-0.5 rounded border border-slate-900">
                        <span className="material-symbols-outlined text-[12px]">schedule</span>
                        {evt.timestamp}
                      </span>
                    </div>

                    <p className="text-xs text-slate-300 leading-relaxed font-sans">
                      {language === 'en' ? evt.descEn : evt.descKn}
                    </p>

                    <div className="mt-2.5 flex items-center gap-2">
                      <span className={`px-2 py-0.5 rounded text-[9px] font-mono font-bold uppercase tracking-wider ${
                        evt.type === 'commencement' 
                          ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
                          : evt.type === 'conclusion' 
                          ? 'bg-red-500/10 text-red-400 border border-red-500/20' 
                          : evt.type === 'intake' 
                          ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' 
                          : evt.type === 'registration' 
                          ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20' 
                          : 'bg-teal-500/10 text-teal-400 border border-teal-500/20'
                      }`}>
                        {language === 'en' ? (evt.badgeEn || 'MILESTONE') : (evt.badgeKn || 'ಮೈಲಿಗಲ್ಲು')}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
