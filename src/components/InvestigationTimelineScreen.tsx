import React, { useState, useMemo, useEffect } from 'react';
import { Language } from '../types';
import { MOCK_CASES } from '../data/mockData';

interface InvestigationTimelineScreenProps {
  language: Language;
  onTriggerToast: (msg: string, type?: 'success' | 'warning' | 'error' | 'info') => void;
  selectedCaseId?: string;
  onSelectCase?: (id: string) => void;
}

export default function InvestigationTimelineScreen({
  language,
  onTriggerToast,
  selectedCaseId: propSelectedCaseId,
  onSelectCase: propOnSelectCase
}: InvestigationTimelineScreenProps) {
  const [localCaseId, setLocalCaseId] = useState<string>('C-001');
  const selectedCaseId = propSelectedCaseId || localCaseId;
  const setSelectedCaseId = propOnSelectCase || setLocalCaseId;

  // Interactive timeline milestones in dynamic local state so users can append entries!
  const [milestones, setMilestones] = useState<any[]>([
    {
      id: 'm-1',
      caseId: 'C-001',
      date: '2026-07-01',
      time: '10:30 AM',
      title: 'First Information Report (FIR) Registered',
      desc: 'FIR lodged under IPC Section 420 (Cheating and dishonestly inducing delivery of property) at Koramangala Police Station.',
      officer: 'Insp. Raghavan Patil',
      legalSection: 'IPC Sec 420'
    },
    {
      id: 'm-2',
      caseId: 'C-001',
      date: '2026-07-05',
      time: '04:15 PM',
      title: 'CDR Telemetry Analysis Overlap',
      desc: 'Analyst logs cellular burner +91-98450-11290 footprint intersecting HSR Layout towers. Target mapped to Ramesh Gowda.',
      officer: 'Sub-Insp. Vinay Kumar',
      legalSection: 'IT Act Sec 66D'
    },
    {
      id: 'm-3',
      caseId: 'C-001',
      date: '2026-07-10',
      time: '11:00 AM',
      title: 'Bank Account Flow Interception',
      desc: 'Freeze directive issued on suspect Ramesh Gowda’s State Bank of India Account #908122-3 following outbound siphoning flags.',
      officer: 'Insp. Raghavan Patil',
      legalSection: 'CrPC Sec 102'
    },
    {
      id: 'm-4',
      caseId: 'C-001',
      date: '2026-07-14',
      time: '08:45 PM',
      title: 'CCTV Intel Capture Junction',
      desc: 'CCTV metadata logs Toyota Innova KA-01-MJ-9812 crossing Sony World Junction. ANPR alerts triggered on state central grid.',
      officer: 'Insp. Raghavan Patil',
      legalSection: 'KSP Alert Bul-44'
    }
  ]);

  // Handle voice-driven milestone appending dynamically from anywhere
  useEffect(() => {
    const handleVoiceMilestone = (e: any) => {
      const { caseId, title, description, officer, section } = e.detail;
      const newM = {
        id: `m-${Date.now()}`,
        caseId: caseId || 'C-001',
        date: new Date().toISOString().split('T')[0],
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        title: title || 'Voice Registered Milestone',
        desc: description || 'Voice transcription details committed.',
        officer: officer || 'Insp. Raghavan Patil',
        legalSection: section || 'IPC Sec 420'
      };
      setMilestones(prev => [newM, ...prev]);
    };

    window.addEventListener('voice-milestone-added', handleVoiceMilestone);
    return () => {
      window.removeEventListener('voice-milestone-added', handleVoiceMilestone);
    };
  }, []);

  // Form states to add milestone
  const [newTitle, setNewTitle] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newOfficer, setNewOfficer] = useState('');
  const [newSection, setNewSection] = useState('');

  const activeMilestones = useMemo(() => {
    return milestones.filter(m => m.caseId === selectedCaseId);
  }, [milestones, selectedCaseId]);

  const handleAddMilestone = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newDesc.trim()) return;

    const newM = {
      id: `m-${Date.now()}`,
      caseId: selectedCaseId,
      date: new Date().toISOString().split('T')[0],
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      title: newTitle,
      desc: newDesc,
      officer: newOfficer || 'Duty Officer',
      legalSection: newSection || 'GCP-COMPLIANT'
    };

    setMilestones(prev => [newM, ...prev]);
    onTriggerToast('Appended new Case Diary Milestone entry.', 'success');
    
    // Clear inputs
    setNewTitle('');
    setNewDesc('');
    setNewOfficer('');
    setNewSection('');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Left 2 Cols: Chronological Timeline Feed */}
      <div className="lg:col-span-2 bg-slate-900/40 border border-slate-800 rounded-xl p-5 flex flex-col justify-between">
        
        {/* Header toolbar */}
        <div className="border-b border-slate-800 pb-3 mb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-sm font-bold text-white uppercase font-mono">
              {language === 'en' ? 'CHRONOLOGICAL INVESTIGATION CASE DIARY' : 'ತನಿಖಾ ದಿನಚರಿ ಕಾಲಾನುಕ್ರಮ'}
            </h3>
            <p className="text-[10px] text-slate-500 font-mono">REGULATORY COMPLIANT FORENSIC TIMELINE</p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono text-slate-500 uppercase">CASE ID:</span>
            <select
              value={selectedCaseId}
              onChange={(e) => {
                setSelectedCaseId(e.target.value);
                onTriggerToast(`Querying diary ledger for ${e.target.value}`, 'info');
              }}
              className="bg-slate-950 border border-slate-800 rounded px-2.5 py-1 text-xs text-teal-400 font-bold"
            >
              {MOCK_CASES.slice(0, 5).map(c => <option key={c.caseMasterID} value={c.caseMasterID}>{c.caseMasterID} ({c.policeStation})</option>)}
            </select>
          </div>
        </div>

        {/* Timeline Flow */}
        <div className="flex-1 overflow-y-auto max-h-[440px] pr-1 space-y-6 relative border-l-2 border-slate-800 ml-4 pl-6 py-2">
          {activeMilestones.length === 0 ? (
            <p className="text-xs italic text-slate-500 font-mono">No diary milestones recorded for this active investigation.</p>
          ) : (
            activeMilestones.map((mil, index) => (
              <div key={mil.id} className="relative group">
                
                {/* Visual node dot */}
                <span className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-slate-950 border-2 border-teal-400 flex items-center justify-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-teal-400 group-hover:scale-150 transition-transform"></span>
                </span>

                <div className="bg-slate-950/60 hover:bg-slate-950 border border-slate-900 hover:border-slate-800 p-4 rounded-xl space-y-2 transition-all duration-200">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <span className="text-[9px] font-mono text-slate-500 font-bold uppercase block sm:inline">
                      ⏱️ {mil.date} • {mil.time}
                    </span>
                    <span className="px-2 py-0.5 bg-slate-900 border border-slate-800 text-[9px] font-mono text-teal-400 rounded">
                      📜 {mil.legalSection}
                    </span>
                  </div>

                  <h4 className="text-xs font-bold text-white font-sans">{mil.title}</h4>
                  <p className="text-xs text-slate-400 leading-relaxed font-sans">{mil.desc}</p>

                  <div className="pt-2 border-t border-slate-900 flex justify-between text-[9px] font-mono text-slate-500">
                    <span>OFFICER IN CHARGE:</span>
                    <span className="text-white uppercase font-bold">{mil.officer}</span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Right Column: Log Case Diary entry form */}
      <div className="bg-slate-900/60 p-5 rounded-xl border border-slate-800 flex flex-col justify-between">
        <form onSubmit={handleAddMilestone} className="space-y-4">
          <div className="border-b border-slate-800 pb-3 mb-2">
            <span className="text-[10px] font-mono text-teal-400 uppercase font-bold block">SUBMIT CASE PROGRESS</span>
            <h3 className="text-xs font-bold text-white mt-0.5">LOG TIMELINE MILESTONE</h3>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-mono text-slate-400">Milestone Title</label>
            <input
              type="text"
              required
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-white"
              placeholder="e.g. Suspect Interrogated"
            />
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-mono text-slate-400">Chronological Diary Facts</label>
            <textarea
              required
              rows={3}
              value={newDesc}
              onChange={(e) => setNewDesc(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-white resize-none"
              placeholder="Provide exact facts, locations or mobile overlap indicators..."
            />
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-mono text-slate-400">Investigating Officer</label>
            <input
              type="text"
              value={newOfficer}
              onChange={(e) => setNewOfficer(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-white"
              placeholder="e.g. Insp. Raghavan Patil"
            />
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-mono text-slate-400">IPC Act / Section Reference</label>
            <input
              type="text"
              value={newSection}
              onChange={(e) => setNewSection(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-white"
              placeholder="e.g. CrPC Sec 161"
            />
          </div>

          <button
            type="submit"
            className="w-full py-2 bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs rounded-lg transition-all shadow shadow-teal-500/10 cursor-pointer flex items-center justify-center gap-1.5"
          >
            <span className="material-symbols-outlined text-base">save_as</span>
            COMMIT ENTRY
          </button>
        </form>

        <div className="pt-4 border-t border-slate-800 mt-4 text-[9px] font-mono text-slate-500 text-center uppercase">
          AUTOMATIC SECURE TIME STAMP GENERATION ACTIVE
        </div>
      </div>
    </div>
  );
}
