import React, { useState } from 'react';
import { translations } from '../translations';
import { CDRRecord, Language, VehicleAlert } from '../types';

interface InvestigativeToolsProps {
  language: Language;
}

export default function InvestigativeTools({ language }: InvestigativeToolsProps) {
  const t = translations[language];

  // CDR States
  const [cdrRecords, setCdrRecords] = useState<CDRRecord[]>([
    { id: 'cdr1', caller: '+971-50-555-0192', receiver: '+971-50-555-0112', timestamp: '2026-07-16 11:24', duration: 120, cellTowerId: 'DXB-SECTOR-4', isSuspicious: true },
    { id: 'cdr2', caller: '+971-50-555-0192', receiver: '+971-52-441-9081', timestamp: '2026-07-16 12:02', duration: 4, cellTowerId: 'DXB-SECTOR-4', isSuspicious: true },
    { id: 'cdr3', caller: '+971-50-555-0112', receiver: '+971-56-110-3321', timestamp: '2026-07-16 14:15', duration: 450, cellTowerId: 'DXB-SECTOR-2' },
    { id: 'cdr4', caller: '+971-50-112-9011', receiver: '+971-50-555-0192', timestamp: '2026-07-16 15:30', duration: 2, cellTowerId: 'DXB-SECTOR-4', isSuspicious: true },
  ]);
  const [filterSuspiciousCdr, setFilterSuspiciousCdr] = useState(false);
  const [newCaller, setNewCaller] = useState('');
  const [newReceiver, setNewReceiver] = useState('');
  const [newTower, setNewTower] = useState('DXB-SECTOR-4');

  // ANPR States
  const [anprAlerts, setAnprAlerts] = useState<VehicleAlert[]>([
    { plateNumber: 'A-90812', ownerName: 'Mansoor Holdings', timestamp: '2026-07-16 14:10:22', cameraLocation: 'Sector 4 Junction A', status: 'flagged' },
    { plateNumber: 'S-90112', ownerName: 'Tariq Mansoor', timestamp: '2026-07-16 15:45:11', cameraLocation: 'Sector 2 Ring Rd', status: 'flagged' },
    { plateNumber: 'M-11029', ownerName: 'Zayed Al-Hamed', timestamp: '2026-07-16 16:12:05', cameraLocation: 'Sector 4 Airport Exit', status: 'cleared' },
  ]);
  const [newPlate, setNewPlate] = useState('');
  const [newOwner, setNewOwner] = useState('');
  const [newCam, setNewCam] = useState('Sector 4 Junction A');

  // Threat Vector Calculator States
  const [checkOffshore, setCheckOffshore] = useState(true);
  const [checkSimSwap, setCheckSimSwap] = useState(false);
  const [checkAnpr, setCheckAnpr] = useState(true);
  const [checkProximity, setCheckProximity] = useState(false);
  const [checkRestricted, setCheckRestricted] = useState(false);

  // Computed Threat Score
  let computedThreatScore = 0;
  if (checkOffshore) computedThreatScore += 30;
  if (checkSimSwap) computedThreatScore += 15;
  if (checkAnpr) computedThreatScore += 25;
  if (checkProximity) computedThreatScore += 10;
  if (checkRestricted) computedThreatScore += 20;

  const getThreatLabel = (score: number) => {
    if (score >= 70) return { label: language === 'en' ? 'CRITICAL COMMAND ALERT' : 'مطلوب ذو أولوية حرجة', color: 'text-error bg-error-container/30 border-error' };
    if (score >= 40) return { label: language === 'en' ? 'MODERATE WARNING LEVEL' : 'مراقبة تكتيكية متوسطة', color: 'text-[#ffd799] bg-[#ffd799]/10 border-[#ffd799]' };
    return { label: language === 'en' ? 'NOMINAL FOOTPRINT' : 'مراقبة اعتيادية مستقرة', color: 'text-tertiary bg-tertiary/10 border-tertiary' };
  };

  const threatRating = getThreatLabel(computedThreatScore);

  // CDR Submit
  const handleAddCdr = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCaller || !newReceiver) return;

    const newRec: CDRRecord = {
      id: `cdr_${Date.now()}`,
      caller: newCaller,
      receiver: newReceiver,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16),
      duration: Math.floor(Math.random() * 300) + 1,
      cellTowerId: newTower,
      isSuspicious: Math.random() > 0.4,
    };

    setCdrRecords((prev) => [newRec, ...prev]);
    setNewCaller('');
    setNewReceiver('');
  };

  // ANPR Submit
  const handleAddAnpr = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPlate || !newOwner) return;

    const newAl: VehicleAlert = {
      plateNumber: newPlate,
      ownerName: newOwner,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
      cameraLocation: newCam,
      status: 'flagged',
    };

    setAnprAlerts((prev) => [newAl, ...prev]);
    setNewPlate('');
    setNewOwner('');
  };

  const toggleAnprStatus = (index: number) => {
    setAnprAlerts((prev) =>
      prev.map((item, i) =>
        i === index ? { ...item, status: item.status === 'flagged' ? 'cleared' : 'flagged' } : item
      )
    );
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="border-b border-outline-variant pb-6">
        <h2 className="text-2xl font-sans font-bold text-white tracking-tight flex items-center gap-2">
          <span className="material-symbols-outlined text-primary text-3xl">terminal</span>
          {t.toolsHeader}
        </h2>
        <p className="text-[#c6c5d4] text-xs mt-1">{t.toolsDesc}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Call Detail Records CDR Parser */}
        <div className="bg-surface-container p-5 rounded-xl border border-outline-variant flex flex-col justify-between h-[520px]">
          <div className="space-y-4 overflow-y-auto pr-1 flex-1">
            <div className="flex items-center justify-between border-b border-outline-variant pb-3">
              <div className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-primary text-xl">cell_tower</span>
                <h3 className="font-sans font-bold text-white text-xs uppercase tracking-wider">{t.cdrAnalyzer}</h3>
              </div>
              
              <button
                onClick={() => setFilterSuspiciousCdr(!filterSuspiciousCdr)}
                className={`px-2 py-0.5 rounded text-[9px] font-mono border ${
                  filterSuspiciousCdr ? 'bg-error-container text-error border-error/50' : 'text-outline border-outline-variant'
                }`}
              >
                {language === 'en' ? 'Burners' : 'شرائح مجهولة'}
              </button>
            </div>

            <p className="text-[10px] text-outline leading-relaxed">{t.cdrDesc}</p>

            {/* CDR log view */}
            <div className="space-y-2 max-h-[180px] overflow-y-auto pr-1">
              {cdrRecords
                .filter((r) => !filterSuspiciousCdr || r.isSuspicious)
                .map((cdr) => (
                  <div
                    key={cdr.id}
                    className={`p-2.5 bg-surface-container-low rounded-lg border text-[10px] ${
                      cdr.isSuspicious ? 'border-error/30 bg-error/5' : 'border-outline-variant/40'
                    }`}
                  >
                    <div className="flex justify-between font-mono font-bold text-white mb-1">
                      <span>{cdr.caller}</span>
                      <span>➔</span>
                      <span>{cdr.receiver}</span>
                    </div>
                    <div className="flex justify-between text-[9px] text-outline font-mono">
                      <span>🗼 {cdr.cellTowerId}</span>
                      <span>⏱ {cdr.duration}s</span>
                      <span>{cdr.timestamp}</span>
                    </div>
                  </div>
                ))}
            </div>
          </div>

          {/* Quick Add CDR */}
          <form onSubmit={handleAddCdr} className="border-t border-outline-variant pt-4 space-y-2 mt-4">
            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                required
                placeholder={t.caller}
                value={newCaller}
                onChange={(e) => setNewCaller(e.target.value)}
                className="bg-surface-container-lowest border border-outline-variant text-white text-[10px] px-2.5 py-1.5 rounded outline-none placeholder-outline/50 font-mono"
              />
              <input
                type="text"
                required
                placeholder={language === 'en' ? 'Receiver' : 'المتلقي'}
                value={newReceiver}
                onChange={(e) => setNewReceiver(e.target.value)}
                className="bg-surface-container-lowest border border-outline-variant text-white text-[10px] px-2.5 py-1.5 rounded outline-none placeholder-outline/50 font-mono"
              />
            </div>
            <div className="flex gap-2">
              <select
                value={newTower}
                onChange={(e) => setNewTower(e.target.value)}
                className="bg-surface-container-lowest border border-outline-variant text-white text-[10px] px-2 py-1 rounded outline-none flex-1"
              >
                <option value="DXB-SECTOR-4">DXB-SECTOR-4</option>
                <option value="DXB-SECTOR-2">DXB-SECTOR-2</option>
                <option value="DXB-SECTOR-1">DXB-SECTOR-1</option>
              </select>
              <button
                type="submit"
                className="px-3 py-1 bg-primary text-on-primary text-[10px] font-sans font-bold rounded hover:bg-[#8690ee]"
              >
                Log Call
              </button>
            </div>
          </form>
        </div>

        {/* ANPR Vehicle tracker */}
        <div className="bg-surface-container p-5 rounded-xl border border-outline-variant flex flex-col justify-between h-[520px]">
          <div className="space-y-4 overflow-y-auto pr-1 flex-1">
            <div className="flex items-center justify-between border-b border-outline-variant pb-3">
              <div className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[#3ce36a] text-xl">photo_camera</span>
                <h3 className="font-sans font-bold text-white text-xs uppercase tracking-wider">{t.anprTracker}</h3>
              </div>
            </div>

            <p className="text-[10px] text-outline leading-relaxed">{t.anprDesc}</p>

            {/* ANPR alerts list */}
            <div className="space-y-2.5 max-h-[180px] overflow-y-auto pr-1">
              {anprAlerts.map((anpr, idx) => (
                <div
                  key={idx}
                  className="p-3 bg-surface-container-low rounded-lg border border-outline-variant/40 flex items-center justify-between"
                >
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs bg-surface-container-lowest px-1.5 py-0.5 border border-outline-variant text-white font-bold rounded">
                        {anpr.plateNumber}
                      </span>
                      <span className="text-[9px] text-outline font-sans">{anpr.ownerName}</span>
                    </div>
                    <div className="text-[8px] font-mono text-outline leading-none">
                      📷 {anpr.cameraLocation} • {anpr.timestamp}
                    </div>
                  </div>

                  <button
                    onClick={() => toggleAnprStatus(idx)}
                    className={`px-2 py-0.5 rounded text-[8px] font-mono font-bold uppercase transition-all border ${
                      anpr.status === 'flagged' 
                        ? 'bg-error-container text-error border-error/50 pulse-red' 
                        : 'bg-tertiary/10 text-tertiary border-tertiary/20'
                    }`}
                  >
                    {anpr.status}
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Add Vehicle hotlist intercept */}
          <form onSubmit={handleAddAnpr} className="border-t border-outline-variant pt-4 space-y-2 mt-4">
            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                required
                placeholder={language === 'en' ? 'Plate Number' : 'رقم اللوحة'}
                value={newPlate}
                onChange={(e) => setNewPlate(e.target.value)}
                className="bg-surface-container-lowest border border-outline-variant text-white text-[10px] px-2.5 py-1.5 rounded outline-none placeholder-outline/50 font-mono"
              />
              <input
                type="text"
                required
                placeholder={t.owner}
                value={newOwner}
                onChange={(e) => setNewOwner(e.target.value)}
                className="bg-surface-container-lowest border border-outline-variant text-white text-[10px] px-2.5 py-1.5 rounded outline-none placeholder-outline/50 font-sans"
              />
            </div>
            <div className="flex gap-2">
              <select
                value={newCam}
                onChange={(e) => setNewCam(e.target.value)}
                className="bg-surface-container-lowest border border-outline-variant text-white text-[10px] px-2 py-1 rounded outline-none flex-1"
              >
                <option value="Sector 4 Junction A">Sector 4 Junction A</option>
                <option value="Sector 2 Ring Rd">Sector 2 Ring Rd</option>
                <option value="Airport Ingestion Gate 1">Airport Exit Gate 1</option>
              </select>
              <button
                type="submit"
                className="px-3 py-1 bg-primary text-on-primary text-[10px] font-sans font-bold rounded hover:bg-[#8690ee]"
              >
                Add Hit
              </button>
            </div>
          </form>
        </div>

        {/* Threat Vector priority Calculator */}
        <div className="bg-surface-container p-5 rounded-xl border border-outline-variant flex flex-col justify-between h-[520px]">
          <div className="space-y-4">
            <div className="flex items-center gap-1.5 border-b border-outline-variant pb-3">
              <span className="material-symbols-outlined text-secondary text-xl">analytics</span>
              <h3 className="font-sans font-bold text-white text-xs uppercase tracking-wider">{t.riskCalculator}</h3>
            </div>

            <p className="text-[10px] text-outline leading-relaxed">{t.calcDesc}</p>

            {/* Checkbox toggles */}
            <div className="space-y-3 bg-surface-container-low p-4 rounded-lg border border-outline-variant/40">
              <span className="text-[9px] font-mono text-outline block mb-1 uppercase tracking-widest">{t.indicators}</span>
              
              <label className="flex items-center gap-2.5 cursor-pointer text-[11px] text-[#c6c5d4] hover:text-white transition-colors">
                <input
                  type="checkbox"
                  checked={checkOffshore}
                  onChange={(e) => setCheckOffshore(e.target.checked)}
                  className="accent-primary rounded"
                />
                <span>{t.indFinancial}</span>
              </label>

              <label className="flex items-center gap-2.5 cursor-pointer text-[11px] text-[#c6c5d4] hover:text-white transition-colors">
                <input
                  type="checkbox"
                  checked={checkSimSwap}
                  onChange={(e) => setCheckSimSwap(e.target.checked)}
                  className="accent-primary rounded"
                />
                <span>{t.indPhone}</span>
              </label>

              <label className="flex items-center gap-2.5 cursor-pointer text-[11px] text-[#c6c5d4] hover:text-white transition-colors">
                <input
                  type="checkbox"
                  checked={checkAnpr}
                  onChange={(e) => setCheckAnpr(e.target.checked)}
                  className="accent-primary rounded"
                />
                <span>{t.indAlerts}</span>
              </label>

              <label className="flex items-center gap-2.5 cursor-pointer text-[11px] text-[#c6c5d4] hover:text-white transition-colors">
                <input
                  type="checkbox"
                  checked={checkProximity}
                  onChange={(e) => setCheckProximity(e.target.checked)}
                  className="accent-primary rounded"
                />
                <span>{t.indVehicle}</span>
              </label>

              <label className="flex items-center gap-2.5 cursor-pointer text-[11px] text-[#c6c5d4] hover:text-white transition-colors">
                <input
                  type="checkbox"
                  checked={checkRestricted}
                  onChange={(e) => setCheckRestricted(e.target.checked)}
                  className="accent-primary rounded"
                />
                <span>{t.indComms}</span>
              </label>
            </div>
          </div>

          {/* Calculator Result outputs */}
          <div className="border-t border-outline-variant pt-4 space-y-4">
            <div className="flex justify-between items-baseline">
              <span className="text-xs text-[#c6c5d4]">{t.calculatedScore}</span>
              <span className={`font-mono text-3xl font-bold ${computedThreatScore >= 70 ? 'text-error' : computedThreatScore >= 40 ? 'text-secondary' : 'text-tertiary'}`}>
                {computedThreatScore}%
              </span>
            </div>

            <div className={`p-3 rounded-lg border text-center text-xs font-bold leading-relaxed ${threatRating.color}`}>
              <div className="text-[9px] uppercase tracking-widest font-mono opacity-80 mb-0.5">{t.threatLevel}</div>
              {threatRating.label}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
