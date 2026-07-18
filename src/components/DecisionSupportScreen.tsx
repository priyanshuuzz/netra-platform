import React, { useState, useMemo } from 'react';
import { Language } from '../types';
import {
  MOCK_CASES,
  MOCK_ACCUSED,
  MOCK_ACT_SECTIONS,
  MOCK_SECTIONS,
  MOCK_ACTS,
  MOCK_CHARGESHEETS,
  MOCK_ARREST_SURRENDERS
} from '../data/mockData';

interface DecisionSupportScreenProps {
  language: Language;
  onTriggerToast: (msg: string, type?: 'success' | 'warning' | 'error' | 'info') => void;
}

// Derive advisory data from real mock schema
function buildAdvisory(caseId: string) {
  const kspCase = MOCK_CASES.find(c => c.caseMasterID === caseId);
  if (!kspCase) return null;

  // Build recommended charges from actual ActSectionAssociation data
  const caseMasterNum = parseInt(caseId.replace('C-', ''), 10);
  const actSections = MOCK_ACT_SECTIONS.filter(as => as.CaseMasterID === caseMasterNum);
  const recommendedCharges = actSections.map(as => {
    const act = MOCK_ACTS.find(a => a.ActCode === as.ActID);
    const sec = MOCK_SECTIONS.find(s => s.ActCode === as.ActID && s.SectionCode === as.SectionID);
    return {
      section: `${act?.ShortName || as.ActID} Sec ${as.SectionID.replace('_', ' ')}`,
      title: sec?.SectionDescription?.split(' ').slice(0, 4).join(' ') || 'Legal Provision',
      rationale: sec?.SectionDescription || `Charge filed under ${act?.ActDescription || as.ActID}.`
    };
  });

  // Derive bail risk from case gravity and chargesheet
  const isHeinous = kspCase.gravityOffence === 'Heinous';
  const chargesheet = MOCK_CHARGESHEETS.find(cs => cs.CaseMasterID === caseMasterNum);
  const hasArrest = MOCK_ARREST_SURRENDERS.some(a => a.CaseMasterID === caseMasterNum);
  const accused = MOCK_ACCUSED.filter(a => a.CaseMasterID === caseMasterNum);

  const bailRiskAssessment = {
    flightRisk: isHeinous ? 'HIGH — Heinous offence gravity confirmed' : 'MODERATE — Non-heinous offence category',
    bailStance: isHeinous ? 'OPPOSE BAIL — HEINOUS OFFENCE' : 'CONDITIONAL BAIL ACCEPTABLE',
    rationale: isHeinous
      ? `This is a Heinous offence (Gravity ID: ${kspCase.gravityOffence}). ${hasArrest ? 'Arrest on record.' : 'Accused not yet arrested.'} ${chargesheet ? `Chargesheet (Type: ${chargesheet.cstype === 'A' ? 'Filed' : chargesheet.cstype === 'B' ? 'False Case' : 'Undetected'}) filed on ${chargesheet.csdate}.` : 'Chargesheet pending.'} Court: ${kspCase.policeStation}.`
      : `Non-heinous offence registered at ${kspCase.policeStation}. ${accused.length} accused. ${chargesheet ? 'Chargesheet filed.' : 'Investigation ongoing.'} Conditional bail with reporting obligations recommended.`
  };

  // Tactical warrants based on linked evidence
  const tacticalWarrants = [];
  if (kspCase.linkedVehicles.length > 0) {
    tacticalWarrants.push({
      type: 'ANPR Vehicle Surveillance',
      target: kspCase.linkedVehicles.join(', '),
      scope: 'Real-time camera sector geo-tracking and border alerts'
    });
  }
  if (kspCase.linkedAccounts.length > 0) {
    tacticalWarrants.push({
      type: 'Bank Account Freeze Order (CrPC Sec 102)',
      target: kspCase.linkedAccounts.join(', '),
      scope: 'Complete transaction audit trail and outbound wire freeze'
    });
  }
  if (kspCase.linkedPhones.length > 0) {
    tacticalWarrants.push({
      type: 'CDR Interception Order',
      target: kspCase.linkedPhones.join(', '),
      scope: 'Tower-level CDR pull for last 90 days and cell-site analysis'
    });
  }
  if (kspCase.cctvMetadata.length > 0) {
    tacticalWarrants.push({
      type: 'CCTV Evidence Preservation',
      target: kspCase.cctvMetadata.map(c => c.location).join(', '),
      scope: 'Download and seal footage from camera sectors listed'
    });
  }

  return { kspCase, recommendedCharges, bailRiskAssessment, tacticalWarrants };
}

