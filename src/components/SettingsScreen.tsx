import React, { useState } from 'react';
import { Language } from '../types';

interface SettingsScreenProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  onTriggerToast: (msg: string, type?: 'success' | 'warning' | 'error' | 'info') => void;
  voiceRecognitionBackend?: 'native' | 'llm';
  onVoiceBackendChange?: (backend: 'native' | 'llm') => void;
}

export default function SettingsScreen({
  language,
  onLanguageChange,
  onTriggerToast,
  voiceRecognitionBackend,
  onVoiceBackendChange
}: SettingsScreenProps) {
  const [badgeId, setBadgeId] = useState('KSP-IO-44');
  const [assignedDistrict, setAssignedDistrict] = useState('Bengaluru City');
  const [sessionTimeout, setSessionTimeout] = useState('30');
  const [soundEnabled, setSoundEnabled] = useState(true);

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    onTriggerToast('Settings state committed successfully!', 'success');
  };

  return (
    <div className="max-w-xl mx-auto bg-slate-900/40 border border-slate-800 rounded-xl p-6 space-y-6">
      <div className="border-b border-slate-800 pb-3">
        <span className="text-[10px] font-mono text-slate-500 uppercase">SYSTEM CONFIGURATION</span>
        <h3 className="text-sm font-bold text-white mt-1 uppercase font-mono">NETRA System Settings</h3>
      </div>

      <form onSubmit={handleSaveSettings} className="space-y-4 text-xs font-sans">
        
        {/* Toggle Language locale selection */}
        <div className="space-y-1.5 bg-slate-950 p-3 rounded-lg border border-slate-900">
          <label className="text-[10px] font-mono text-slate-400 block uppercase">Language Locale</label>
          <div className="flex gap-3 mt-1">
            <button
              type="button"
              onClick={() => { onLanguageChange('en'); onTriggerToast('Locale transitioned to English', 'info'); }}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
                language === 'en' ? 'bg-teal-500 text-slate-950' : 'bg-slate-900 text-slate-400'
              }`}
            >
              ENGLISH
            </button>
            <button
              type="button"
              onClick={() => { onLanguageChange('kn'); onTriggerToast('ಭಾಷೆಯನ್ನು ಕನ್ನಡಕ್ಕೆ ಬದಲಾಯಿಸಲಾಗಿದೆ', 'info'); }}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
                language === 'kn' ? 'bg-teal-500 text-slate-950' : 'bg-slate-900 text-slate-400'
              }`}
            >
              ಕನ್ನಡ (KANNADA)
            </button>
          </div>
        </div>

        {/* User identification */}
        <div className="space-y-1.5 bg-slate-950 p-3 rounded-lg border border-slate-900">
          <label className="text-[10px] font-mono text-slate-400 block uppercase">Officer Badge ID</label>
          <input
            type="text"
            value={badgeId}
            onChange={(e) => setBadgeId(e.target.value)}
            className="w-full bg-slate-900 border border-slate-800 rounded px-2.5 py-1.5 text-xs text-white"
          />
        </div>

        {/* District assignment */}
        <div className="space-y-1.5 bg-slate-950 p-3 rounded-lg border border-slate-900">
          <label className="text-[10px] font-mono text-slate-400 block uppercase">Assigned Command Sector</label>
          <input
            type="text"
            value={assignedDistrict}
            onChange={(e) => setAssignedDistrict(e.target.value)}
            className="w-full bg-slate-900 border border-slate-800 rounded px-2.5 py-1.5 text-xs text-white"
          />
        </div>

        {/* Session timeouts */}
        <div className="space-y-1.5 bg-slate-950 p-3 rounded-lg border border-slate-900">
          <label className="text-[10px] font-mono text-slate-400 block uppercase">Automatic Session Timeout (Mins)</label>
          <input
            type="number"
            value={sessionTimeout}
            onChange={(e) => setSessionTimeout(e.target.value)}
            className="w-full bg-slate-900 border border-slate-800 rounded px-2.5 py-1.5 text-xs text-white"
          />
        </div>

        {/* Sound toggle controls */}
        <div className="flex justify-between items-center bg-slate-950 p-3 rounded-lg border border-slate-900">
          <div>
            <span className="font-bold text-white block">Audible Siren sound triggers</span>
            <p className="text-[9px] text-slate-500 uppercase">Triggers audio claxon warnings</p>
          </div>
          <button
            type="button"
            onClick={() => setSoundEnabled(!soundEnabled)}
            className={`w-8 h-4 rounded-full p-0.5 cursor-pointer flex transition-all ${
              soundEnabled ? 'bg-teal-500 justify-end' : 'bg-slate-900 justify-start border border-slate-800'
            }`}
          >
            <span className="w-3 h-3 bg-slate-950 rounded-full"></span>
          </button>
        </div>

        {/* Voice backend toggle */}
        {onVoiceBackendChange && (
          <div className="flex justify-between items-center bg-slate-950 p-3 rounded-lg border border-slate-900">
            <div>
              <span className="font-bold text-white block">AI Voice Recognition Backend</span>
              <p className="text-[9px] text-slate-500 uppercase">
                {voiceRecognitionBackend === 'llm' 
                  ? 'Advanced AI Interceptor (Push-to-Talk Simulation)' 
                  : 'Native Browser SpeechRecognition API'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                const next = voiceRecognitionBackend === 'llm' ? 'native' : 'llm';
                onVoiceBackendChange(next);
                onTriggerToast(
                  next === 'llm' 
                    ? 'Switched voice backend to Advanced AI Interceptor' 
                    : 'Switched voice backend to Native Browser Speech API', 
                  'success'
                );
              }}
              className={`px-3 py-1.5 rounded text-[10px] font-mono font-bold transition-all cursor-pointer ${
                voiceRecognitionBackend === 'llm' ? 'bg-[#2f4cb5] text-white border border-blue-500/30' : 'bg-slate-900 text-slate-400 border border-slate-800'
              }`}
            >
              {voiceRecognitionBackend === 'llm' ? 'LLM SIMULATOR' : 'NATIVE BROWSER'}
            </button>
          </div>
        )}

        <button
          type="submit"
          className="w-full py-2 bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs rounded-lg transition-all shadow shadow-teal-500/10 cursor-pointer uppercase font-mono"
        >
          Commit Settings State
        </button>
      </form>
    </div>
  );
}
