import React, { useState, useEffect } from 'react';
import { Language } from '../types';

interface VoiceInterfaceScreenProps {
  language: Language;
  onTriggerToast: (msg: string, type?: 'success' | 'warning' | 'error' | 'info') => void;
}

export default function VoiceInterfaceScreen({
  language,
  onTriggerToast
}: VoiceInterfaceScreenProps) {
  const [isListening, setIsListening] = useState(false);
  const [chosenLocale, setChosenLocale] = useState<'kn' | 'en'>('en');
  const [transcript, setTranscript] = useState<string>('');
  
  const [actionsTriggered, setActionsTriggered] = useState<any[]>([
    { time: '10:00 AM', cmd: 'Search files for Ramesh Gowda', status: 'Completed', result: 'Dossier retrieved' },
    { time: '11:12 AM', cmd: 'Locate black Innova vehicle', status: 'Active', result: 'Scanning ANPR Sector 3' }
  ]);

  const [bars, setBars] = useState<number[]>([10, 20, 15, 30, 25, 40, 35, 20, 15, 10]);

  // Audio wave animation
  useEffect(() => {
    let interval: any;
    if (isListening) {
      interval = setInterval(() => {
        setBars(Array.from({ length: 14 }, () => Math.floor(Math.random() * 50) + 10));
      }, 150);
    } else {
      setBars([10, 15, 10, 15, 10, 15, 10, 15, 10, 15, 10, 15, 10, 15]);
    }
    return () => clearInterval(interval);
  }, [isListening]);

  // Synchronize listening state with global voice status
  useEffect(() => {
    const handleVoiceStatus = (e: any) => {
      setIsListening(!!e.detail?.isListening);
    };
    window.addEventListener('global-voice-status', handleVoiceStatus);
    setIsListening(!!(window as any).isGlobalVoiceListening);

    const handleVoiceTranscript = (e: any) => {
      const text = e.detail?.text;
      if (text) {
        setTranscript(text);
        const newAction = {
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          cmd: text,
          status: 'Triggered',
          result: language === 'kn' ? 'ನೇತ್ರ ಎಐ ಮೂಲಕ ಸಂಸ್ಕರಿಸಲಾಗಿದೆ' : 'Processed via Netra AI Voice Layer'
        };
        setActionsTriggered(prev => [newAction, ...prev]);
      }
    };
    window.addEventListener('voice-transcript-received', handleVoiceTranscript);

    return () => {
      window.removeEventListener('global-voice-status', handleVoiceStatus);
      window.removeEventListener('voice-transcript-received', handleVoiceTranscript);
    };
  }, [language]);

  const startVoiceCapture = () => {
    if ((window as any).triggerGlobalVoice) {
      (window as any).triggerGlobalVoice();
      return;
    }

    if (isListening) {
      setIsListening(false);
      return;
    }

    setIsListening(true);
    setTranscript(chosenLocale === 'en' ? 'Listening...' : 'ಕೇಳಿಸಿಕೊಳ್ಳಲಾಗುತ್ತಿದೆ...');
    onTriggerToast('Voice command stream active. Speak clearly.', 'info');

    setTimeout(() => {
      const generatedTranscript = chosenLocale === 'en'
        ? "Add black Toyota Innova KA-01-MJ-9812 to state camera hotlist triggers."
        : "ಕಪ್ಪು ಇನೋವಾ ಕಾರು KA-01-MJ-9812 ಅನ್ನು ಕ್ಯಾಮೆರಾ ಹಾಟ್‌ಲಿಸ್ಟ್‌ಗೆ ಸೇರಿಸಿ.";

      setTranscript(generatedTranscript);
      setIsListening(false);

      // Add to action logs
      const newAction = {
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        cmd: generatedTranscript,
        status: 'Triggered',
        result: chosenLocale === 'en' ? 'ANPR watchpoint activated on state camera grid' : 'ಎಎನ್‌ಪಿಆರ್ ನಿಗಾ ಸಕ್ರಿಯಗೊಳಿಸಲಾಗಿದೆ'
      };

      setActionsTriggered(prev => [newAction, ...prev]);
      onTriggerToast('Voice command matched successfully.', 'success');
    }, 4000);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Left 2 Cols: Glowing Waveform Radar Console */}
      <div className="lg:col-span-2 bg-slate-900/40 border border-slate-800 rounded-xl p-6 flex flex-col justify-between items-center min-h-[460px]">
        
        {/* Header toolbar */}
        <div className="border-b border-slate-800 pb-3 w-full flex justify-between items-center mb-4">
          <div>
            <h3 className="text-sm font-bold text-white uppercase font-mono">
              {language === 'en' ? 'BILINGUAL VOICE INTERACTION CONSOLE' : 'ಧ್ವನಿ ಸಕ್ರಿಯ ತನಿಖಾ ಕಮಾಂಡ್'}
            </h3>
            <p className="text-[10px] text-slate-500 font-mono">TACTICAL SPEECH COMMAND PROCESSOR</p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono text-slate-500">LOCALE:</span>
            <select
              value={chosenLocale}
              onChange={(e) => setChosenLocale(e.target.value as any)}
              className="bg-slate-950 border border-slate-800 rounded px-2.5 py-1 text-xs text-teal-400 font-bold"
            >
              <option value="en">English (India)</option>
              <option value="kn">ಕನ್ನಡ (Karnataka)</option>
            </select>
          </div>
        </div>

        {/* Waves Animation Container */}
        <div className="flex-1 flex flex-col items-center justify-center space-y-8 my-8">
          <div className="flex items-center justify-center gap-1.5 h-20">
            {bars.map((height, idx) => (
              <div
                key={idx}
                className="w-1.5 bg-teal-400 rounded-full transition-all duration-150"
                style={{ height: `${height}px` }}
              ></div>
            ))}
          </div>

          {/* Glowing central button */}
          <button
            onClick={startVoiceCapture}
            className={`w-20 h-20 rounded-full flex items-center justify-center border transition-all duration-300 relative group cursor-pointer ${
              isListening
                ? 'bg-red-500/10 border-red-500 text-red-400 shadow-lg shadow-red-500/20'
                : 'bg-teal-500/10 border-teal-500 hover:bg-teal-500/20 text-teal-400 hover:scale-105'
            }`}
          >
            {isListening && (
              <span className="absolute inset-0 rounded-full border border-red-500 animate-ping opacity-60"></span>
            )}
            <span className="material-symbols-outlined text-4xl">
              {isListening ? 'stop' : 'mic'}
            </span>
          </button>

          {/* Realtime Transcript readout */}
          <div className="w-full max-w-md bg-slate-950/80 p-4 rounded-xl border border-slate-900 text-center text-xs">
            <span className="text-[8px] font-mono text-slate-500 uppercase block mb-1">LIVE TRANSCRIPT OUTPUT</span>
            <p className={`font-medium ${transcript ? 'text-teal-400' : 'text-slate-600 italic'}`}>
              {transcript || (chosenLocale === 'en' ? 'Click Mic icon and dictate speech orders...' : 'ಮೈಕ್ ಕ್ಲಿಕ್ ಮಾಡಿ ಧ್ವನಿ ಆದೇಶ ನೀಡಿ...')}
            </p>
          </div>
        </div>

        <div className="w-full text-center border-t border-slate-800 pt-3 text-[10px] font-mono text-slate-500 uppercase">
          KSP NLP SPEECH CLOUD GATEWAY • SECURE ENCRYPTION
        </div>
      </div>

      {/* Right Col: Voice Actions Dispatch logs */}
      <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-5 space-y-4">
        <div className="border-b border-slate-800 pb-2">
          <span className="text-[9px] font-mono text-slate-500 uppercase font-bold">ACTION DISPATCH LEDGER</span>
          <h3 className="text-xs font-bold text-white mt-0.5">Executed System Commands</h3>
        </div>

        <div className="space-y-3 max-h-[360px] overflow-y-auto pr-1">
          {actionsTriggered.map((act, idx) => (
            <div key={idx} className="bg-slate-950 p-3 rounded-lg border border-slate-900 text-[11px] font-sans space-y-2">
              <div className="flex justify-between items-center text-[9px] font-mono border-b border-slate-900 pb-1">
                <span className="text-slate-500">{act.time}</span>
                <span className={`px-1 rounded text-[8px] font-bold ${
                  act.status === 'Completed' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-amber-500/10 text-amber-400'
                }`}>{act.status}</span>
              </div>
              <div>
                <span className="text-slate-400 text-[10px] font-mono">COMMAND DETECTED:</span>
                <p className="text-white font-bold leading-normal">{act.cmd}</p>
              </div>
              <div className="pt-1.5 border-t border-slate-900/60">
                <span className="text-slate-500 text-[9px]">DISPATCH RESOLUTION:</span>
                <p className="text-teal-400 font-bold mt-0.5">{act.result}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
