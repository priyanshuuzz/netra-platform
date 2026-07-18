import React, { useState, useMemo } from 'react';
import { Language } from '../types';
import {
  MOCK_CASES,
  MOCK_AUDIT_LOGS,
  MOCK_CDR_RECORDS,
  MOCK_VEHICLE_ALERTS,
  MOCK_ACCUSED,
  MOCK_CHARGESHEETS,
  MOCK_DISTRICTS
} from '../data/mockData';

interface ReportsScreenProps {
  language: Language;
  onTriggerToast: (msg: string, type?: 'success' | 'warning' | 'error' | 'info') => void;
}

export default function ReportsScreen({
  language,
  onTriggerToast
}: ReportsScreenProps) {
  const [reportType, setReportType] = useState('hotspot');
  const [datePeriod, setDatePeriod] = useState('30');
  const [selectedDistrict, setSelectedDistrict] = useState('ALL');
  const [isCompiling, setIsCompiling] = useState(false);
  const [reportBrief, setReportBrief] = useState<any | null>(null);

  // Dynamically compute report metrics from real mock data
  const computeMetrics = useMemo(() => {
    const filteredCases = selectedDistrict === 'ALL'
      ? MOCK_CASES
      : MOCK_CASES.filter(c => c.district === selectedDistrict);

    const heinousCases = filteredCases.filter(c => c.gravityOffence === 'Heinous');
    const underInvestigation = filteredCases.filter(c => c.caseStatus === 'Under Investigation');
    const chargesheeted = filteredCases.filter(c => c.caseStatus === 'Charge Sheeted');
    const totalAccused = MOCK_ACCUSED.filter(a => filteredCases.some(c => c.caseMasterID === `C-${String(a.CaseMasterID).padStart(3, '0')}`));
    const totalVehicleHits = MOCK_VEHICLE_ALERTS.length;
    const suspiciousCDRs = MOCK_CDR_RECORDS.filter(r => r.isSuspicious);
    const allLinkedAccounts = Array.from(new Set(filteredCases.flatMap(c => c.linkedAccounts)));
    const hotspotDistricts = [...new Set(heinousCases.map(c => c.district))];

    // Unique station count
    const stationCount = new Set(filteredCases.map(c => c.policeStation)).size;

    if (reportType === 'hotspot') {
      return {
        title: language === 'en'
          ? `STATE HIGH-RISK CRIME HOTSPOTS REPORT${selectedDistrict !== 'ALL' ? ` — ${selectedDistrict}` : ''}`
          : `ರಾಜ್ಯ ಉನ್ನತ-ಅಪಾಯ ಅಪರಾಧ ಹಾಟ್‌ಸ್ಪಾಟ್ ವರದಿ`,
        hash: `SHA256:${Date.now().toString(36).toUpperCase().slice(0, 12)}`,
        metrics: [
          { label: 'Total Cases in Scope', val: `${filteredCases.length} Cases` },
          { label: 'Heinous Offence Cases', val: `${heinousCases.length} (${Math.round((heinousCases.length / (filteredCases.length || 1)) * 100)}%)` },
          { label: 'Active Hotspot Districts', val: `${hotspotDistricts.length} Districts` },
          { label: 'Police Stations Reporting', val: `${stationCount} Stations` }
        ],
        pathways: [
          `Heighten surveillance in: ${hotspotDistricts.slice(0, 2).join(', ')} — heinous-crime cluster confirmed.`,
          `${underInvestigation.length} cases still under active investigation — prioritize chargesheet filing.`,
          `Deploy ANPR camera coverage across high-footfall intersections near ${heinousCases[0]?.policeStation || 'key PS'}.`
        ]
      };
    } else if (reportType === 'asset') {
      const totalAccounts = allLinkedAccounts.length;
      const estimatedWireValue = '₹45,00,000+';
      return {
        title: language === 'en'
          ? 'SUSPECT ASSET & CAPITAL TRAIL LEDGER'
          : 'ಶಂಕಿತ ಆಸ್ತಿ ಮತ್ತು ಬಂಡವಾಳ ಜಾಡು ಲೆಡ್ಜರ್',
        hash: `SHA256:${Date.now().toString(36).toUpperCase().slice(0, 12)}`,
        metrics: [
          { label: 'Linked Bank Accounts', val: `${totalAccounts} Accounts` },
          { label: 'Identified Suspects', val: `${totalAccused.length} Accused` },
          { label: 'Intercepted Wire Value (Est.)', val: estimatedWireValue },
          { label: 'Active ANPR Plate Watches', val: `${totalVehicleHits} Cameras` }
        ],
        pathways: [
          `Issue CrPC Sec 102 freeze orders on ${allLinkedAccounts.slice(0, 2).join(', ')}.`,
          `Audit outbound swift transactions from all ${totalAccounts} linked accounts within 90 days.`,
          `Notify SFIO / FIU-IND for cross-bank pattern analysis on flagged syndicate accounts.`
        ]
      };
    } else {
      // CDR report
      return {
        title: language === 'en'
          ? 'CDR SPATIAL COMMUNICATIONS OVERLAP REPORT'
          : 'ಸಿಡಿಆರ್ ಸಂವಹನ ಅತಿವ್ಯಾಪ್ತಿ ವರದಿ',
        hash: `SHA256:${Date.now().toString(36).toUpperCase().slice(0, 12)}`,
        metrics: [
          { label: 'CDR Records Analyzed', val: `${MOCK_CDR_RECORDS.length} Records` },
          { label: 'Suspicious Intercepts Flagged', val: `${suspiciousCDRs.length} Flags` },
          { label: 'Unique Tower Sectors', val: `${new Set(MOCK_CDR_RECORDS.map(r => r.cellTowerId)).size} Towers` },
          { label: 'Audit Log Entries', val: `${MOCK_AUDIT_LOGS.length} Entries` }
        ],
        pathways: [
          `Issue CDR warrant on ${suspiciousCDRs.map(r => r.caller).join(', ')} under IT Act.`,
          `Tower cell analysis for TOWER-KOR-S4 sector — 3 suspicious overlaps in 4 hours.`,
          `Cross-match IMEI numbers from burner SIM registrations to CCTNS accused database.`
        ]
      };
    }
  }, [reportType, selectedDistrict, language]);

  const handleCompileReport = (e: React.FormEvent) => {
    e.preventDefault();
    setIsCompiling(true);
    setReportBrief(null);
    onTriggerToast('Accessing secure databases to compile telemetry metrics...', 'info');

    setTimeout(() => {
      setIsCompiling(false);
      const briefData = {
        ...computeMetrics,
        compiledAt: new Date().toLocaleString()
      };
      setReportBrief(briefData);
      onTriggerToast('Structured report compiled! Review preview panel.', 'success');
    }, 2000);
  };

  const handlePrint = () => {
    window.print();
    onTriggerToast('Dispatching hardcopy brief to command desk printer.', 'success');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      
      {/* Left Column: Report Builder Form */}
      <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-5 flex flex-col justify-between">
        <form onSubmit={handleCompileReport} className="space-y-4">
          <div className="border-b border-slate-800 pb-3 mb-2">
            <span className="text-[10px] font-mono text-teal-400 font-bold uppercase tracking-wider block">MIS COMMAND REPORTING</span>
            <h3 className="text-xs font-bold text-white mt-0.5">COMPILE SYSTEM REPORT</h3>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-mono text-slate-400">Report Template</label>
            <select
              value={reportType}
              onChange={(e) => setReportType(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-teal-400 font-bold"
            >
              <option value="hotspot">Crime Hotspot & Sector Density</option>
              <option value="asset">Suspect Asset & Capital Trails</option>
              <option value="cdr">CDR Spatial Communications overlaps</option>
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-mono text-slate-400">Query Date Threshold</label>
            <select
              value={datePeriod}
              onChange={(e) => setDatePeriod(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-white"
            >
              <option value="7">Last 7 Days</option>
              <option value="30">Last 30 Days</option>
              <option value="90">Last Quarter (90 Days)</option>
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-mono text-slate-400">Filter by District</label>
            <select
              value={selectedDistrict}
              onChange={(e) => setSelectedDistrict(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-teal-400 font-bold"
            >
              <option value="ALL">All Districts</option>
              {MOCK_DISTRICTS.map(d => (
                <option key={d.DistrictID} value={d.DistrictName}>{d.DistrictName}</option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            className="w-full py-2 bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs rounded-lg transition-all shadow shadow-teal-500/10 cursor-pointer flex items-center justify-center gap-1.5"
          >
            <span className="material-symbols-outlined text-base">analytics</span>
            COMPILE INTEL REPORT
          </button>
        </form>

        <div className="pt-4 border-t border-slate-800 mt-4 text-[9px] font-mono text-slate-500 uppercase text-center">
          SYSTEM COMPLIANT SECURE LOGGING MANDATED
        </div>
      </div>

      {/* Center & Right Column: Interactive printed brief preview panel */}
      <div className="lg:col-span-2 bg-slate-900/40 border border-slate-800 rounded-xl p-6 flex flex-col justify-between min-h-[440px]">
        {isCompiling ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center space-y-3">
            <span className="material-symbols-outlined text-3xl text-teal-400 animate-spin">refresh</span>
            <p className="text-xs text-slate-400 font-mono">Compiling judicial reports ledger briefs...</p>
          </div>
        ) : reportBrief ? (
          <div className="space-y-5 flex-1 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="border-b border-slate-800 pb-3 flex justify-between items-start flex-wrap gap-2">
                <div>
                  <span className="text-[8px] font-mono text-teal-400 font-bold uppercase tracking-widest">
                    RECON DISPATCH BRIEF PREVIEW
                  </span>
                  <h3 className="text-sm font-bold text-white mt-1">{reportBrief.title}</h3>
                </div>
                <span className="text-[8px] font-mono text-slate-500">{reportBrief.hash}</span>
              </div>

              {/* Stats parameters */}
              <div className="grid grid-cols-2 gap-3">
                {reportBrief.metrics.map((item: any, idx: number) => (
                  <div key={idx} className="bg-slate-950 p-3 rounded-lg border border-slate-900/60">
                    <span className="text-[8px] font-mono text-slate-500 block uppercase">{item.label}</span>
                    <span className="text-xs font-bold text-white mt-1 block font-mono">{item.val}</span>
                  </div>
                ))}
              </div>

              {/* Actions recommendations */}
              <div className="space-y-1.5">
                <span className="text-[9px] font-mono text-slate-500 uppercase font-bold block">RECOMMENDED FIELD ACTIONS</span>
                <ul className="list-decimal pl-5 text-[11px] text-slate-300 space-y-1 font-sans">
                  {reportBrief.pathways.map((path: string, idx: number) => (
                    <li key={idx} className="leading-relaxed">{path}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-800 flex justify-between items-center text-xs">
              <span className="text-[9px] font-mono text-slate-500">COMPILED: {reportBrief.compiledAt}</span>
              
              <button
                onClick={handlePrint}
                className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-[10px] font-mono text-slate-300 rounded-lg transition-all flex items-center gap-1 cursor-pointer"
              >
                <span className="material-symbols-outlined text-sm">print</span>
                {language === 'en' ? 'PRINT DISPATCH' : 'ವರದಿ ಮುದ್ರಿಸಿ'}
              </button>
            </div>
          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-center p-8 text-slate-500">
            <span className="material-symbols-outlined text-4xl mb-3 text-slate-600">article</span>
            <p className="text-xs italic leading-relaxed">
              {language === 'en' 
                ? 'Select a template and compile an intel report to view the secure printable dispatch brief panel.'
                : 'ವರದಿ ಕಂಪೈಲ್ ಮಾಡಲು ಪ್ರದರ್ಶನವನ್ನು ಭರ್ತಿ ಮಾಡಿ.'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
