import React, { useState, useRef, useEffect } from 'react';
import { Language } from '../types';

interface AIChatScreenProps {
  language: Language;
  onImportDossier: (dossier: { nodes: any[]; links: any[]; transactions: any[] }) => void;
  onTriggerToast: (msg: string, type?: 'success' | 'warning' | 'error' | 'info') => void;
}

export default function AIChatScreen({
  language,
  onImportDossier,
  onTriggerToast
}: AIChatScreenProps) {
  const [messages, setMessages] = useState<any[]>([
    {
      role: 'assistant',
      content: language === 'en' 
        ? "Greetings, Officer. I am the NETRA Case Assistant. Paste unstructured case dairy entries, suspect wire logs, or ANPR logs, or upload dossier files to map syndicates."
        : "ನಮಸ್ಕಾರ ಅಧಿಕಾರಿ. ನಾನು ನೇತ್ರ ಪ್ರಕರಣ ಸಹಾಯಕ. ಶಂಕಿತರ ವಹಿವಾಟು ವಿವರಗಳು, ಸೈಬರ್ ಲಾಗ್‌ಗಳನ್ನು ಇಲ್ಲಿ ವಿಶ್ಲೇಷಿಸಿ ಅಥವಾ ಫೈಲ್ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ.",
      thinking: null,
      confidence: null,
      citations: null
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isDictating, setIsDictating] = useState(false);
  const [isVoiceListening, setIsVoiceListening] = useState(false);
  const isVoiceTriggeredRef = useRef(false);

  // Listen for voice-triggered queries
  useEffect(() => {
    const handleVoiceQuery = (e: any) => {
      const query = e.detail?.query;
      if (query) {
        isVoiceTriggeredRef.current = true;
        setInputText(query);
        handleSendMessage(query);
      }
    };
    window.addEventListener('pending-voice-query', handleVoiceQuery);

    // If there is already a pending query when mounting
    if ((window as any).pendingVoiceQuery) {
      const q = (window as any).pendingVoiceQuery;
      delete (window as any).pendingVoiceQuery;
      isVoiceTriggeredRef.current = true;
      setInputText(q);
      handleSendMessage(q);
    }

    return () => {
      window.removeEventListener('pending-voice-query', handleVoiceQuery);
    };
  }, []);

  // Listen for global voice listening status to keep mic icon button style synchronized
  useEffect(() => {
    const handleVoiceStatus = (e: any) => {
      setIsVoiceListening(!!e.detail?.isListening);
    };
    window.addEventListener('global-voice-status', handleVoiceStatus);
    setIsVoiceListening(!!(window as any).isGlobalVoiceListening);
    return () => {
      window.removeEventListener('global-voice-status', handleVoiceStatus);
    };
  }, []);

  const [isProcessingFile, setIsProcessingFile] = useState(false);
  const [fileStep, setFileStep] = useState<number>(0);
  const [extractedData, setExtractedData] = useState<any | null>(null);
  const [showThinkingIdx, setShowThinkingIdx] = useState<number | null>(null);

  // File upload steps
  const steps = [
    { label: language === 'en' ? 'Reading Forensic Dossier...' : 'ದಸ್ತಾವೇಜು ಓದಲಾಗುತ್ತಿದೆ...', icon: 'cloud_download' },
    { label: language === 'en' ? 'Parsing Text & Layout...' : 'ವರದಿ ಲೇಔಟ್ ವಿಶ್ಲೇಷಿಸಲಾಗುತ್ತಿದೆ...', icon: 'schema' },
    { label: language === 'en' ? 'Extracting Suspicious Entities...' : 'ಶಂಕಿತ ಘಟಕಗಳನ್ನು ಹೊರತೆಗೆಯಲಾಗುತ್ತಿದೆ...', icon: 'fingerprint' },
    { label: language === 'en' ? 'Reconstructing Link Relationships...' : 'ಸಂಪರ್ಕ ಕೊಂಡಿಗಳನ್ನು ಜೋಡಿಸಲಾಗುತ್ತಿದೆ...', icon: 'hub' }
  ];

  // Simulated Mic Dictation
  const toggleDictation = () => {
    if ((window as any).triggerGlobalVoice) {
      (window as any).triggerGlobalVoice();
    } else {
      if (!isDictating) {
        setIsDictating(true);
        onTriggerToast('Tactical audio interception active. Start speaking...', 'info');
        setTimeout(() => {
          setInputText(prev => prev + (language === 'en' 
            ? " Ramesh Gowda transferred Rs. 45 Lakhs from his SBI current account to an offshore account to buy an Innova."
            : " ರಮೇಶ್ ಗೌಡ ತನ್ನ ಎಸ್.ಬಿ.ಐ ಖಾತೆಯಿಂದ ೪೫ ಲಕ್ಷ ಹಣವನ್ನು ವರ್ಗಾಯಿಸಿದ್ದಾನೆ."));
          setIsDictating(false);
          onTriggerToast('Voice dictation transcription captured successfully.', 'success');
        }, 3500);
      } else {
        setIsDictating(false);
      }
    }
  };

  // Mock suggestion chips
  const suggestionChips = [
    { label: 'Analyze Koramangala cyber fraud', text: 'Analyze the Koramangala cyber fraud involving Ramesh Gowda. Suspect transferred money to Swiss Safe Haven.' },
    { label: 'Map Ramesh Gowda contacts', text: 'Show all communication overlaps for Ramesh Gowda phone (+91-98450-11290) and identify suspicious cell tower connections.' },
    { label: 'Draft IPC 302/420 Chargesheet brief', text: 'Generate a brief judicial overview for charging Ramesh Gowda under IPC 420 and IT Act Sec 66D.' }
  ];

  const handleSendMessage = async (customText?: string) => {
    const textToSend = customText || inputText;
    if (!textToSend.trim()) return;

    // Append user message
    const userMsg = { role: 'user', content: textToSend };
    setMessages(prev => [...prev, userMsg]);
    setInputText('');

    onTriggerToast('Analyzing threat vectors...', 'info');

    // Simulate API delay
    setTimeout(() => {
      const isRameshQuery = textToSend.toLowerCase().includes('ramesh') || textToSend.toLowerCase().includes('koramangala');
      
      let answer = '';
      let thinking = '';
      let confidence = 94;
      let citations: string[] = [];

      if (isRameshQuery) {
        answer = language === 'en'
          ? "Ramesh Gowda is linked to a cyber extortion ring. His SBI account SBI-908122-3 received Rs. 45 Lakhs. He frequently travels in a Toyota Innova (KA-01-MJ-9812). Our records indicate a critical tower intersection near Sony World Junction."
          : "ರಮೇಶ್ ಗೌಡ ಸೈಬರ್ ಎಕ್ಸ್‌ಟಾರ್ಷನ್ ಜಾಲದೊಂದಿಗೆ ನೇರ ಸಂಪರ್ಕ ಹೊಂದಿದ್ದಾನೆ. ಇವನ ಎಸ್.ಬಿ.ಐ ಖಾತೆ ಸಂಖ್ಯೆ SBI-908122-3 ಗೆ ೪೫ ಲಕ್ಷ ಹಣ ಜಮೆಯಾಗಿದೆ. ಇವನು ಕಪ್ಪು ಇನೋವಾ KA-01-MJ-9812 ವಾಹನ ಬಳಸುತ್ತಾನೆ.";
        
        thinking = "1. Parse user query for active suspect entities.\n2. Cross-reference MOCK_CASE_MASTERS with key identifier 'Ramesh Gowda'.\n3. Extract financial logs of SBI-908122-3 (Match with CrimeNo: 1440130012026​00001).\n4. Evaluate threat score: Person matches 88, account matches 92.\n5. Confirm cellular overlaps with prepaid lines near HSR & Koramangala.";
        citations = ["CrimeNo: 1440130012026​00001", "CrimeNo: 1440130012026​00033", "IPC Sec 420 / IT Act Sec 66_D", "SBI Audit Ledger SBI-908122-3"];
      } else {
        answer = language === 'en'
          ? "I have analyzed your query. To protect operational secrecy, religion/caste demographic markers are withheld. I recommend reviewing the active ANPR vehicle watches or launching a Financial Flow map to check outbound siphoning."
          : "ನಿಮ್ಮ ಪ್ರದರ್ಶನವನ್ನು ವಿಶ್ಲೇಷಿಸಲಾಗಿದೆ. ನಿಷ್ಪಕ್ಷಪಾತ ತನಿಖೆಗಾಗಿ ಧರ್ಮ/ಜಾತಿ ವಿವರಗಳನ್ನು ಮರೆಮಾಡಲಾಗಿದೆ. ಆರ್ಥಿಕ ಮತ್ತು ವಾಹನ ಪ್ಲೇಟ್ ಹಾಟ್‌ಲಿಸ್ಟ್ ಪರಿಶೀಲಿಸಲು ಶಿಫಾರಸು ಮಾಡಲಾಗಿದೆ.";
        
        thinking = "1. Screen input query against Article 14 judicial filters (Religion/Caste flags: CLEAR).\n2. Consult KSP District Threat Indexes.\n3. Pull state command bulletins for standard SOP recommendations.";
        citations = ["KSP Article 14 Regulatory Mandate", "Karnataka Police Act 1963", "CrimeNo format: [Cat][DistID][UnitID][Year][Serial]"];
        confidence = 89;
      }

      const assistantMsg = {
        role: 'assistant',
        content: answer,
        thinking,
        confidence,
        citations
      };

      setMessages(prev => [...prev, assistantMsg]);
      onTriggerToast('Intelligence response compiled.', 'success');
      if (isVoiceTriggeredRef.current) {
        window.dispatchEvent(new CustomEvent('speak-voice-response', { detail: { text: answer } }));
        isVoiceTriggeredRef.current = false;
      }
    }, 1500);
  };

  // Mock Drag & Drop File Upload Handler
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;
    const file = e.target.files[0];

    setIsProcessingFile(true);
    setFileStep(0);

    // Run pipeline stepper simulation
    const interval = setInterval(() => {
      setFileStep(prev => {
        if (prev < 3) {
          return prev + 1;
        } else {
          clearInterval(interval);
          setTimeout(() => {
            setIsProcessingFile(false);
            // Construct extracted dossier data based on server.ts fallback
            setExtractedData({
              nodes: [
                { id: 'E-01', label: 'Ramesh Gowda', type: 'person', riskScore: 88, details: { role: 'Syndicate Leader' } },
                { id: 'E-02', label: '+91-98450-11290', type: 'phone', riskScore: 75, details: { provider: 'Airtel Prepaid' } },
                { id: 'E-03', label: 'SBI-908122-3', type: 'bank_account', riskScore: 92, details: { balance: '₹45,00,000' } },
                { id: 'E-04', label: 'KA-01-MJ-9812', type: 'vehicle', riskScore: 68, details: { lastSeen: 'Koramangala' } }
              ],
              links: [
                { source: 'E-01', target: 'E-02', relationship: 'Uses prepaid SIM', confidence: 'high' },
                { source: 'E-01', target: 'E-03', relationship: 'Beneficiary', confidence: 'high' },
                { source: 'E-01', target: 'E-04', relationship: 'Drives vehicle', confidence: 'medium' }
              ],
              transactions: [
                { id: 't_mock_1', sourceAccount: 'SBI-908122-3', sourceName: 'Ramesh Gowda', targetAccount: 'Swiss Safe-Haven', targetName: 'Al-Sarab Logistics', amount: 4500000, date: '2026-07-15', riskRating: 'high' }
              ]
            });
            onTriggerToast('Dossier extracted successfully! Review panel active.', 'success');
          }, 800);
          return prev;
        }
      });
    }, 1000);
  };

  const handleImportToGraph = () => {
    if (!extractedData) return;
    onImportDossier(extractedData);
    setExtractedData(null);
    onTriggerToast('Dossier findings appended directly to local Case Graph!', 'success');
  };

  const handlePrintReport = () => {
    window.print();
    onTriggerToast('Sent dispatch brief to Command printer.', 'info');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Left 2 Cols: Main Interactive Chat Console */}
      <div className="lg:col-span-2 bg-slate-900/40 border border-slate-800 rounded-xl p-5 flex flex-col h-[650px] justify-between">
        
        {/* Header bar */}
        <div className="border-b border-slate-800 pb-3 flex justify-between items-center bg-slate-950/20 px-3 py-2 rounded-lg mb-4">
          <div>
            <h3 className="text-sm font-bold text-white uppercase font-mono tracking-wider">
              {language === 'en' ? 'NETRA CO-PILOT COMMAND INTERFACE' : 'ನೇತ್ರ ಸಹಾಯಕ ಕಮಾಂಡ್ ಇಂಟರ್ಫೇಸ್'}
            </h3>
            <p className="text-[10px] text-slate-500 font-mono">BILINGUAL COGNITIVE SERVICE • ACTIVE ON SECURE PORT</p>
          </div>
          <button
            onClick={handlePrintReport}
            className="px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg text-[10px] font-mono text-slate-300 transition-all flex items-center gap-1 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[13px]">picture_as_pdf</span>
            {language === 'en' ? 'EXPORT BRIEF' : 'ವರದಿ ರಫ್ತು ಮಾಡಿ'}
          </button>
        </div>

        {/* Chat log messages area */}
        <div className="flex-1 overflow-y-auto space-y-4 pr-1 mb-4">
          {messages.map((msg, idx) => (
            <div key={idx} className={`space-y-2 max-w-[90%] ${msg.role === 'user' ? 'ml-auto text-right' : ''}`}>
              <div className={`p-3.5 rounded-xl text-xs leading-relaxed ${
                msg.role === 'user' 
                  ? 'bg-teal-500 text-slate-950 font-medium rounded-br-none' 
                  : 'bg-slate-900 border border-slate-800 text-slate-100 rounded-bl-none'
              }`}>
                {msg.content}
              </div>

              {/* Collapsible System Reasoning Trace for Assistant responses */}
              {msg.role === 'assistant' && msg.thinking && (
                <div className="space-y-1.5">
                  <button
                    onClick={() => setShowThinkingIdx(showThinkingIdx === idx ? null : idx)}
                    className="flex items-center gap-1.5 text-[9px] font-mono text-slate-400 hover:text-white transition-all underline ml-2"
                  >
                    <span className="material-symbols-outlined text-[11px]">
                      {showThinkingIdx === idx ? 'visibility_off' : 'visibility'}
                    </span>
                    {language === 'en' ? 'COLLAPSIBLE THINKING PATH & CONFIDENCE' : 'ವಿಶ್ಲೇಷಣಾ ಹಾದಿ ಮತ್ತು ವಿಶ್ವಾಸಾರ್ಹತೆ'}
                  </button>

                  {showThinkingIdx === idx && (
                    <div className="bg-slate-950 border border-slate-900 rounded-lg p-3 text-[10px] font-mono text-slate-400 space-y-2 animate-slideDown">
                      <div className="flex justify-between items-center border-b border-slate-900 pb-1.5">
                        <span className="text-teal-400 font-bold">REASONING TRACE</span>
                        <div className="flex items-center gap-1">
                          <span>CONFIDENCE:</span>
                          <span className="px-1.5 py-0.5 bg-teal-500/10 text-teal-300 border border-teal-500/30 rounded font-bold">
                            {msg.confidence}%
                          </span>
                        </div>
                      </div>
                      <p className="whitespace-pre-line leading-relaxed text-[10px]">
                        {msg.thinking}
                      </p>
                      {msg.citations && msg.citations.length > 0 && (
                        <div className="pt-2 border-t border-slate-900">
                          <span className="text-slate-500 font-bold block mb-1">RETRIEVED CITE INDEX</span>
                          <div className="flex flex-wrap gap-2">
                            {msg.citations.map((cit: string, cIdx: number) => (
                              <span key={cIdx} className="bg-slate-900 px-2 py-0.5 rounded text-[9px] text-slate-300 border border-slate-800">
                                🔗 {cit}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Suggestion Chips */}
        <div className="flex flex-wrap gap-2 mb-3">
          {suggestionChips.map((chip, index) => (
            <button
              key={index}
              onClick={() => handleSendMessage(chip.text)}
              className="px-2.5 py-1 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-full text-[10px] text-slate-400 hover:text-white transition-all font-sans cursor-pointer"
            >
              💡 {chip.label}
            </button>
          ))}
        </div>

        {/* Bottom controls panel (text area + uploads + mic) */}
        <div className="flex items-center gap-2 pt-3 border-t border-slate-800">
          
          {/* File Upload Attachment Selector */}
          <div className="relative">
            <input
              type="file"
              id="ai-file-picker"
              accept=".pdf,.png,.jpg,.jpeg,.txt"
              onChange={handleFileUpload}
              className="hidden"
            />
            <label
              htmlFor="ai-file-picker"
              className="p-2.5 bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-teal-400 rounded-xl border border-slate-800 cursor-pointer block transition-all relative"
              title="Upload file (PDF, JPG, Logs)"
            >
              <span className="material-symbols-outlined text-xl block">attach_file</span>
            </label>
          </div>

          {/* Text Input area */}
          <div className="flex-1 bg-slate-950 border border-slate-800 focus-within:border-teal-500 rounded-xl px-3 py-2.5 flex items-center transition-all">
            <textarea
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSendMessage();
                }
              }}
              placeholder={language === 'en' ? 'Type prompt or paste unstructured field report logs...' : 'ವರದಿ ಪಠ್ಯ ಅಥವಾ ಪ್ರಶ್ನೆಯನ್ನು ಇಲ್ಲಿ ಬರೆಯಿರಿ...'}
              className="bg-transparent text-xs text-white placeholder-slate-600 outline-none w-full resize-none h-6 font-sans leading-normal"
            />
          </div>

          {/* Dictation Mic icon */}
          <button
            onClick={toggleDictation}
            className={`p-2.5 rounded-xl border transition-all cursor-pointer ${
              isVoiceListening 
                ? 'bg-red-500/15 border-red-500 text-red-400 animate-pulse' 
                : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-red-400'
            }`}
            title="Speak (Voice Command Interceptor)"
          >
            <span className="material-symbols-outlined text-xl block">mic</span>
          </button>

          {/* Send action icon */}
          <button
            onClick={() => handleSendMessage()}
            className="p-2.5 bg-teal-500 hover:bg-teal-400 text-slate-950 rounded-xl transition-all shadow-md cursor-pointer flex items-center justify-center font-bold"
          >
            <span className="material-symbols-outlined text-xl block">send</span>
          </button>
        </div>
      </div>

      {/* Right Column: Dynamic Extraction Stepper & Case Import Dashboard Card */}
      <div className="space-y-6">
        
        {/* Step-by-Step File Extraction Pipeline Tracker */}
        {isProcessingFile && (
          <div className="bg-slate-900/60 p-5 rounded-xl border border-slate-800 space-y-4">
            <div className="flex justify-between items-center border-b border-slate-800 pb-2">
              <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider font-bold">
                FORENSIC PARSING PIPELINE
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-ping"></span>
            </div>
            <div className="space-y-4">
              {steps.map((step, idx) => {
                const isActive = fileStep === idx;
                const isDone = fileStep > idx;

                return (
                  <div key={idx} className={`flex items-center gap-3 transition-opacity ${
                    isActive ? 'opacity-100' : isDone ? 'opacity-50' : 'opacity-25'
                  }`}>
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center border text-sm transition-all ${
                      isActive 
                        ? 'bg-teal-500/15 border-teal-500 text-teal-400 scale-105 shadow shadow-teal-500/10' 
                        : isDone 
                          ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-400' 
                          : 'bg-slate-950 border-slate-900 text-slate-600'
                    }`}>
                      <span className="material-symbols-outlined text-sm block">
                        {isDone ? 'check_circle' : step.icon}
                      </span>
                    </div>
                    <div>
                      <p className={`text-[11px] font-bold ${isActive ? 'text-white' : 'text-slate-400'}`}>
                        {step.label}
                      </p>
                      {isActive && (
                        <span className="text-[8px] font-mono text-teal-400 animate-pulse uppercase">
                          ACTIVE PROCESS
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Complete Extracted Dossier Display Panel */}
        {extractedData && (
          <div className="bg-slate-900/60 p-5 rounded-xl border border-slate-800 space-y-4 animate-slideDown">
            <div className="border-b border-slate-800 pb-2">
              <span className="text-[10px] font-mono text-teal-400 font-bold uppercase tracking-widest block">
                EXTRACTED COGNITIVE INTEL
              </span>
              <h4 className="text-xs font-bold text-white mt-0.5">SYNDICATE DOSSIER</h4>
            </div>

            <div className="space-y-2">
              <span className="text-[10px] font-mono text-slate-500 uppercase font-bold block">
                EXTRACTED ENTITY NODES ({extractedData.nodes.length})
              </span>
              <div className="space-y-1.5 max-h-40 overflow-y-auto pr-1">
                {extractedData.nodes.map((node: any) => (
                  <div key={node.id} className="p-2 bg-slate-950 border border-slate-900 rounded-lg flex items-center justify-between text-[11px]">
                    <div>
                      <span className="font-bold text-white font-mono">{node.label}</span>
                      <p className="text-[9px] text-slate-500 uppercase mt-0.5">TYPE: {node.type}</p>
                    </div>
                    <span className="px-1.5 py-0.5 bg-red-500/10 text-red-400 font-mono text-[9px] rounded font-bold">
                      RISK {node.riskScore}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-2">
              <span className="text-[10px] font-mono text-slate-500 uppercase font-bold block mb-1">
                EXTRACTED TRANSACTION
              </span>
              <div className="p-2.5 bg-slate-950 border border-slate-900 rounded-lg text-[11px] font-sans">
                <div className="flex justify-between items-center mb-1">
                  <span className="font-bold text-teal-400">SBI-908122-3</span>
                  <span className="text-red-400 font-bold font-mono">₹45,00,000</span>
                </div>
                <p className="text-[9px] text-slate-500">Target: Swiss Safe-Haven • Syndicate Extortion Wire</p>
              </div>
            </div>

            {/* CASE IMPORT BUTTON */}
            <button
              onClick={handleImportToGraph}
              className="w-full py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-sans font-bold text-xs rounded-lg transition-all shadow-md shadow-emerald-500/10 flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <span className="material-symbols-outlined text-base">cloud_upload</span>
              {language === 'en' ? 'IMPORT TO CASE GRAPH' : 'ಪ್ರಕರಣ ಗ್ರಾಫ್‌ಗೆ ಆಮದು ಮಾಡಿ'}
            </button>
          </div>
        )}

        {/* AI Co-Pilot Security Guard Disclaimer */}
        <div className="bg-slate-950/40 p-4 rounded-xl border border-slate-900 text-[10px] text-slate-500 leading-relaxed font-mono space-y-2">
          <div className="flex items-center gap-1.5 text-amber-500">
            <span className="material-symbols-outlined text-sm">security_update_warning</span>
            <span className="font-bold">JUDICIAL RECON COMPLIANCE</span>
          </div>
          <p>
            This co-pilot is configured with KSP Article 14 filters. No caste, communal, or religious indices are processed or outputted during automatic mapping. System actions are compiled on secure audit logs.
          </p>
        </div>
      </div>
    </div>
  );
}