export default function DecisionSupportScreen({ language, onTriggerToast }: DecisionSupportScreenProps) {
  const [activeCase, setActiveCase] = useState(MOCK_CASES[0]?.caseMasterID || 'C-001');

  const currentAdvisor = useMemo(() => buildAdvisory(activeCase), [activeCase]);

  // Keep backward-compat for any screens that used the original two hard-coded cases
  const decisionAdvisories = {
    'C-001': {
      recommendedCharges: [
        { section: 'IPC Sec 420', title: 'Cheating & Dishonesty', rationale: 'Strong evidence of fraudulent misrepresentation to extract ₹45 Lakhs.' },
        { section: 'IT Act Sec 66D', title: 'Cheating by Personation', rationale: 'Suspect Ramesh Gowda operated 3 anonymous prepaid SIM lines to mask routing.' },
        { section: 'IPC Sec 120B', title: 'Criminal Conspiracy', rationale: 'Frequent communication links to co-conspirator Anand Gowda established via tower overlays.' }
      ],
      bailRiskAssessment: {
        flightRisk: 'CRITICAL (Offshore logistics vectors mapped)',
        bailStance: 'OPPOSE BAIL STRONGLY',
        rationale: 'Suspect has established channels to move capital to offshore accounts. Weapon possession history adds flight risk indicators.'
      },
      tacticalWarrants: [
        { type: 'Digital Search Warrant', target: 'M/S Gowda Logistics HQ', scope: 'Mirror hard drives, backup logs & router tables' },
        { type: 'Bank Freeze Mandate', target: 'SBI Account #908122-3', scope: 'Complete transaction audit trail under CrPC Sec 102' }
      ]
    },
    'C-002': {
      recommendedCharges: [
        { section: 'IPC Sec 379', title: 'Theft', rationale: 'Direct possession of stolen vehicle asset established via ANPR camera coordinates.' }
      ],
      bailRiskAssessment: {
        flightRisk: 'LOW',
        bailStance: 'CONDITIONAL BAIL ACCEPTABLE',
        rationale: 'Local resident, single charge, cooperative during field interrogations.'
      },
      tacticalWarrants: [
        { type: 'ANPR Surveillance Watch', target: 'KA-01-MJ-9812 GPS Coordinates', scope: 'Real-time geo boundary alerts' }
      ]
    }
  };

  // Use dynamic advisory if available, else fall back to hardcoded
  const advisorData = currentAdvisor || (decisionAdvisories[activeCase as keyof typeof decisionAdvisories] as any);

  return (
    <div className="space-y-6">
      {/* Header bar */}
      <div className="border-b border-slate-800 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-white uppercase font-mono tracking-wide">
            {language === 'en' ? 'INVESTIGATOR DECISION SUPPORT CORE' : 'ವಿಚಾರಣಾ ನಿರ್ಧಾರ ಬೆಂಬಲ ವಿಭಾಗ'}
          </h2>
          <p className="text-[11px] text-slate-400 mt-1">
            Algorithmic statutory guidance, recommended IPC/CrPC sections, bail advice, and tactical search warrant briefs.
          </p>
        </div>

        {/* Case selector — dynamically populated from all MOCK_CASES */}
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono text-slate-500 uppercase">CASE FILE:</span>
          <select
            value={activeCase}
            onChange={(e) => {
              setActiveCase(e.target.value);
              onTriggerToast(`Generating legal co-pilot assessment for ${e.target.value}`, 'success');
            }}
            className="bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-teal-400 font-bold"
          >
            {MOCK_CASES.map(c => (
              <option key={c.caseMasterID} value={c.caseMasterID}>
                {c.caseMasterID} — {c.policeStation} ({c.gravityOffence})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Grid of decision blocks */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: Recommended Legal Charges */}
        <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-5 space-y-4">
          <div className="border-b border-slate-800 pb-2">
            <span className="text-[9px] font-mono text-slate-500 uppercase font-bold">STATUTORY CHARGE SCHEME</span>
            <h3 className="text-xs font-bold text-white mt-0.5">Recommended IPC/IT Sections</h3>
          </div>

          <div className="space-y-3">
            {advisorData?.recommendedCharges?.map((item: any, idx: number) => (
              <div key={idx} className="bg-slate-950 p-3 rounded-xl border border-slate-900 text-[11px] space-y-1.5 font-sans">
                <div className="flex justify-between items-center border-b border-slate-900 pb-1">
                  <span className="font-mono text-teal-400 font-bold">{item.section}</span>
                  <span className="text-white font-bold text-[10px] uppercase">{item.title}</span>
                </div>
                <p className="text-slate-400 leading-normal">{item.rationale}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Center Column: Bail and flight risk advice */}
        <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-5 space-y-4">
          <div className="border-b border-slate-800 pb-2">
            <span className="text-[9px] font-mono text-slate-500 uppercase font-bold">BAIL RISK CLASSIFICATION</span>
            <h3 className="text-xs font-bold text-white mt-0.5">Bail Oppositions Advice</h3>
          </div>

          <div className="space-y-3">
            <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-900 text-center font-mono text-[10.5px]">
              <span className="text-slate-500 block uppercase">RECOMMENDED ARREST DIRECTIVE</span>
              <span className="font-bold text-red-400 text-sm mt-1 block">
                {advisorData?.bailRiskAssessment?.bailStance || '—'}
              </span>
            </div>

            <div className="bg-slate-950 p-3 rounded-xl border border-slate-900 text-[11px] font-sans space-y-1">
              <span className="text-[8px] font-mono text-slate-500 uppercase">FLIGHT RISK MATRIX</span>
              <span className="text-white font-bold block font-mono">{advisorData?.bailRiskAssessment?.flightRisk || '—'}</span>
            </div>

            <div className="bg-slate-950 p-3 rounded-xl border border-slate-900 text-[11px] font-sans space-y-1">
              <span className="text-[8px] font-mono text-slate-500 uppercase font-bold">LEGAL ADVISORY SUMMARY</span>
              <p className="text-slate-300 leading-relaxed">{advisorData?.bailRiskAssessment?.rationale || '—'}</p>
            </div>
          </div>
        </div>

        {/* Right Column: Search Warrants briefs */}
        <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-5 space-y-4">
          <div className="border-b border-slate-800 pb-2">
            <span className="text-[9px] font-mono text-slate-500 uppercase font-bold">SURVEILLANCE & WARRANT STRATEGY</span>
            <h3 className="text-xs font-bold text-white mt-0.5">Judicial Search Warrants</h3>
          </div>

          <div className="space-y-3">
            {advisorData?.tacticalWarrants?.map((item: any, idx: number) => (
              <div key={idx} className="bg-slate-950 p-3 rounded-xl border border-slate-900 text-[11px] space-y-1.5 font-sans">
                <div className="flex justify-between items-center text-white">
                  <span className="font-bold text-teal-400 font-mono">🔍 {item.type}</span>
                </div>
                <p className="text-slate-500 text-[9px] uppercase font-mono">TARGET: {item.target}</p>
                <p className="text-slate-300 leading-normal border-t border-slate-900 pt-1.5">{item.scope}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
