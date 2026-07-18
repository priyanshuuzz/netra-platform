import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import LoginScreen from './components/LoginScreen';
import DashboardOverview from './components/DashboardOverview';
import NetworkGraphScreen from './components/NetworkGraphScreen';
import FinancialTrail from './components/FinancialTrail';
import AIChatScreen from './components/AIChatScreen';
import CrimeAnalyticsScreen from './components/CrimeAnalyticsScreen';
import MapHotspotScreen from './components/MapHotspotScreen';
import SociologicalInsightsScreen from './components/SociologicalInsightsScreen';
import OffenderRiskScreen from './components/OffenderRiskScreen';
import InvestigationTimelineScreen from './components/InvestigationTimelineScreen';
import CaseDetailsScreen from './components/CaseDetailsScreen';
import DecisionSupportScreen from './components/DecisionSupportScreen';
import VoiceInterfaceScreen from './components/VoiceInterfaceScreen';
import AlertsScreen from './components/AlertsScreen';
import GovernanceAuditScreen from './components/GovernanceAuditScreen';
import ReportsScreen from './components/ReportsScreen';
import StateCommandScreen from './components/StateCommandScreen';
import SettingsScreen from './components/SettingsScreen';
import GlobalVoiceController from './components/GlobalVoiceController';
import { Toast } from './components/SharedComponents';
import { Alert, InvestigativeNode, NodeLink, Transaction, Language } from './types';
import { generatePDFReport } from './utils/pdfGenerator';
import {
  MOCK_CASE_MASTERS,
  MOCK_ACCUSED,
  MOCK_VICTIMS,
  MOCK_COMPLAINANTS,
  MOCK_EMPLOYEES,
  MOCK_ARREST_SURRENDERS,
  MOCK_RANKS,
  MOCK_DESIGNATIONS,
  MOCK_OCCUPATION_MASTERS,
  getInitialNodes,
  getInitialLinks
} from './data/mockData';

const INITIAL_NODES: InvestigativeNode[] = getInitialNodes();

const INITIAL_LINKS: NodeLink[] = getInitialLinks();

const INITIAL_TRANSACTIONS: Transaction[] = [
  {
    id: 't1',
    sourceAccount: 'SBI-908122-3',
    sourceName: 'Ramesh Gowda',
    targetAccount: 'HDFC-440122-9',
    targetName: 'Anand Kumar',
    amount: 4500000,
    date: '2026-05-15',
    riskRating: 'high',
    flagReason: 'Rapid transfer associated with cyber extortion case 144013001202600001'
  },
  {
    id: 't2',
    sourceAccount: 'HDFC-440122-9',
    sourceName: 'Anand Kumar',
    targetAccount: 'Swiss Sanctuary Escrow',
    targetName: 'Out-of-state Holding',
    amount: 2500000,
    date: '2026-05-16',
    riskRating: 'medium',
    flagReason: 'Offshore wire integration of extortion assets'
  }
];

const INITIAL_ALERTS: Alert[] = [
  {
    id: 'a1',
    timestamp: '14:10:22',
    level: 'warning',
    messageEn: 'ANPR hit on suspicious vehicle KA-01-MJ-9812 associated with Koramangala cyber extortion.',
    messageKn: 'ಕೊರಮಂಗಲ ಸೈಬರ್ ಪ್ರಕರಣಕ್ಕೆ ಸಂಬಂಧಿಸಿದ ಅನುಮಾನಾಸ್ಪದ ವಾಹನ KA-01-MJ-9812 ಪತ್ತೆಯಾಗಿದೆ.',
    category: 'anpr'
  },
  {
    id: 'a2',
    timestamp: '11:24:05',
    level: 'critical',
    messageEn: 'Outflow alert: Rs 45,00,000 flagged in SBI account associated with suspect Ramesh Gowda.',
    messageKn: 'ಶಂಕಿತ ರಮೇಶ್ ಗೌಡ ಅವರಿಗೆ ಸೇರಿದ ಎಸ್‌ಬಿಐ ಖಾತೆಯಲ್ಲಿ ₹45 ಲಕ್ಷ ಹೊರಹರಿವಿನ ಎಚ್ಚರಿಕೆ ದಾಖಲಾಗಿದೆ.',
    category: 'financial'
  },
  {
    id: 'a3',
    timestamp: '09:12:15',
    level: 'info',
    messageEn: 'System sync completed. Karnataka State Police secure database link active.',
    messageKn: 'ಕರ್ನಾಟಕ ರಾಜ್ಯ ಪೊಲೀಸ್ ಸುರಕ್ಷಿತ ದತ್ತಸಂಚಯ ಸಂಪರ್ಕ ಸಕ್ರಿಯವಾಗಿದೆ.',
    category: 'general'
  }
];

