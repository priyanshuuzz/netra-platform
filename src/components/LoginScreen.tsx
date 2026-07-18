import React, { useState } from 'react';
import { translations } from '../translations';
import { Language } from '../types';
import { ROLES } from '../data/mockData';

interface LoginScreenProps {
  language: Language;
  onLoginSuccess: (role: string) => void;
}

export default function LoginScreen({ language, onLoginSuccess }: LoginScreenProps) {
  const t = translations[language];
  const [kgid, setKgid] = useState('KSP-90812');
  const [password, setPassword] = useState('********');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState<'credentials' | 'otp'>('credentials');
  const [selectedRole, setSelectedRole] = useState('Investigator');
  const [error, setError] = useState('');

  const handleCredentialsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!kgid || !password) {
      setError('Please fill in KGID and Password.');
      return;
    }
    setError('');
    // Simulate routing to MFA step
    setStep('otp');
  };

  const handleOtpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (otp !== '1234' && otp !== '') {
      setError('Invalid MFA Verification Code. (Try default empty or 1234)');
      return;
    }
    setError('');
    onLoginSuccess(selectedRole);
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-4 relative overflow-hidden select-none">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-teal-500/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl p-6 relative z-10 space-y-6">
        {/* State Logo Placeholder & Header */}
        <div className="text-center space-y-2">
          <div className="mx-auto w-12 h-12 bg-teal-500/15 border border-teal-500/30 rounded-xl flex items-center justify-center text-teal-400">
            <span className="material-symbols-outlined text-3xl animate-pulse">shield</span>
          </div>
          <div>
            <h2 className="text-xl font-bold text-white tracking-tight font-sans uppercase">
              NETRA — {language === 'en' ? 'COMMAND LOGIN' : 'ನೇತ್ರ ಪ್ರವೇಶ'}
            </h2>
            <p className="text-[10px] font-mono text-slate-400 uppercase tracking-widest mt-1">
              Karnataka State Police Intelligence Core
            </p>
          </div>
        </div>

        {step === 'credentials' ? (
          <form onSubmit={handleCredentialsSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label className="block text-[10px] font-mono uppercase text-slate-400 tracking-wider">
                {language === 'en' ? 'KGID / SERVICE NUMBER' : 'ಕೆ.ಜಿ.ಐ.ಡಿ ಸಂಖ್ಯೆ'}
              </label>
              <div className="flex items-center bg-slate-950 border border-slate-800 focus-within:border-teal-500 rounded-lg px-3 py-2 transition-all">
                <span className="material-symbols-outlined text-slate-500 text-sm mr-2">badge</span>
                <input
                  type="text"
                  required
                  value={kgid}
                  onChange={(e) => setKgid(e.target.value)}
                  className="bg-transparent text-xs text-white placeholder-slate-600 outline-none w-full"
                  placeholder="e.g. KSP-90812"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block text-[10px] font-mono uppercase text-slate-400 tracking-wider">
                {language === 'en' ? 'PASSWORD' : 'ಗುಪ್ತಪದ'}
              </label>
              <div className="flex items-center bg-slate-950 border border-slate-800 focus-within:border-teal-500 rounded-lg px-3 py-2 transition-all">
                <span className="material-symbols-outlined text-slate-500 text-sm mr-2">lock</span>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="bg-transparent text-xs text-white placeholder-slate-600 outline-none w-full"
                  placeholder="••••••••"
                />
              </div>
            </div>

            {/* Role Selection Picker Strip */}
            <div className="space-y-2 pt-1">
              <label className="block text-[10px] font-mono uppercase text-slate-400 tracking-wider">
                {language === 'en' ? 'PICK OPERATIONAL ASSIGNED ROLE' : 'ಕಾರ್ಯಾಚರಣೆ ಪಾತ್ರ ಆಯ್ಕೆಮಾಡಿ'}
              </label>
              <div className="grid grid-cols-2 gap-2 max-h-[140px] overflow-y-auto bg-slate-950 p-2.5 rounded-lg border border-slate-800 pr-1">
                {ROLES.map((role) => {
                  const isSelected = selectedRole === role;
                  return (
                    <button
                      key={role}
                      type="button"
                      onClick={() => setSelectedRole(role)}
                      className={`px-3 py-2 text-[10px] rounded border text-left font-mono font-bold transition-all truncate flex items-center justify-between cursor-pointer ${
                        isSelected
                          ? 'bg-teal-500/15 border-teal-500 text-teal-300'
                          : 'bg-slate-900/50 border-slate-800 text-slate-500 hover:text-slate-300'
                      }`}
                    >
                      <span>{role}</span>
                      {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse"></span>}
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 bg-teal-500 hover:bg-teal-400 text-slate-950 font-sans font-bold rounded-lg text-xs transition-all shadow-lg shadow-teal-500/10 cursor-pointer"
            >
              {language === 'en' ? 'AUTHENTICATE CREDS' : 'ರುಜುವಾತುಗಳನ್ನು ಪರಿಶೀಲಿಸಿ'}
            </button>
          </form>
        ) : (
          <form onSubmit={handleOtpSubmit} className="space-y-4">
            <div className="space-y-2 text-center">
              <div className="p-3 bg-teal-500/10 border border-teal-500/30 rounded-lg text-xs text-teal-300 font-mono inline-block">
                SMS OTP DISPATCHED TO REGISTERED DEV+91-XXXXX-9011
              </div>
              <p className="text-[11px] text-slate-400">
                {language === 'en' ? 'Enter the 4-digit MFA verification code to confirm command privileges.' : 'ಕಮಾಂಡ್ ಸೌಲಭ್ಯ ಖಚಿತಪಡಿಸಲು ೪-ಅಂಕಿಯ ಕೋಡ್ ನಮೂದಿಸಿ.'}
              </p>
            </div>

            <div className="space-y-1.5">
              <label className="block text-[10px] font-mono uppercase text-slate-400 tracking-wider text-center">
                MFA OTP CODE
              </label>
              <input
                type="text"
                required
                maxLength={4}
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                className="bg-slate-950 border border-slate-800 focus:border-teal-500 rounded-lg px-4 py-3 text-center text-lg font-mono text-white tracking-[12px] w-full outline-none"
                placeholder="1234"
              />
            </div>

            {error && (
              <p className="text-[10px] text-red-400 font-mono text-center">
                ⚠ {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full py-2.5 bg-teal-500 hover:bg-teal-400 text-slate-950 font-sans font-bold rounded-lg text-xs transition-all cursor-pointer"
            >
              {language === 'en' ? 'SECURE AUTHORIZE ENTRY' : 'ಸುರಕ್ಷಿತ ಪ್ರವೇಶ ದೃಢೀಕರಿಸಿ'}
            </button>

            <button
              type="button"
              onClick={() => setStep('credentials')}
              className="w-full text-center text-slate-400 hover:text-white text-[10px] font-mono block underline"
            >
              ← GO BACK TO CREDENTIALS
            </button>
          </form>
        )}
      </div>

      {/* Footer disclaimer */}
      <footer className="mt-8 text-center space-y-1 text-slate-500 font-mono text-[9px] z-10 max-w-sm">
        <p className="text-red-400 font-bold tracking-widest uppercase">
          ⚠ LAW ENFORCEMENT OFFICIAL USE ONLY
        </p>
        <p className="leading-relaxed">
          Access to NETRA is strictly monitored under the Karnataka Police Act 1963. unauthorized attempts will be flagged automatically and prosecutable immediately.
        </p>
      </footer>
    </div>
  );
}
