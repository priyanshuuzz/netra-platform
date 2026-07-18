import React, { useState, useMemo } from 'react';
import { Language } from '../types';
import { MOCK_AUDIT_LOGS, MOCK_EMPLOYEES, MOCK_RANKS, MOCK_DESIGNATIONS } from '../data/mockData';
import { DataTable } from './SharedComponents';

interface GovernanceAuditScreenProps {
  language: Language;
  onTriggerToast: (msg: string, type?: 'success' | 'warning' | 'error' | 'info') => void;
}

export default function GovernanceAuditScreen({
  language,
  onTriggerToast
}: GovernanceAuditScreenProps) {
  const [selectedRole, setSelectedRole] = useState('ALL');
  const [isValidatingLedger, setIsValidatingLedger] = useState(false);
  const [validationOutput, setValidationOutput] = useState<string | null>(null);

  // Filter audit logs
  const filteredLogs = useMemo(() => {
    return MOCK_AUDIT_LOGS.filter(log => {
      if (selectedRole === 'ALL') return true;
      return log.role === selectedRole;
    });
  }, [selectedRole]);

  const handleValidateLedger = () => {
    setIsValidatingLedger(true);
    setValidationOutput(null);
    onTriggerToast('Initiating SHA-256 ledger block validation...', 'info');

    setTimeout(() => {
      setIsValidatingLedger(false);
      setValidationOutput('LEDGER HASH MATRIX: SECURE • COMPLETE INTEGRITY CONFIRMED (100% VERIFIED)');
      onTriggerToast('Cryptographic validation complete. All logs verified tamper-free.', 'success');
    }, 2800);
  };

  const columns = [
    { header: language === 'en' ? 'TIMESTAMP' : 'ಸಮಯ ಮುದ್ರೆ', accessor: (item: any) => <span className="font-mono">{item.timestamp}</span> },
    { 
      header: language === 'en' ? 'OFFICER / KGID' : 'ಅಧಿಕಾರಿ ವಿವರಗಳು', 
      accessor: (item: any) => {
        const match = item.user.match(/KGID\d+/);
        const kgid = match ? match[0] : null;
        const employee = kgid ? MOCK_EMPLOYEES.find(e => e.KGID === kgid) : null;
        
        if (employee) {
          const rank = MOCK_RANKS.find(r => r.RankID === employee.RankID)?.RankName || 'Officer';
          const designation = MOCK_DESIGNATIONS.find(d => d.DesignationID === employee.DesignationID)?.DesignationName || 'KSP';
          return (
            <div className="flex flex-col">
              <span className="font-bold text-slate-100">{rank} {employee.FirstName}</span>
              <span className="text-[10px] text-slate-500 font-mono">{employee.KGID} • {designation}</span>
            </div>
          );
        }
        return <span className="text-slate-100 font-medium">{item.user}</span>;
      } 
    },
    { header: language === 'en' ? 'ROLE' : 'ಹುದ್ದೆ', accessor: (item: any) => <span className="font-mono font-bold text-teal-400">{item.role}</span> },
    { header: language === 'en' ? 'QUERY TYPE' : 'ವಿಚಾರಣೆ ಮಾದರಿ', accessor: (item: any) => item.queryType },
    { header: language === 'en' ? 'RECORDS' : 'ದಾಖಲೆಗಳು', accessor: (item: any) => <span className="font-mono">{item.recordsTouched}</span> },
    { header: language === 'en' ? 'STATUS' : 'ಸ್ಥಿತಿ', accessor: (item: any) => <span className={`font-mono font-bold ${item.status === 'SUCCESS' ? 'text-emerald-400' : item.status === 'DENIED' ? 'text-red-400' : 'text-amber-400'}`}>{item.status}</span> }
  ];

  return (
    <div className="space-y-6">
      
      {/* Top action header panel */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <h2 className="text-lg font-bold text-white uppercase font-mono tracking-wide">
            {language === 'en' ? 'GOVERNANCE AUDIT & LEDGER CORE' : 'ಮಧ್ಯಸ್ಥಿಕೆ ಮತ್ತು ಸಿಸ್ಟಮ್ ಆಡಿಟ್ ಕೇಂದ್ರ'}
          </h2>
          <p className="text-[11px] text-slate-400 mt-1">
            Tamper-proof system activity log, judicial search trail logs, and SHA-256 block validators.
          </p>
        </div>

        {/* Action button */}
        <button
          onClick={handleValidateLedger}
          disabled={isValidatingLedger}
          className="px-3.5 py-1.5 bg-teal-500 hover:bg-teal-400 text-slate-950 text-[10.5px] font-mono font-bold rounded-lg transition-all flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
        >
          <span className="material-symbols-outlined text-[14px]">shield_heart</span>
          {language === 'en' ? 'VALIDATE LEDGER CRYPTO' : 'ಕ್ರಿಪ್ಟೋಗ್ರಾಫಿಕ್ ಪರಿಶೀಲನೆ'}
        </button>
      </div>

      {/* Cryptographic validated terminal display */}
      {(isValidatingLedger || validationOutput) && (
        <div className="bg-slate-950 border border-slate-900 rounded-xl p-4 font-mono text-xs space-y-2.5 animate-slideDown">
          <div className="flex justify-between items-center border-b border-slate-900 pb-1.5">
            <span className="text-teal-400 font-bold">CRYPTO LEDGER VALIDATION PROCESSOR</span>
            <span className="text-[9px] text-slate-500">GCP SECURE NODE #098</span>
          </div>
          {isValidatingLedger ? (
            <div className="space-y-1.5 text-slate-400">
              <p className="animate-pulse">🔄 Reading ledger file blocks 0x90812 through 0x911A9...</p>
              <p className="text-[10px] text-slate-500">Running checksum evaluations under Karnataka Police Act rules...</p>
            </div>
          ) : (
            <p className="text-emerald-400 font-bold">✔ {validationOutput}</p>
          )}
        </div>
      )}

      {/* Main logs display table */}
      <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-5 space-y-4">
        
        {/* Table controls */}
        <div className="flex justify-between items-center border-b border-slate-800 pb-3 flex-wrap gap-3">
          <span className="text-[10px] font-mono text-slate-500 uppercase font-bold">SYSTEM ACTIVITY TRIAL</span>
          
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono text-slate-500 uppercase">ROLE FILTER:</span>
            <select
              value={selectedRole}
              onChange={(e) => setSelectedRole(e.target.value)}
              className="bg-slate-950 border border-slate-800 rounded px-2.5 py-1 text-xs text-teal-400 font-bold"
            >
              <option value="ALL">ALL ROLES</option>
              <option value="Investigator">Investigator</option>
              <option value="Supervisor">Supervisor</option>
              <option value="Analyst">Analyst</option>
            </select>
          </div>
        </div>

        {/* Data list */}
        <div className="overflow-x-auto text-xs">
          <DataTable
            columns={columns}
            data={filteredLogs}
          />
        </div>
      </div>
    </div>
  );
}