export default function App() {
  const [userRole, setUserRole] = useState<string | null>(null);
  const [currentTab, setCurrentTab] = useState<string>('dashboard');
  const [language, setLanguage] = useState<Language>('en');
  const [selectedCaseId, setSelectedCaseId] = useState<string>('C-001');
  const [selectedOffenderId, setSelectedOffenderId] = useState<string>('CCTNS-KA-847291');
  const [voiceRecognitionBackend, setVoiceRecognitionBackend] = useState<'native' | 'llm'>('native');

  // Case state database
  const [nodes, setNodes] = useState<InvestigativeNode[]>(INITIAL_NODES);
  const [links, setLinks] = useState<NodeLink[]>(INITIAL_LINKS);
  const [transactions, setTransactions] = useState<Transaction[]>(INITIAL_TRANSACTIONS);
  const [alerts, setAlerts] = useState<Alert[]>(INITIAL_ALERTS);

  // Active Toast list state
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'warning' | 'error' | 'info' } | null>(null);

  // Pre-filled forms via Tier 2 Voice commands
  const [voiceCaseFormData, setVoiceCaseFormData] = useState<any | null>(null);
  const [voiceAlertFormData, setVoiceAlertFormData] = useState<any | null>(null);

  // Listen to voice custom form triggers
  useEffect(() => {
    const handleOpenCaseForm = (e: any) => {
      setVoiceCaseFormData(e.detail);
    };
    const handleOpenAlertForm = (e: any) => {
      setVoiceAlertFormData(e.detail);
    };

    window.addEventListener('open-voice-add-case-form', handleOpenCaseForm);
    window.addEventListener('open-voice-add-alert-form', handleOpenAlertForm);

    return () => {
      window.removeEventListener('open-voice-add-case-form', handleOpenCaseForm);
      window.removeEventListener('open-voice-add-alert-form', handleOpenAlertForm);
    };
  }, []);

  const handleTriggerToast = (message: string, type: 'success' | 'warning' | 'error' | 'info' = 'success') => {
    setToast({ message, type });
  };

  const handleLogout = () => {
    setUserRole(null);
    setCurrentTab('dashboard');
    handleTriggerToast('Secure session logged out.', 'info');
  };

  const handleAddAlert = (newAlert: Alert) => {
    setAlerts((prev) => [newAlert, ...prev]);
  };

  const handleAddNode = (newNode: InvestigativeNode) => {
    setNodes((prev) => [...prev, newNode]);
  };

  const handleAddLink = (newLink: NodeLink) => {
    setLinks((prev) => [...prev, newLink]);
  };

  const handleDownloadPDF = () => {
    try {
      generatePDFReport({
        tab: currentTab,
        language,
        nodes,
        links,
        transactions,
        alerts,
        selectedCaseId,
        userRole: userRole || 'Operator'
      });
      handleTriggerToast(
        language === 'en' 
          ? `Standardized PDF report generated successfully for ${currentTab.toUpperCase()}.` 
          : `ಪಿಡಿಎಫ್ ವರದಿಯನ್ನು ಯಶಸ್ವಿಯಾಗಿ ಡೌನ್‌ಲೋಡ್ ಮಾಡಲಾಗಿದೆ.`, 
        'success'
      );
    } catch (error) {
      console.error('PDF Generation failed:', error);
      handleTriggerToast('Failed to compile PDF report.', 'error');
    }
  };

  const handleImportDossier = (extractedData: {
    nodes: any[];
    links: any[];
    transactions: any[];
  }) => {
    setNodes((prev) => {
      const merged = [...prev];
      extractedData.nodes.forEach((node) => {
        if (!merged.some((existing) => existing.id === node.id)) {
          merged.push(node);
        }
      });
      return merged;
    });

    setLinks((prev) => {
      const merged = [...prev];
      extractedData.links.forEach((link) => {
        if (!merged.some((existing) => existing.source === link.source && existing.target === link.target)) {
          merged.push(link);
        }
      });
      return merged;
    });

    setTransactions((prev) => {
      const merged = [...prev];
      extractedData.transactions.forEach((tx) => {
        if (!merged.some((existing) => existing.id === tx.id)) {
          merged.unshift(tx);
        }
      });
      return merged;
    });
  };

  // If not logged in, force Login Screen to display first
  if (!userRole) {
    return (
      <LoginScreen
        language={language}
        onLoginSuccess={(role) => {
          setUserRole(role);
          handleTriggerToast(`Authenticated as ${role} successfully.`, 'success');
        }}
      />
    );
  }

  return (
    <div 
      id="root-layout-container"
      className="flex min-h-screen bg-[#0A0E16] text-[#dae2fd] select-none"
    >
      {/* Sidebar Navigation Panel */}
      <Sidebar 
        currentTab={currentTab} 
        setCurrentTab={setCurrentTab} 
        language={language} 
        userRole={userRole}
      />

      {/* Right Core Content Console */}
      <div className="flex-1 flex flex-col min-h-screen overflow-x-hidden">
        
        {/* Sticky top operational header */}
        <Header
          language={language}
          setLanguage={setLanguage}
          userRole={userRole}
          onLogout={handleLogout}
          onSelectCase={(caseId) => {
            setSelectedCaseId(caseId);
            setCurrentTab('caseDetails');
          }}
          onTriggerToast={handleTriggerToast}
          onDownloadPDF={handleDownloadPDF}
        />

        {/* Main Tactical Workspace Component Viewport */}
        <main id="command-viewport" className="flex-1 p-6 md:p-8 space-y-6">
          {currentTab === 'dashboard' && (
            <DashboardOverview
              language={language}
              nodes={nodes}
              alerts={alerts}
              onAddAlert={handleAddAlert}
              onAddNode={handleAddNode}
              onNavigate={setCurrentTab}
              onSelectCase={(caseId) => {
                setSelectedCaseId(caseId);
                setCurrentTab('caseDetails');
                handleTriggerToast(`Focused case file: ${caseId}`, 'success');
              }}
            />
          )}

          {currentTab === 'stateCommand' && (
            <StateCommandScreen
              language={language}
              onTriggerToast={handleTriggerToast}
            />
          )}

          {currentTab === 'crimeAnalytics' && (
            <CrimeAnalyticsScreen
              language={language}
            />
          )}

          {currentTab === 'mapHotspot' && (
            <MapHotspotScreen
              language={language}
              onSelectCase={(caseId) => {
                setSelectedCaseId(caseId);
                setCurrentTab('caseDetails');
                handleTriggerToast(`Focused case file: ${caseId}`, 'success');
              }}
            />
          )}

          {currentTab === 'sociological' && (
            <SociologicalInsightsScreen
              language={language}
            />
          )}

          {currentTab === 'aiChat' && (
            <AIChatScreen
              language={language}
              onImportDossier={handleImportDossier}
              onTriggerToast={handleTriggerToast}
            />
          )}

          {currentTab === 'networkGraph' && (
            <NetworkGraphScreen
              language={language}
              nodes={nodes}
              links={links}
              onAddNode={handleAddNode}
              onAddLink={handleAddLink}
              onTriggerToast={handleTriggerToast}
            />
          )}

          {currentTab === 'financialTrail' && (
            <FinancialTrail
              language={language}
              transactions={transactions}
              onAddTransaction={(tx) => setTransactions((prev) => [tx, ...prev])}
              onDeleteTransaction={(id) => setTransactions((prev) => prev.filter((t) => t.id !== id))}
            />
          )}

          {currentTab === 'offenderRisk' && (
            <OffenderRiskScreen
              language={language}
              onTriggerToast={handleTriggerToast}
              onNavigate={setCurrentTab}
              selectedOffenderId={selectedOffenderId}
              onSelectOffender={setSelectedOffenderId}
            />
          )}

          {currentTab === 'timeline' && (
            <InvestigationTimelineScreen
              language={language}
              onTriggerToast={handleTriggerToast}
              selectedCaseId={selectedCaseId}
              onSelectCase={setSelectedCaseId}
            />
          )}

          {currentTab === 'caseDetails' && (
            <CaseDetailsScreen
              language={language}
              selectedCaseId={selectedCaseId}
              onSelectCase={setSelectedCaseId}
              onUpdateCaseStatus={(caseId, status) => {
                handleTriggerToast(`Case ${caseId} updated to status: ${status}`, 'success');
              }}
              onTriggerToast={handleTriggerToast}
            />
          )}

          {currentTab === 'decisionSupport' && (
            <DecisionSupportScreen
              language={language}
              onTriggerToast={handleTriggerToast}
            />
          )}

          {currentTab === 'voiceInteraction' && (
            <VoiceInterfaceScreen
              language={language}
              onTriggerToast={handleTriggerToast}
            />
          )}

          {currentTab === 'alertsCenter' && (
            <AlertsScreen
              language={language}
              onTriggerToast={handleTriggerToast}
            />
          )}

          {currentTab === 'governanceAudit' && (
            <GovernanceAuditScreen
              language={language}
              onTriggerToast={handleTriggerToast}
            />
          )}

          {currentTab === 'reportsMis' && (
            <ReportsScreen
              language={language}
              onTriggerToast={handleTriggerToast}
            />
          )}

          {currentTab === 'settings' && (
            <SettingsScreen
              language={language}
              onLanguageChange={setLanguage}
              onTriggerToast={handleTriggerToast}
              voiceRecognitionBackend={voiceRecognitionBackend}
              onVoiceBackendChange={setVoiceRecognitionBackend}
            />
          )}
        </main>
      </div>

      {/* Floating active toasts notifications */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

      {/* Global functional voice command layer */}
      <GlobalVoiceController
        language={language}
        setLanguage={setLanguage}
        currentTab={currentTab}
        setCurrentTab={setCurrentTab}
        selectedCaseId={selectedCaseId}
        setSelectedCaseId={setSelectedCaseId}
        selectedOffenderId={selectedOffenderId}
        setSelectedOffenderId={setSelectedOffenderId}
        onTriggerToast={handleTriggerToast}
        onDownloadPDF={() => {
          generatePDFReport({
            tab: currentTab,
            language,
            nodes,
            links,
            transactions,
            alerts,
            selectedCaseId,
            userRole: userRole || 'SP'
          });
          handleTriggerToast('Dossier intelligence report exported as PDF.', 'success');
        }}
        voiceRecognitionBackend={voiceRecognitionBackend}
      />

      {/* Voice Pre-filled Case Milestone Overlay */}
      {voiceCaseFormData && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-[99999] flex items-center justify-center p-4">
          <div className="bg-slate-900 border-2 border-teal-500 rounded-2xl w-full max-w-lg p-6 shadow-2xl relative">
            <button
              onClick={() => setVoiceCaseFormData(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white cursor-pointer"
            >
              <span className="material-symbols-outlined">close</span>
            </button>
            
            <div className="flex items-center gap-2 border-b border-slate-800 pb-3 mb-4">
              <span className="material-symbols-outlined text-teal-400 text-2xl">mic_double</span>
              <div>
                <h3 className="text-base font-bold text-white uppercase font-mono">
                  {language === 'en' ? 'Voice Intercepted Case Diary Entry' : 'ಧ್ವನಿ ತನಿಖಾ ಡೈರಿ ನಮೂದು'}
                </h3>
                <p className="text-[10px] text-teal-400 font-mono tracking-wide">REVIEW AND AUTHORIZE ENTRY</p>
              </div>
            </div>

            <div className="space-y-4 text-xs font-sans">
              <div>
                <label className="block text-[10px] font-mono text-slate-400 uppercase mb-1">Target Case ID</label>
                <select
                  value={voiceCaseFormData.caseId}
                  onChange={(e) => setVoiceCaseFormData({ ...voiceCaseFormData, caseId: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-white outline-none focus:border-teal-500"
                >
                  <option value="C-001">C-001 (Koramangala PS)</option>
                  <option value="C-002">C-002 (Indiranagar PS)</option>
                  <option value="C-003">C-003 (Devaraja PS)</option>
                  <option value="C-004">C-004 (Cyber Crime PS)</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-mono text-slate-400 uppercase mb-1">Milestone Title</label>
                <input
                  type="text"
                  value={voiceCaseFormData.title}
                  onChange={(e) => setVoiceCaseFormData({ ...voiceCaseFormData, title: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-white outline-none focus:border-teal-500 font-bold text-sm"
                  placeholder="e.g. Suspect Interview"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono text-slate-400 uppercase mb-1">Chronological Diary Facts</label>
                <textarea
                  rows={4}
                  value={voiceCaseFormData.description}
                  onChange={(e) => setVoiceCaseFormData({ ...voiceCaseFormData, description: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-white outline-none focus:border-teal-500 resize-none leading-relaxed"
                  placeholder="Facts narration..."
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-mono text-slate-400 uppercase mb-1">Investigating Officer</label>
                  <input
                    type="text"
                    value={voiceCaseFormData.officer}
                    onChange={(e) => setVoiceCaseFormData({ ...voiceCaseFormData, officer: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-white outline-none focus:border-teal-500"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-mono text-slate-400 uppercase mb-1">Legal Section Reference</label>
                  <input
                    type="text"
                    value={voiceCaseFormData.section}
                    onChange={(e) => setVoiceCaseFormData({ ...voiceCaseFormData, section: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-white outline-none focus:border-teal-500 font-mono"
                  />
                </div>
              </div>

              <div className="flex gap-3 pt-4 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setVoiceCaseFormData(null)}
                  className="flex-1 py-2 bg-slate-950 hover:bg-slate-800 border border-slate-800 rounded-lg text-slate-400 font-bold hover:text-white transition-all cursor-pointer text-center uppercase text-[10px] tracking-wider"
                >
                  Discard
                </button>
                <button
                  type="button"
                  onClick={() => {
                    window.dispatchEvent(new CustomEvent('voice-milestone-added', { detail: voiceCaseFormData }));
                    
                    handleAddAlert({
                      id: `voice_m_alert_${Date.now()}`,
                      timestamp: new Date().toLocaleTimeString(),
                      level: 'info',
                      messageEn: `Dossier Diary Updated: [${voiceCaseFormData.caseId}] New milestone "${voiceCaseFormData.title}" authorized by ${voiceCaseFormData.officer}.`,
                      messageKn: `ದಿನಚರಿ ಅಪ್‌ಡೇಟ್: [${voiceCaseFormData.caseId}] ಹೊಸ ವಿವರ "${voiceCaseFormData.title}" ದಾಖಲಾಗಿದೆ.`,
                      category: 'general'
                    });

                    handleTriggerToast(`Milestone entry committed to case ${voiceCaseFormData.caseId}`, 'success');
                    setVoiceCaseFormData(null);
                  }}
                  className="flex-1 py-2 bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold rounded-lg transition-all cursor-pointer text-center uppercase text-[10px] tracking-wider flex items-center justify-center gap-1.5 shadow shadow-teal-500/20"
                >
                  <span className="material-symbols-outlined text-sm">shield_with_heart</span>
                  Commit Entry
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Voice Pre-filled Alert Overlay */}
      {voiceAlertFormData && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-[99999] flex items-center justify-center p-4">
          <div className="bg-slate-900 border-2 border-red-500 rounded-2xl w-full max-w-lg p-6 shadow-2xl relative">
            <button
              onClick={() => setVoiceAlertFormData(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white cursor-pointer"
            >
              <span className="material-symbols-outlined">close</span>
            </button>
            
            <div className="flex items-center gap-2 border-b border-slate-800 pb-3 mb-4">
              <span className="material-symbols-outlined text-red-500 text-2xl animate-pulse">campaign</span>
              <div>
                <h3 className="text-base font-bold text-white uppercase font-mono">
                  {language === 'en' ? 'Voice Intercepted Tactical Warning' : 'ಧ್ವನಿ ಆದೇಶಿತ ತುರ್ತು ಎಚ್ಚರಿಕೆ'}
                </h3>
                <p className="text-[10px] text-red-400 font-mono tracking-wide">CONFIRM AND BROADCAST ALERT</p>
              </div>
            </div>

            <div className="space-y-4 text-xs font-sans">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-mono text-slate-400 uppercase mb-1">Alert Category</label>
                  <select
                    value={voiceAlertFormData.priority}
                    onChange={(e: any) => setVoiceAlertFormData({ ...voiceAlertFormData, priority: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-white outline-none focus:border-red-500"
                  >
                    <option value="critical">🚨 CRITICAL THREAT</option>
                    <option value="warning">⚠️ WARNING LEVEL</option>
                    <option value="info">ℹ️ GENERAL BRIEF</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-mono text-slate-400 uppercase mb-1">Alert Title / Type</label>
                  <input
                    type="text"
                    value={voiceAlertFormData.type}
                    onChange={(e) => setVoiceAlertFormData({ ...voiceAlertFormData, type: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-white outline-none focus:border-red-500 font-bold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-mono text-slate-400 uppercase mb-1">Source / Sensors</label>
                  <input
                    type="text"
                    value={voiceAlertFormData.source}
                    onChange={(e) => setVoiceAlertFormData({ ...voiceAlertFormData, source: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-white outline-none focus:border-red-500"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-mono text-slate-400 uppercase mb-1">Identified Suspect Target</label>
                  <input
                    type="text"
                    value={voiceAlertFormData.target}
                    onChange={(e) => setVoiceAlertFormData({ ...voiceAlertFormData, target: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-white outline-none focus:border-red-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-mono text-slate-400 uppercase mb-1">Detailed Log Narration</label>
                <textarea
                  rows={3}
                  value={voiceAlertFormData.description}
                  onChange={(e) => setVoiceAlertFormData({ ...voiceAlertFormData, description: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-white outline-none focus:border-red-500 resize-none leading-relaxed"
                />
              </div>

              <div className="flex gap-3 pt-4 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setVoiceAlertFormData(null)}
                  className="flex-1 py-2 bg-slate-950 hover:bg-slate-800 border border-slate-800 rounded-lg text-slate-400 font-bold hover:text-white transition-all cursor-pointer text-center uppercase text-[10px] tracking-wider"
                >
                  Discard
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const formattedAlert: Alert = {
                      id: `alert_v_${Date.now()}`,
                      timestamp: new Date().toLocaleTimeString(),
                      level: voiceAlertFormData.priority,
                      messageEn: `${voiceAlertFormData.type}: Source [${voiceAlertFormData.source}] matched on suspect ${voiceAlertFormData.target}. Details: ${voiceAlertFormData.description}`,
                      messageKn: `ಎಚ್ಚರಿಕೆ [${voiceAlertFormData.type}]: ${voiceAlertFormData.target} ಶಂಕಿತ ವ್ಯಕ್ತಿ ಪತ್ತೆಯಾಗಿದ್ದಾರೆ.`,
                      category: voiceAlertFormData.type.toLowerCase().includes('anpr') || voiceAlertFormData.type.toLowerCase().includes('plate') || voiceAlertFormData.type.toLowerCase().includes('vehicle') ? 'anpr' : voiceAlertFormData.type.toLowerCase().includes('money') || voiceAlertFormData.type.toLowerCase().includes('wire') || voiceAlertFormData.type.toLowerCase().includes('financial') ? 'financial' : voiceAlertFormData.type.toLowerCase().includes('burner') || voiceAlertFormData.type.toLowerCase().includes('voice') || voiceAlertFormData.type.toLowerCase().includes('call') ? 'comms' : 'general'
                    };

                    handleAddAlert(formattedAlert);
                    window.dispatchEvent(new CustomEvent('voice-alert-added', { detail: voiceAlertFormData }));

                    handleTriggerToast('New Tactical Warning Alert registered.', 'success');
                    setVoiceAlertFormData(null);
                  }}
                  className="flex-1 py-2 bg-red-500 hover:bg-red-400 text-white font-bold rounded-lg transition-all cursor-pointer text-center uppercase text-[10px] tracking-wider flex items-center justify-center gap-1.5 shadow shadow-red-500/20"
                >
                  <span className="material-symbols-outlined text-sm">campaign</span>
                  Raise Alert
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
