import React, { useState, useMemo, useEffect } from 'react';
import { Language } from '../types';

interface AlertsScreenProps {
  language: Language;
  onTriggerToast: (msg: string, type?: 'success' | 'warning' | 'error' | 'info') => void;
}

export default function AlertsScreen({
  language,
  onTriggerToast
}: AlertsScreenProps) {
  const [priorityFilter, setPriorityFilter] = useState<'ALL' | 'CRITICAL' | 'WARNING'>('ALL');

  // Live alert state
  const [alerts, setAlerts] = useState<any[]>([
    {
      id: 'ALT-908',
      type: 'ANPR Watchpoint Hit',
      priority: 'CRITICAL',
      source: 'Koramangala Sony World Junction Cam 4',
      target: 'Black Toyota Innova KA-01-MJ-9812',
      time: 'Just Now',
      status: 'Active',
      desc: 'Hotlisted vehicle plates scanned on central camera stream. Overlap matches suspects Ramesh Gowda escape route.'
    },
    {
      id: 'ALT-882',
      type: 'Offshore Outbound Wire',
      priority: 'CRITICAL',
      source: 'State Bank of India Ledger',
      target: 'SBI Account #908122-3',
      time: '12 Mins Ago',
      status: 'Dispatched',
      desc: 'Rapid international wire transfer of ₹45,00,000 flagged under AML Section 4. Recipient registered to Al-Sarab shell Ltd.'
    },
    {
      id: 'ALT-451',
      type: 'Cellular Burner Handshake',
      priority: 'WARNING',
      source: 'HSR Sector 3 Tower #92',
      target: 'Burner IMSI +91-98450-11290',
      time: '32 Mins Ago',
      status: 'Active',
      desc: 'Frequent prepaid SIM registrations detected on localized tower. Intersects Ramesh Gowda association footprint.'
    }
  ]);

  // Handle voice-driven alert appending dynamically from anywhere
  useEffect(() => {
    const handleVoiceAlert = (e: any) => {
      const { type, priority, source, target, description } = e.detail;
      const newAlert = {
        id: `ALT-${Math.floor(Math.random() * 900) + 100}`,
        type: type || 'Voice Warning Alert',
        priority: (priority || 'WARNING').toUpperCase(),
        source: source || 'Voice Command',
        target: target || 'Suspect Signature Match',
        time: 'Just Now',
        status: 'Active',
        desc: description || 'Voice transcription details committed.'
      };
      setAlerts(prev => [newAlert, ...prev]);
    };

    window.addEventListener('voice-alert-added', handleVoiceAlert);
    return () => {
      window.removeEventListener('voice-alert-added', handleVoiceAlert);
    };
  }, []);

  const stats = useMemo(() => {
    return {
      active: alerts.filter(a => a.status === 'Active').length,
      critical: alerts.filter(a => a.priority === 'CRITICAL').length,
      dispatched: alerts.filter(a => a.status === 'Dispatched').length
    };
  }, [alerts]);

  const filteredAlerts = useMemo(() => {
    return alerts.filter(a => {
      if (priorityFilter === 'ALL') return true;
      return a.priority === priorityFilter;
    });
  }, [alerts, priorityFilter]);

  const handleDispatch = (id: string, target: string) => {
    setAlerts(prev => prev.map(a => {
      if (a.id === id) {
        return { ...a, status: 'Dispatched' };
      }
      return a;
    }));
    onTriggerToast(`Tactical response team dispatched to ${target}!`, 'success');
  };

  const handleSnooze = (id: string) => {
    setAlerts(prev => prev.map(a => {
      if (a.id === id) {
        return { ...a, status: 'Snoozed' };
      }
      return a;
    }));
    onTriggerToast('Alert snoozed for 120 minutes.', 'info');
  };

  return (
    <div className="space-y-6">
      
      {/* Alert KPI Summary Blocks */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-4 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-mono text-slate-500 uppercase">Active Threats</span>
            <span className="text-2xl font-mono font-bold text-red-400 block mt-1">{stats.active}</span>
          </div>
          <span className="material-symbols-outlined text-red-400 text-3xl">emergency_share</span>
        </div>
        <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-4 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-mono text-slate-500 uppercase">Critical Priority</span>
            <span className="text-2xl font-mono font-bold text-red-500 block mt-1">{stats.critical}</span>
          </div>
          <span className="material-symbols-outlined text-red-500 text-3xl animate-pulse">campaign</span>
        </div>
        <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-4 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-mono text-slate-500 uppercase">Dispatched Squads</span>
            <span className="text-2xl font-mono font-bold text-teal-400 block mt-1">{stats.dispatched}</span>
          </div>
          <span className="material-symbols-outlined text-teal-400 text-3xl">local_police</span>
        </div>
      </div>

      {/* Grid Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left 2 Cols: Alerts Stream Feed */}
        <div className="lg:col-span-2 bg-slate-900/40 border border-slate-800 rounded-xl p-5 space-y-4">
          
          {/* Header Toolbar */}
          <div className="border-b border-slate-800 pb-3 flex justify-between items-center flex-wrap gap-3">
            <div>
              <h3 className="text-sm font-bold text-white uppercase font-mono">
                {language === 'en' ? 'LIVE ALARM MONITORING SCREEN' : 'ಸಕ್ರಿಯ ಎಚ್ಚರಿಕೆ ಫಲಕ'}
              </h3>
              <p className="text-[10px] text-slate-500 font-mono">EARLY WARNING CORRELATIONS</p>
            </div>

            <div className="flex items-center gap-1.5 bg-slate-950 p-1 rounded-lg border border-slate-900">
              <button
                onClick={() => setPriorityFilter('ALL')}
                className={`px-2 py-1 rounded text-[10px] font-mono font-bold ${
                  priorityFilter === 'ALL' ? 'bg-teal-500 text-slate-950' : 'text-slate-400'
                }`}
              >
                ALL
              </button>
              <button
                onClick={() => setPriorityFilter('CRITICAL')}
                className={`px-2 py-1 rounded text-[10px] font-mono font-bold ${
                  priorityFilter === 'CRITICAL' ? 'bg-red-500 text-white' : 'text-slate-400'
                }`}
              >
                CRITICAL
              </button>
            </div>
          </div>

          {/* Alarm stream blocks */}
          <div className="space-y-4 max-h-[420px] overflow-y-auto pr-1">
            {filteredAlerts.map(alt => (
              <div key={alt.id} className="bg-slate-950/80 border border-slate-900 rounded-xl p-4 space-y-3.5 hover:border-slate-800 transition-all">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-900 pb-2">
                  <div className="flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-full ${alt.priority === 'CRITICAL' ? 'bg-red-500 animate-ping' : 'bg-amber-500'}`}></span>
                    <span className="text-xs font-bold text-white font-mono uppercase">{alt.type}</span>
                    <span className="text-[9px] font-mono bg-slate-900 border border-slate-800 px-1 text-slate-500 rounded">{alt.id}</span>
                  </div>
                  <span className="text-[9px] font-mono text-slate-500 font-bold uppercase">⏱️ {alt.time}</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-sans">
                  <div>
                    <span className="text-[8px] font-mono text-slate-500 uppercase block font-bold">SOURCE REGISTRY</span>
                    <span className="text-white font-mono mt-0.5 block">{alt.source}</span>
                  </div>
                  <div>
                    <span className="text-[8px] font-mono text-slate-500 uppercase block font-bold">IDENTIFIED TARGET</span>
                    <span className="text-red-400 font-mono mt-0.5 block font-bold">{alt.target}</span>
                  </div>
                </div>

                <p className="text-xs text-slate-400 leading-normal font-sans bg-slate-900/30 p-2 rounded border border-slate-900">{alt.desc}</p>

                {/* Response controls */}
                <div className="flex justify-between items-center pt-2.5 border-t border-slate-900 text-xs">
                  <span className={`text-[9px] font-mono px-1.5 py-0.5 rounded font-bold ${
                    alt.status === 'Active' ? 'bg-red-500/10 text-red-400 border border-red-500/20' : 'bg-teal-500/10 text-teal-400 border border-teal-500/20'
                  }`}>
                    STATUS: {alt.status}
                  </span>

                  {alt.status === 'Active' && (
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleSnooze(alt.id)}
                        className="px-2.5 py-1 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded text-[10px] font-mono text-slate-400 cursor-pointer"
                      >
                        SNOOZE
                      </button>
                      <button
                        onClick={() => handleDispatch(alt.id, alt.target)}
                        className="px-2.5 py-1 bg-teal-500 hover:bg-teal-400 text-slate-950 rounded text-[10px] font-mono font-bold cursor-pointer"
                      >
                        DISPATCH SQUAD
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* Right Col: Audio Alarms & Warning config */}
        <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-5 space-y-4">
          <div className="border-b border-slate-800 pb-2">
            <span className="text-[9px] font-mono text-slate-500 uppercase font-bold">ALARM PERMISSIONS COCKPIT</span>
            <h3 className="text-xs font-bold text-white mt-0.5">Siren Audio Config</h3>
          </div>

          <div className="space-y-4 text-xs font-sans">
            <div className="flex justify-between items-center bg-slate-950 p-3 rounded-lg border border-slate-900">
              <div>
                <span className="font-bold text-white block">ANPR Audible Claxon</span>
                <p className="text-[9px] text-slate-500 uppercase">Triggers siren on camera match</p>
              </div>
              <div className="w-8 h-4 bg-teal-500 rounded-full p-0.5 cursor-pointer flex justify-end">
                <span className="w-3 h-3 bg-slate-950 rounded-full"></span>
              </div>
            </div>

            <div className="flex justify-between items-center bg-slate-950 p-3 rounded-lg border border-slate-900">
              <div>
                <span className="font-bold text-white block">AML Financial Claxon</span>
                <p className="text-[9px] text-slate-500 uppercase">Triggers siren on huge outflows</p>
              </div>
              <div className="w-8 h-4 bg-slate-950 rounded-full p-0.5 cursor-pointer border border-slate-800">
                <span className="w-3 h-3 bg-slate-600 rounded-full"></span>
              </div>
            </div>

            <div className="p-3 bg-amber-950/20 border border-amber-500/30 rounded-lg text-[10px] text-amber-400 font-mono leading-relaxed space-y-1">
              <span className="font-bold block uppercase">⚠️ COMPLIANCE ALIGNMENT NOTICE</span>
              <p>Warning alarms are evaluated on biometric and geographical datasets strictly linked to ongoing judicial warrants.</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
