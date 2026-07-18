import React, { useState, useEffect, useRef } from 'react';
import { Language } from '../types';

interface ParsedCaseData {
  caseId: string;
  title: string;
  description: string;
  officer: string;
  section: string;
}

interface ParsedAlertData {
  type: string;
  priority: 'critical' | 'warning' | 'info';
  source: string;
  target: string;
  description: string;
}

const parseCaseIntent = (text: string): ParsedCaseData => {
  const lower = text.toLowerCase();
  
  // 1. Extract Case ID (e.g. C-001, C-002, C-003)
  let caseId = 'C-001';
  const caseMatch = lower.match(/(?:case|c-00|c00|ಪ್ರಕರಣ|ಸಿ-೦೦)\s*(\d)/i);
  if (caseMatch) {
    caseId = `C-00${caseMatch[1]}`;
  } else if (lower.includes('case one') || lower.includes('case 1') || lower.includes('ಒಂದು')) {
    caseId = 'C-001';
  } else if (lower.includes('case two') || lower.includes('case 2') || lower.includes('ಎರಡು')) {
    caseId = 'C-002';
  } else if (lower.includes('case three') || lower.includes('case 3') || lower.includes('ಮೂರು')) {
    caseId = 'C-003';
  }

  // 2. Extract Title (English or Kannada)
  let title = '';
  const titleMatch = lower.match(/(?:title|milestone|called|ಹೆಸರು|ಶೀರ್ಷಿಕೆ)\s+(?:is|ಅದು)?\s*([^,.:;]+)/i);
  if (titleMatch) {
    title = titleMatch[1].trim();
  }

  // 3. Extract Description / Details
  let description = '';
  const descMatch = lower.match(/(?:details|description|desc|facts|ವಿವರ|ಮಾಹಿತಿ)\s+(?:are|is|ಅದು)?\s*([^,.:;]+)/i);
  if (descMatch) {
    description = descMatch[1].trim();
  } else {
    description = text; // Fallback to raw text
  }

  // 4. Extract Officer
  let officer = '';
  const officerMatch = lower.match(/(?:officer|inspector|sub-inspector|by|ಅಧಿಕಾರಿ|ಇನ್ಸ್‌ಪೆಕ್ಟರ್)\s+(?:is|ಅವರು)?\s*([^,.:;]+)/i);
  if (officerMatch) {
    officer = officerMatch[1].trim();
    officer = officer.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
  } else {
    officer = 'Insp. Raghavan Patil';
  }

  // 5. Extract Legal Section
  let section = '';
  const secMatch = lower.match(/(?:section|sec|ipc|crpc|ಕಾನೂನು|ಸೆಕ್ಷನ್)\s+([^,.:;]+)/i);
  if (secMatch) {
    section = secMatch[0].trim().toUpperCase();
  } else {
    section = 'IPC Sec 420';
  }

  if (!title) {
    title = 'Voice Registered Milestone';
  }

  return { caseId, title, description, officer, section };
};

const parseAlertIntent = (text: string): ParsedAlertData => {
  const lower = text.toLowerCase();

  // 1. Extract Type / Title
  let type = '';
  const typeMatch = lower.match(/(?:type|title|event|ಹೆಸರು|ವಿಷಯ)\s+(?:is|ಅದು)?\s*([^,.:;]+)/i);
  if (typeMatch) {
    type = typeMatch[1].trim();
    type = type.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
  } else {
    type = 'Tactical Threat Highlight';
  }

  // 2. Extract Priority
  let priority: 'critical' | 'warning' | 'info' = 'warning';
  if (lower.includes('critical') || lower.includes('high') || lower.includes('ತುರ್ತು') || lower.includes('ನಿರ್ಣಾಯಕ')) {
    priority = 'critical';
  } else if (lower.includes('warning') || lower.includes('medium') || lower.includes('ಎಚ್ಚರಿಕೆ')) {
    priority = 'warning';
  } else if (lower.includes('info') || lower.includes('low') || lower.includes('ಮಾಹಿತಿ')) {
    priority = 'info';
  }

  // 3. Extract Source
  let source = '';
  const sourceMatch = lower.match(/(?:source|from|camera|ಮೂಲ|ಕ್ಯಾಮೆರಾ)\s+(?:is|ಅದು)?\s*([^,.:;]+)/i);
  if (sourceMatch) {
    source = sourceMatch[1].trim();
  } else {
    source = 'External Intel Feed';
  }

  // 4. Extract Target
  let target = '';
  const targetMatch = lower.match(/(?:target|subject|suspect|ವಾಹನ|ಗುರಿ)\s+(?:is|ಅದು)?\s*([^,.:;]+)/i);
  if (targetMatch) {
    target = targetMatch[1].trim();
  } else {
    target = 'Suspect Ramesh Gowda';
  }

  // 5. Extract Description / Details
  let description = '';
  const descMatch = lower.match(/(?:details|description|desc|about|ವಿವರ)\s+(?:are|is|ಅದು)?\s*([^,.:;]+)/i);
  if (descMatch) {
    description = descMatch[1].trim();
  } else {
    description = text;
  }

  return { type, priority, source, target, description };
};

interface ParsedEvidenceData {
  caseId: string;
  isLink: boolean;
  nodeLabel: string;
  nodeType: string;
  nodeRisk: number;
  nodeRole: string;
  linkSource: string;
  linkTarget: string;
  linkRel: string;
  linkConf: 'high' | 'medium' | 'low';
}

const parseEvidenceIntent = (text: string): ParsedEvidenceData => {
  const lower = text.toLowerCase();
  
  // Extract Case ID (e.g. C-001, C-002, C-003, C-004)
  let caseId = 'C-001';
  const caseMatch = lower.match(/(?:case|c-00|c00|ಪ್ರಕರಣ|ಸಿ-೦೦)\s*(\d)/i);
  if (caseMatch) {
    caseId = `C-00${caseMatch[1]}`;
  } else if (lower.includes('case one') || lower.includes('case 1') || lower.includes('ಒಂದು')) {
    caseId = 'C-001';
  } else if (lower.includes('case two') || lower.includes('case 2') || lower.includes('ಎರಡು')) {
    caseId = 'C-002';
  } else if (lower.includes('case three') || lower.includes('case 3') || lower.includes('ಮೂರು')) {
    caseId = 'C-003';
  } else if (lower.includes('case four') || lower.includes('case 4') || lower.includes('ನಾಲ್ಕು')) {
    caseId = 'C-004';
  }

  // Check if link-focused or node-focused
  const isLink = lower.includes('link') || lower.includes('relation') || lower.includes('connect') || lower.includes('join') || lower.includes('ಸಂಪರ್ಕ') || lower.includes('ಜೋಡಣೆ');

  // Node Label
  let nodeLabel = '';
  const labelMatch = lower.match(/(?:name|label|subject|suspect|ವ್ಯಕ್ತಿ|ಹೆಸರು)\s+(?:is|ಅದು)?\s*([^,.:;]+)/i);
  if (labelMatch) {
    nodeLabel = labelMatch[1].trim();
    nodeLabel = nodeLabel.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
  }

  // Node Type
  let nodeType = 'person';
  if (lower.includes('phone') || lower.includes('mobile') || lower.includes('ಮೋಬೈಲ್') || lower.includes('ದೂರವಾಣಿ') || lower.includes('ಕರೆ')) {
    nodeType = 'phone';
  } else if (lower.includes('vehicle') || lower.includes('car') || lower.includes('plate') || lower.includes('ವಾಹನ') || lower.includes('ಕಾರು')) {
    nodeType = 'vehicle';
  } else if (lower.includes('bank') || lower.includes('account') || lower.includes('money') || lower.includes('ಖಾತೆ') || lower.includes('ಹಣಕಾಸು')) {
    nodeType = 'bank_account';
  } else if (lower.includes('location') || lower.includes('place') || lower.includes('ಸ್ಥಳ') || lower.includes('ಜಾಗ')) {
    nodeType = 'location';
  }

  // Node Risk Score
  let nodeRisk = 75;
  const riskMatch = lower.match(/(?:risk|score|threat|ಅಪಾಯ)\s+(\d+)/i);
  if (riskMatch) {
    nodeRisk = Math.min(100, Math.max(0, parseInt(riskMatch[1])));
  }

  // Node Role/Dossier Notes
  let nodeRole = `Evidence node linked to Case ${caseId}`;
  const roleMatch = lower.match(/(?:role|notes|details|ವಿವರ|ಪಾತ್ರ)\s+(?:is|ಅದು)?\s*([^,.:;]+)/i);
  if (roleMatch) {
    nodeRole = roleMatch[1].trim();
  }

  // Link Details
  let linkSource = '';
  const sourceMatch = lower.match(/(?:source|from|ಮೂಲ)\s+([^,.:;]+)/i);
  if (sourceMatch) {
    linkSource = sourceMatch[1].trim().toUpperCase();
  }

  let linkTarget = '';
  const targetMatch = lower.match(/(?:target|to|ಗುರಿ)\s+([^,.:;]+)/i);
  if (targetMatch) {
    linkTarget = targetMatch[1].trim().toUpperCase();
  }

  let linkRel = `Linked in Case ${caseId}`;
  const relMatch = lower.match(/(?:relationship|relation|rel|ವಿಧ)\s+(?:is|ಅದು)?\s*([^,.:;]+)/i);
  if (relMatch) {
    linkRel = relMatch[1].trim();
  }

  let linkConf: 'high' | 'medium' | 'low' = 'high';
  if (lower.includes('medium') || lower.includes('ಮಧ್ಯಮ')) {
    linkConf = 'medium';
  } else if (lower.includes('low') || lower.includes('ಕಡಿಮೆ')) {
    linkConf = 'low';
  }

  return {
    caseId,
    isLink,
    nodeLabel,
    nodeType,
    nodeRisk,
    nodeRole,
    linkSource,
    linkTarget,
    linkRel,
    linkConf
  };
};

interface GlobalVoiceControllerProps {
  language: Language;
  setLanguage: (lang: Language) => void;
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  selectedCaseId: string;
  setSelectedCaseId: (id: string) => void;
  selectedOffenderId?: string;
  setSelectedOffenderId?: (id: string) => void;
  onTriggerToast: (msg: string, type?: 'success' | 'warning' | 'error' | 'info') => void;
  onDownloadPDF: () => void;
  voiceRecognitionBackend: 'native' | 'llm';
  onNewAssistantMessage?: (content: string) => void;
}

export default function GlobalVoiceController({
  language,
  setLanguage,
  currentTab,
  setCurrentTab,
  selectedCaseId,
  setSelectedCaseId,
  selectedOffenderId,
  setSelectedOffenderId,
  onTriggerToast,
  onDownloadPDF,
  voiceRecognitionBackend
}: GlobalVoiceControllerProps) {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [isMuted, setIsMuted] = useState(false);
  
  // Waveform animation height bars
  const [bars, setBars] = useState<number[]>([12, 18, 14, 28, 22, 38, 30, 18, 14, 12]);
  
  // Confirm before action state
  const [pendingAction, setPendingAction] = useState<{
    type: 'export' | 'monitor' | 'status_change';
    promptEn: string;
    promptKn: string;
    action: () => void;
  } | null>(null);

  // Voice Diagnostic Overlay state & logs
  const [showDiagnostics, setShowDiagnostics] = useState(false);
  const [diagnosticLogs, setDiagnosticLogs] = useState<{
    id: string;
    timestamp: string;
    text: string;
    matchStatus: string;
    actionTaken: string;
  }[]>([]);

  useEffect(() => {
    setDiagnosticLogs([
      {
        id: 'init-sys',
        timestamp: new Date().toLocaleTimeString(),
        text: 'SYSTEM BOOTSTRAP',
        matchStatus: 'System',
        actionTaken: 'Netra voice interceptor pipeline initialized and listening.'
      }
    ]);
  }, []);

  const addLog = (text: string, matchStatus: string, actionTaken: string) => {
    const newLog = {
      id: `${Date.now()}-${Math.random()}`,
      timestamp: new Date().toLocaleTimeString(),
      text,
      matchStatus,
      actionTaken
    };
    setDiagnosticLogs(prev => [newLog, ...prev].slice(0, 10));
  };

  const recognitionRef = useRef<any>(null);
  const silenceTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Sound effects or TTS speaks back
  const speak = (text: string, lang: Language) => {
    if (isMuted) return;
    if (!window.speechSynthesis) return;
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      const targetLang = lang === 'kn' ? 'kn-IN' : 'en-IN';
      utterance.lang = targetLang;
      
      const voices = window.speechSynthesis.getVoices();
      const matchingVoice = voices.find(v => 
        v.lang.toLowerCase() === targetLang.toLowerCase() ||
        (lang === 'kn' && v.lang.toLowerCase().includes('kn')) ||
        (lang === 'en' && v.lang.toLowerCase().includes('en-in'))
      );
      if (matchingVoice) {
        utterance.voice = matchingVoice;
      }
      window.speechSynthesis.speak(utterance);
    } catch (e) {
      console.error('SpeechSynthesis failed:', e);
    }
  };

  // Pulse wave height animation during active listening
  useEffect(() => {
    let interval: any;
    if (isListening) {
      interval = setInterval(() => {
        setBars(Array.from({ length: 12 }, () => Math.floor(Math.random() * 32) + 8));
      }, 120);
    } else {
      setBars([10, 14, 10, 14, 10, 14, 10, 14, 10, 14, 10, 14]);
    }
    return () => clearInterval(interval);
  }, [isListening]);

  // Warm up speechSynthesis voices
  useEffect(() => {
    if (window.speechSynthesis) {
      window.speechSynthesis.getVoices();
    }
  }, []);

  // Initialize Speech Recognition API
  const initSpeechRecognition = () => {
    const SpeechRecognitionAPI = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognitionAPI) return null;

    const rec = new SpeechRecognitionAPI();
    rec.continuous = true;
    rec.interimResults = true;
    return rec;
  };

  // Reset silence auto-stop timer
  const resetSilenceTimer = () => {
    if (silenceTimerRef.current) clearTimeout(silenceTimerRef.current);
    silenceTimerRef.current = setTimeout(() => {
      stopListening();
    }, 2200); // Stop automatically after ~2.2 seconds of silence
  };

  // Start Voice Interceptor
  const startListening = () => {
    if (isListening) {
      stopListening();
      return;
    }

    setTranscript('');
    setIsListening(true);
    resetSilenceTimer();

    // Check if we are using the Advanced LLM Simulation mode
    if (voiceRecognitionBackend === 'llm') {
      onTriggerToast(
        language === 'en' 
          ? 'Advanced AI Interceptor active (Push-to-Talk Simulation)' 
          : 'ಸುಧಾರಿತ ಎಐ ವಾಯ್ಸ್ ಇಂಟರ್ಸೆಪ್ಟರ್ ಸಕ್ರಿಯವಾಗಿದೆ', 
        'info'
      );
      
      // Simulate speaking in 3 seconds
      setTimeout(() => {
        // Trigger a random high quality mock phrase matching navigation commands
        const samplePhrases = language === 'en' ? [
          "open financial trails",
          "show offender profile Ramesh Gowda",
          "open case C-001",
          "zoom in",
          "export report",
          "switch to Kannada",
          "what is the latest status of Ramesh Gowda"
        ] : [
          "ಹಣಕಾಸು ವಹಿವಾಟು ತೋರಿಸು",
          "ಆರೋಪಿ ಪ್ರೊಫೈಲ್ ರಮೇಶ್ ಗೌಡ ತೋರಿಸು",
          "ಪ್ರಕರಣ C-001 ತೋರಿಸು",
          "ಕನ್ನಡಕ್ಕೆ ಬದಲಾಯಿಸು",
          "ರಮೇಶ್ ಗೌಡ ಯಾರು"
        ];
        
        const randomPhrase = samplePhrases[Math.floor(Math.random() * samplePhrases.length)];
        setTranscript(randomPhrase);
        processSpeechResult(randomPhrase);
        setIsListening(false);
      }, 3000);
      return;
    }

    const rec = initSpeechRecognition();
    if (!rec) {
      onTriggerToast('SpeechRecognition not supported in this browser. Using high fidelity fallback.', 'warning');
      setIsListening(false);
      return;
    }

    rec.lang = language === 'kn' ? 'kn-IN' : 'en-IN';
    recognitionRef.current = rec;

    rec.onstart = () => {
      onTriggerToast(
        language === 'en' ? 'Voice input listening...' : 'ಕೇಳಿಸಿಕೊಳ್ಳಲಾಗುತ್ತಿದೆ...', 
        'info'
      );
    };

    rec.onerror = (e: any) => {
      console.error('Speech recognition error:', e.error);
      if (e.error !== 'no-speech') {
        onTriggerToast('Voice capture interruption.', 'warning');
        stopListening();
      }
    };

    rec.onend = () => {
      setIsListening(false);
    };

    rec.onresult = (event: any) => {
      resetSilenceTimer();
      let interimTranscript = '';
      let finalTranscript = '';

      for (let i = event.resultIndex; i < event.results.length; ++i) {
        if (event.results[i].isFinal) {
          finalTranscript += event.results[i][0].transcript;
        } else {
          interimTranscript += event.results[i][0].transcript;
        }
      }

      const activeTranscript = finalTranscript || interimTranscript;
      setTranscript(activeTranscript);

      if (finalTranscript) {
        processSpeechResult(finalTranscript.trim());
        stopListening();
      }
    };

    try {
      rec.start();
    } catch (err) {
      console.error('Failed to start recognition:', err);
    }
  };

  // Stop active recording session
  const stopListening = () => {
    setIsListening(false);
    if (silenceTimerRef.current) {
      clearTimeout(silenceTimerRef.current);
      silenceTimerRef.current = null;
    }
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch (err) {
        // Safe ignore
      }
      recognitionRef.current = null;
    }
  };

  // Core Command Processing State-Machine (Tier 1 vs. Tier 2)
  const processSpeechResult = (text: string) => {
    if (!text) return;
    const cleanText = text.toLowerCase().trim();

    // 0. Handle Confirmation Mode first!
    if (pendingAction) {
      const isYes = cleanText.includes('yes') || cleanText.includes('confirm') || cleanText.includes('ಹೌದು') || cleanText.includes('ಖಚಿತ');
      const isNo = cleanText.includes('no') || cleanText.includes('cancel') || cleanText.includes('ಅಲ್ಲ') || cleanText.includes('ರದ್ದು');

      if (isYes) {
        pendingAction.action();
        addLog(text, 'Confirmation', `Confirmed action: ${pendingAction.type}`);
        setPendingAction(null);
        return;
      } else if (isNo) {
        const msg = language === 'en' ? 'Action cancelled.' : 'ಕ್ರಿಯೆಯನ್ನು ರದ್ದುಗೊಳಿಸಲಾಗಿದೆ.';
        speak(msg, language);
        onTriggerToast(msg, 'info');
        addLog(text, 'Confirmation', `Cancelled action: ${pendingAction.type}`);
        setPendingAction(null);
        return;
      } else {
        // Spoken phrase didn't resolve confirmation - prompt again
        const prompt = language === 'en' ? pendingAction.promptEn : pendingAction.promptKn;
        speak(prompt, language);
        addLog(text, 'Confirmation', `Awaiting validation for: ${pendingAction.type}`);
        return;
      }
    }

    // 1. Specific High-Precedence Action Commands
    const isAddEvidence = cleanText.includes('add evidence') || cleanText.includes('evidence to case') || cleanText.includes('evidence link') || cleanText.includes('ಸಾಕ್ಷಿ ಸೇರಿಸು') || cleanText.includes('ಸಾಕ್ಷ್ಯಾಧಾರ') || cleanText.includes('ಸಾಕ್ಷಿ');
    const isAddCase = cleanText.includes('add to case') || cleanText.includes('add case') || cleanText.includes('ಪ್ರಕರಣಕ್ಕೆ ಸೇರಿಸು') || cleanText.includes('ಪ್ರಕರಣ ಸೇರಿಸು') || cleanText.includes('case diary') || cleanText.includes('timeline entry');
    const isAddAlert = cleanText.includes('add to alert') || cleanText.includes('add alert') || cleanText.includes('ಅಲರ್ಟ್ ಸೇರಿಸು') || cleanText.includes('ಎಚ್ಚರಿಕೆ ಸೇರಿಸು') || cleanText.includes('new alert') || cleanText.includes('create alert');

    if (isAddEvidence) {
      const parsedData = parseEvidenceIntent(text);
      setCurrentTab('networkGraph');
      setSelectedCaseId(parsedData.caseId);
      
      // Dispatch custom event to notify NetworkGraphScreen
      window.dispatchEvent(new CustomEvent('open-voice-add-evidence', { detail: parsedData }));
      
      const msg = language === 'en'
        ? `Opening pre-filled Evidence creation modal on Network Graph for Case ${parsedData.caseId}`
        : `ಪ್ರಕರಣ ${parsedData.caseId} ರ ಸಾಕ್ಷ್ಯಾಧಾರ ನೋಂದಣಿ ಫಾರ್ಮ್ ತೆರೆಯಲಾಗುತ್ತಿದೆ`;
        
      speak(msg, language);
      onTriggerToast(msg, 'success');
      addLog(text, 'Action Command', `Opened Evidence modal on Network Graph for Case ${parsedData.caseId}`);
      return;
    }

    if (isAddCase) {
      const parsedData = parseCaseIntent(text);
      window.dispatchEvent(new CustomEvent('open-voice-add-case-form', { detail: parsedData }));
      const msg = language === 'en' 
        ? `Opening pre-filled Case Diary form for ${parsedData.caseId}` 
        : `ಪ್ರಕರಣ ${parsedData.caseId} ರ ತನಿಖಾ ದಿನಚರಿ ಫಾರ್ಮ್ ತೆರೆಯಲಾಗುತ್ತಿದೆ`;
      speak(msg, language);
      onTriggerToast(msg, 'success');
      addLog(text, 'Action Command', `Opened pre-filled Case Diary form for Case ${parsedData.caseId}`);
      return;
    }

    if (isAddAlert) {
      const parsedData = parseAlertIntent(text);
      window.dispatchEvent(new CustomEvent('open-voice-add-alert-form', { detail: parsedData }));
      const msg = language === 'en' 
        ? `Opening pre-filled Warning Alert form` 
        : `ಎಚ್ಚರಿಕೆ ಫಲಕದಲ್ಲಿ ಹೊಸ ಅಲರ್ಟ್ ಫಾರ್ಮ್ ತೆರೆಯಲಾಗುತ್ತಿದೆ`;
      speak(msg, language);
      onTriggerToast(msg, 'success');
      addLog(text, 'Action Command', `Opened pre-filled warning alert creation form`);
      return;
    }

    // 2. Tier 1 commands (pattern matching for rapid execution)
    
    // Command: Switch to Kannada / English
    if (cleanText.includes('kannada') || cleanText.includes('ಕನ್ನಡ')) {
      setLanguage('kn');
      const msg = 'ಭಾಷೆಯನ್ನು ಕನ್ನಡಕ್ಕೆ ಬದಲಾಯಿಸಲಾಗಿದೆ';
      speak('ಕನ್ನಡ ಸಕ್ರಿಯಗೊಳಿಸಲಾಗಿದೆ', 'kn');
      onTriggerToast(msg, 'success');
      addLog(text, 'Tier 1 Command', 'Switched language to Kannada (kn)');
      return;
    }
    if (cleanText.includes('english') || cleanText.includes('ಇಂಗ್ಲಿಷ್')) {
      setLanguage('en');
      const msg = 'Language changed to English';
      speak('English language activated', 'en');
      onTriggerToast(msg, 'success');
      addLog(text, 'Tier 1 Command', 'Switched language to English (en)');
      return;
    }

    // Command: Zoom Map
    if (cleanText.includes('zoom in') || cleanText.includes('ಜೂಮ್ ಇನ್') || cleanText.includes('ಹತ್ತಿರ')) {
      if (currentTab === 'mapHotspot') {
        window.dispatchEvent(new CustomEvent('map-zoom-in'));
        speak('Zooming in map coordinates', language);
        onTriggerToast('Map zoom elevated', 'success');
        addLog(text, 'Tier 1 Command', 'Elevated geospatial map zoom level (zoom-in)');
        return;
      }
    }
    if (cleanText.includes('zoom out') || cleanText.includes('ಜೂಮ್ ಔಟ್') || cleanText.includes('ದೂರ')) {
      if (currentTab === 'mapHotspot') {
        window.dispatchEvent(new CustomEvent('map-zoom-out'));
        speak('Zooming out map coordinates', language);
        onTriggerToast('Map zoom expanded', 'success');
        addLog(text, 'Tier 1 Command', 'Expanded geospatial map viewport (zoom-out)');
        return;
      }
    }

    // Command: Navigation routes
    const navTable: { phrases: string[]; tab: string; speakEn: string; speakKn: string }[] = [
      {
        phrases: ['dashboard', 'ಡೆಸ್ಕ್‌ಟಾಪ್', 'ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌'],
        tab: 'dashboard',
        speakEn: 'Opening tactical dashboard',
        speakKn: 'ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ ತೆರೆಯಲಾಗುತ್ತಿದೆ'
      },
      {
        phrases: ['ask', 'question', 'co-pilot', 'chat', 'ಚಾಟ್', 'ಪ್ರಶ್ನೆ'],
        tab: 'aiChat',
        speakEn: 'Opening AI Netra chat assistant',
        speakKn: 'ನೇತ್ರ ಚಾಟ್ ವಿಭಾಗವನ್ನು ತೆರೆಯಲಾಗುತ್ತಿದೆ'
      },
      {
        phrases: ['network graph', 'network', 'syndicate', 'ನೆಟ್‌ವರ್ಕ್', 'ಸಿಂಡಿಕೇಟ್'],
        tab: 'networkGraph',
        speakEn: 'Retrieving syndicate network graph',
        speakKn: 'ಸಿಂಡಿಕೇಟ್ ಜಾಲಬಂಧ ತೆರೆಯಲಾಗುತ್ತಿದೆ'
      },
      {
        phrases: ['analytics', 'crime analytic', 'ವರದಿ', 'ಅನಲಿಟಿಕ್ಸ್'],
        tab: 'crimeAnalytics',
        speakEn: 'Opening crime analytics dashboard',
        speakKn: 'ಕ್ರೈಮ್ ಅನಲಿಟಿಕ್ಸ್ ತೆರೆಯಲಾಗುತ್ತಿದೆ'
      },
      {
        phrases: ['map', 'hotspot', 'ಮ್ಯಾಪ್', 'ಹಾಟ್‌ಸ್ಪಾಟ್'],
        tab: 'mapHotspot',
        speakEn: 'Displaying geospatial threat maps',
        speakKn: 'ಹಾಟ್‌ಸ್ಪಾಟ್ ಮ್ಯಾಪ್ ತೆರೆಯಲಾಗುತ್ತಿದೆ'
      },
      {
        phrases: ['sociological', 'social', 'ಸಾಮಾಜಿಕ', 'ಒಳನೋಟಗಳು'],
        tab: 'sociological',
        speakEn: 'Opening sociological insight filters',
        speakKn: 'ಸಾಮಾಜಿಕ ಒಳನೋಟಗಳು ವಿಭಾಗ'
      },
      {
        phrases: ['financial', 'trail', 'money', 'ಹಣಕಾಸು', 'ವಹಿವಾಟು'],
        tab: 'financialTrail',
        speakEn: 'Accessing secure financial ledger',
        speakKn: 'ಹಣಕಾಸು ವಹಿವಾಟು ವಿಭಾಗ ತೆರೆಯಲಾಗುತ್ತಿದೆ'
      },
      {
        phrases: ['alerts', 'warning', 'ಎಚ್ಚರಿಕೆ', 'ಅಲರ್ಟ್'],
        tab: 'alertsCenter',
        speakEn: 'Opening active warning alerts desk',
        speakKn: 'ಅಲರ್ಟ್ ಕಮಾಂಡ್ ತೆರೆಯಲಾಗುತ್ತಿದೆ'
      },
      {
        phrases: ['governance', 'audit', 'ಖಾತರಿ', 'ಆಡಿಟ್'],
        tab: 'governanceAudit',
        speakEn: 'Retrieving statutory governance logs',
        speakKn: 'ಗವರ್ನೆನ್ಸ್ ಲಾಗ್‌ಗಳನ್ನು ಲೋಡ್ ಮಾಡಲಾಗುತ್ತಿದೆ'
      },
      {
        phrases: ['reports', 'mis', 'ವರದಿಗಳು'],
        tab: 'reportsMis',
        speakEn: 'Loading MIS operational briefings',
        speakKn: 'ವರದಿಗಳ ಕೇಂದ್ರವನ್ನು ತೆರೆಯಲಾಗುತ್ತಿದೆ'
      },
      {
        phrases: ['state command', 'state overview', 'ರಾಜ್ಯ', 'ಕಮಾಂಡ್'],
        tab: 'stateCommand',
        speakEn: 'Connecting to State Command Center',
        speakKn: 'ರಾಜ್ಯ ಪೊಲೀಸ್ ಪ್ರಧಾನ ಕಚೇರಿ ಸಂಪರ್ಕಿಸಲಾಗುತ್ತಿದೆ'
      },
      {
        phrases: ['settings', 'ಸೆಟ್ಟಿಂಗ್ಸ್'],
        tab: 'settings',
        speakEn: 'Opening system settings configuration',
        speakKn: 'ಸಿಸ್ಟಮ್ ಸೆಟ್ಟಿಂಗ್ಸ್ ತೆರೆಯಲಾಗುತ್ತಿದೆ'
      }
    ];

    for (const item of navTable) {
      if (item.phrases.some(p => cleanText.includes(p))) {
        setCurrentTab(item.tab);
        speak(language === 'en' ? item.speakEn : item.speakKn, language);
        onTriggerToast(language === 'en' ? item.speakEn : item.speakKn, 'success');
        
        // If chat screen, focus input
        if (item.tab === 'aiChat') {
          setTimeout(() => {
            window.dispatchEvent(new CustomEvent('focus-chat-input'));
          }, 250);
        }
        addLog(text, 'Tier 1 Command', `Navigated workspace tab to: ${item.tab}`);
        return;
      }
    }

    // Go back navigation
    if (cleanText.includes('go back') || cleanText.includes('back') || cleanText.includes('ಹಿಂದೆ')) {
      speak('Navigating back', language);
      window.history.back();
      onTriggerToast('Navigating back...', 'info');
      addLog(text, 'Tier 1 Command', 'Executed go back action');
      return;
    }

    // Command: Show offender profile [name]
    if (cleanText.includes('offender') || cleanText.includes('profile') || cleanText.includes('suspect') || cleanText.includes('subject') || cleanText.includes('ಆರೋಪಿ') || cleanText.includes('ಪ್ರೊಫೈಲ್')) {
      let matchedId = '';
      let matchedName = '';
      
      if (cleanText.includes('suresh') || cleanText.includes('ಸುರೇಶ್') || cleanText.includes('gooli') || cleanText.includes('ಗೂಳಿ')) {
        matchedId = 'CCTNS-KA-847291';
        matchedName = 'Suresh M.';
      } else if (cleanText.includes('ramesh') || cleanText.includes('ರಮೇಶ್') || cleanText.includes('gowda') || cleanText.includes('ಗೌಡ')) {
        matchedId = 'CCTNS-KA-991204';
        matchedName = 'Ramesh Gowda';
      } else if (cleanText.includes('anand') || cleanText.includes('ಆನಂದ್')) {
        matchedId = 'CCTNS-KA-776102';
        matchedName = 'Anand Gowda';
      }

      if (matchedId && setSelectedOffenderId) {
        setSelectedOffenderId(matchedId);
        setCurrentTab('offenderRisk');
        const speakMsg = language === 'en' ? `Opening profile for ${matchedName}` : `${matchedName} ರವರ ಅಪರಾಧ ವಿವರ ತೋರಿಸಲಾಗುತ್ತಿದೆ`;
        speak(speakMsg, language);
        onTriggerToast(speakMsg, 'success');
        addLog(text, 'Tier 1 Command', `Loaded Offender Profile for ${matchedName} (${matchedId})`);
        return;
      }
    }

    // Command: Open case [id] / Timeline case [id]
    if (cleanText.includes('case') || cleanText.includes('ಪ್ರಕರಣ') || cleanText.includes('timeline') || cleanText.includes('ಟೈಮ್‌ಲೈನ್')) {
      let matchedCase = 'C-001';
      if (cleanText.includes('2') || cleanText.includes('two') || cleanText.includes('ಎರಡು')) {
        matchedCase = 'C-002';
      } else if (cleanText.includes('3') || cleanText.includes('three') || cleanText.includes('ಮೂರು')) {
        matchedCase = 'C-003';
      }

      setSelectedCaseId(matchedCase);
      if (cleanText.includes('timeline') || cleanText.includes('ಟೈಮ್‌ಲೈನ್') || cleanText.includes('ಚಲನಚಿತ್ರ')) {
        setCurrentTab('timeline');
        const speakMsg = language === 'en' ? `Opening timeline for case ${matchedCase}` : `ಪ್ರಕರಣ ${matchedCase} ರ ಚಾಲನಾ ವಿವರ ತೆರೆಯಲಾಗುತ್ತಿದೆ`;
        speak(speakMsg, language);
        onTriggerToast(speakMsg, 'success');
        addLog(text, 'Tier 1 Command', `Navigated to Timeline screen for Case ${matchedCase}`);
      } else {
        setCurrentTab('caseDetails');
        const speakMsg = language === 'en' ? `Displaying details for case ${matchedCase}` : `ಪ್ರಕರಣ ${matchedCase} ವಿವರ ತೋರಿಸಲಾಗುತ್ತಿದೆ`;
        speak(speakMsg, language);
        onTriggerToast(speakMsg, 'success');
        addLog(text, 'Tier 1 Command', `Opened Case Details panel for Case ${matchedCase}`);
      }
      return;
    }

    // Command: Export report (Confirm before action)
    if (cleanText.includes('export') || cleanText.includes('pdf') || cleanText.includes('ವರದಿ ಡೌನ್‌ಲೋಡ್') || cleanText.includes('ರಫ್ತು')) {
      const promptEn = 'Generate standard PDF compilation report for current view? Speak yes or confirm to download.';
      const promptKn = 'ವರದಿಯನ್ನು ಡೌನ್‌ಲೋಡ್ ಮಾಡಲು ಖಚಿತಪಡಿಸಿ? ಹೌದು ಅಥವಾ ಖಚಿತ ಎಂದು ಹೇಳಿ.';
      
      setPendingAction({
        type: 'export',
        promptEn,
        promptKn,
        action: () => {
          onDownloadPDF();
          speak(language === 'en' ? 'PDF compiled successfully.' : 'ಪಿಡಿಎಫ್ ವರದಿಯನ್ನು ರಫ್ತು ಮಾಡಲಾಗಿದೆ.', language);
        }
      });

      speak(language === 'en' ? promptEn : promptKn, language);
      onTriggerToast(language === 'en' ? 'Awaiting export confirmation...' : 'ವರದಿ ರಫ್ತು ಖಚಿತಪಡಿಸಲು ಕಾಯಲಾಗುತ್ತಿದೆ...', 'warning');
      addLog(text, 'Tier 1 Command', 'Triggered Export Report validation flow (Awaiting yes/no)');
      return;
    }

    // Command: Monitor subject (Confirm before action)
    if (cleanText.includes('monitor') || cleanText.includes('ಕಣ್ಗಾವಲು')) {
      const promptEn = 'Initiate real-time geo-tracking audit on active suspect? Speak yes or confirm.';
      const promptKn = 'ಆರೋಪಿಯ ಮೇಲೆ ನೈಜ-ಸಮಯದ ನಿಗಾ ಇಡುವುದನ್ನು ಖಚಿತಪಡಿಸಿ? ಹೌದು ಎಂದು ಹೇಳಿ.';
      
      setPendingAction({
        type: 'monitor',
        promptEn,
        promptKn,
        action: () => {
          onTriggerToast(language === 'en' ? 'Subject tracker successfully deployed.' : 'ಆರೋಪಿ ನಿಗಾ ವ್ಯವಸ್ಥೆ ಸಕ್ರಿಯಗೊಳಿಸಲಾಗಿದೆ.', 'success');
          speak(language === 'en' ? 'Tracking active.' : 'ಕಣ್ಗಾವಲು ಸಕ್ರಿಯಗೊಳಿಸಲಾಗಿದೆ.', language);
        }
      });

      speak(language === 'en' ? promptEn : promptKn, language);
      onTriggerToast(language === 'en' ? 'Awaiting tracking deployment confirmation...' : 'ಟ್ರ್ಯಾಕರ್ ಸಕ್ರಿಯಗೊಳಿಸಲು ಖಚಿತ ಪಡಿಸಿ...', 'warning');
      addLog(text, 'Tier 1 Command', 'Triggered Suspect Tracking validation flow (Awaiting yes/no)');
      return;
    }

    // Command: Update alert/status (Confirm before action)
    if (cleanText.includes('flag') || cleanText.includes('escalate') || cleanText.includes('ಮುಚ್ಚು') || cleanText.includes('close')) {
      const promptEn = 'Change investigation milestone registry and escalate? Speak yes or confirm.';
      const promptKn = 'ತನಿಖಾ ವಿವರಗಳನ್ನು ಮೇಲಾಧಿಕಾರಿಗಳಿಗೆ ಕಳುಹಿಸಲು ಖಚಿತಪಡಿಸಿ?';
      
      setPendingAction({
        type: 'status_change',
        promptEn,
        promptKn,
        action: () => {
          onTriggerToast(language === 'en' ? 'Investigation dossier updated.' : 'ವರದಿ ಅಪ್‌ಡೇಟ್ ಮಾಡಲಾಗಿದೆ.', 'success');
          speak(language === 'en' ? 'Dossier escalated successfully.' : 'ದಸ್ತಾವೇಜು ಅಪ್‌ಡೇಟ್ ಮಾಡಲಾಗಿದೆ.', language);
        }
      });

      speak(language === 'en' ? promptEn : promptKn, language);
      addLog(text, 'Tier 1 Command', 'Triggered Dossier Escalation validation flow (Awaiting yes/no)');
      return;
    }



    // 3. Fallback: Free form AI Chat Forwarding
    speak(language === 'en' ? 'Searching Netra intelligence databases' : 'ನೇತ್ರ ದತ್ತಸಂಚಯ ಹುಡುಕಲಾಗುತ್ತಿದೆ', language);
    setCurrentTab('aiChat');
    onTriggerToast(language === 'en' ? `Query routed to Netra Assistant: "${text}"` : `ಪ್ರಶ್ನೆಯನ್ನು ನೇತ್ರ ಸಹಾಯಕನಿಗೆ ರವಾನಿಸಲಾಗಿದೆ: "${text}"`, 'info');

    // Store voice query to execute automatically in AIChatScreen
    (window as any).pendingVoiceQuery = text;
    window.dispatchEvent(new CustomEvent('pending-voice-query', { detail: { query: text } }));
    addLog(text, 'Fallback (AI Chat)', `Routed query to conversational AI co-pilot`);
  };

  // Wire global trigger to window so decorative chat inputs can call it
  useEffect(() => {
    (window as any).triggerGlobalVoice = () => {
      startListening();
    };
    (window as any).isGlobalVoiceListening = isListening;

    window.dispatchEvent(new CustomEvent('global-voice-status', { detail: { isListening } }));

    return () => {
      delete (window as any).triggerGlobalVoice;
      delete (window as any).isGlobalVoiceListening;
    };
  }, [isListening, language, voiceRecognitionBackend]);

  // Handle custom assistant messages speaking back automatically if triggered by voice
  useEffect(() => {
    const handleVoiceSpeak = (e: any) => {
      const textToSpeak = e.detail?.text;
      if (textToSpeak) {
        speak(textToSpeak, language);
      }
    };
    window.addEventListener('speak-voice-response', handleVoiceSpeak);
    return () => {
      window.removeEventListener('speak-voice-response', handleVoiceSpeak);
    };
  }, [language, isMuted]);

  return (
    <div className="fixed bottom-6 right-6 z-[9999] flex flex-col items-end gap-3 font-sans">
      
      {/* Transcript Caption Bar (Visible above button while listening) */}
      {isListening && (
        <div className="bg-slate-950/95 border-2 border-red-500/80 p-3.5 rounded-xl shadow-2xl max-w-sm text-xs leading-normal animate-slideUp">
          <div className="flex items-center justify-between border-b border-slate-900 pb-1.5 mb-2 gap-4">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-ping"></span>
              <span className="font-mono text-[9px] font-bold text-red-500 uppercase tracking-widest">ACTIVE VOICE INTERCEPTOR</span>
            </div>
            <span className="text-[8px] font-mono text-slate-500 uppercase">{language === 'kn' ? 'ಕನ್ನಡ' : 'en-IN'}</span>
          </div>
          
          {/* Waveform graphic inside caption bar */}
          <div className="flex items-center justify-center gap-1 h-6 mb-2 bg-slate-900/50 rounded p-1">
            {bars.map((height, idx) => (
              <div
                key={idx}
                className="w-1 bg-red-500 rounded-full transition-all duration-150"
                style={{ height: `${height}px` }}
              ></div>
            ))}
          </div>

          <p className="text-white font-medium italic">
            {transcript || (language === 'en' ? 'Start speaking commands...' : 'ಆದೇಶ ನೀಡಲು ಮಾತನಾಡಲು ಪ್ರಾರಂಭಿಸಿ...')}
          </p>
        </div>
      )}

      {/* Confirmation Modal overlay near mic */}
      {pendingAction && (
        <div className="bg-slate-950/95 border-2 border-amber-500 p-3.5 rounded-xl shadow-2xl max-w-sm text-xs leading-normal animate-slideUp">
          <div className="flex items-center gap-1.5 border-b border-slate-900 pb-1.5 mb-2">
            <span className="material-symbols-outlined text-amber-500 text-sm">warning</span>
            <span className="font-mono text-[9px] font-bold text-amber-500 uppercase tracking-widest">COMMAND CONFIRMATION</span>
          </div>
          <p className="text-slate-100 font-medium mb-3">
            {language === 'en' ? pendingAction.promptEn : pendingAction.promptKn}
          </p>
          <div className="flex gap-2">
            <button
              onClick={() => {
                pendingAction.action();
                setPendingAction(null);
              }}
              className="flex-1 py-1.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded text-[10px] uppercase transition-colors cursor-pointer"
            >
              Confirm / ಹೌದು
            </button>
            <button
              onClick={() => {
                const msg = language === 'en' ? 'Action cancelled.' : 'ಕ್ರಿಯೆಯನ್ನು ರದ್ದುಗೊಳಿಸಲಾಗಿದೆ.';
                speak(msg, language);
                onTriggerToast(msg, 'info');
                setPendingAction(null);
              }}
              className="flex-1 py-1.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 font-bold rounded text-[10px] uppercase transition-colors cursor-pointer"
            >
              Cancel / ಅಲ್ಲ
            </button>
          </div>
        </div>
      )}

      {/* Voice Diagnostic Overlay Panel */}
      {showDiagnostics && (
        <div className="bg-slate-950/95 border-2 border-slate-800 p-4 rounded-xl shadow-2xl w-[450px] max-w-lg text-xs leading-normal animate-slideUp overflow-hidden max-h-[500px] flex flex-col mb-2">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2 mb-3">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-indigo-500 animate-pulse"></span>
              <span className="font-mono text-[10px] font-bold text-indigo-400 uppercase tracking-widest">NEURAL VOICE PIPELINE TELEMETRY</span>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  setDiagnosticLogs([
                    {
                      id: 'cleared',
                      timestamp: new Date().toLocaleTimeString(),
                      text: 'LOGS PURGED',
                      matchStatus: 'System',
                      actionTaken: 'Diagnostic database truncated.'
                    }
                  ]);
                  onTriggerToast('Voice diagnostics cleared.', 'info');
                }}
                className="p-1 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-400 hover:text-red-400 rounded transition-colors text-[9px] font-mono flex items-center gap-1 cursor-pointer"
                title="Clear Logs"
              >
                <span className="material-symbols-outlined text-[12px] block">delete_sweep</span>
              </button>
              <button
                onClick={() => setShowDiagnostics(false)}
                className="p-1 text-slate-500 hover:text-slate-300 transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-sm block">close</span>
              </button>
            </div>
          </div>

          {/* Diagnostics Metadata Dashboard */}
          <div className="grid grid-cols-2 gap-2 mb-3 font-mono text-[10px] text-slate-400 bg-slate-900/40 p-2 rounded border border-slate-900">
            <div>
              <span className="text-slate-500">ENGINE STATUS:</span>{' '}
              <span className={voiceRecognitionBackend === 'native' ? 'text-emerald-400' : 'text-indigo-400'}>
                {voiceRecognitionBackend === 'native' ? 'Web Speech API (Native)' : 'Gemini Orchestrator'}
              </span>
            </div>
            <div>
              <span className="text-slate-500">STREAM LANGUAGE:</span>{' '}
              <span className="text-blue-400 uppercase">{language === 'kn' ? 'Kannada (kn-IN)' : 'English (en-IN)'}</span>
            </div>
            <div>
              <span className="text-slate-500">SENSORS:</span>{' '}
              <span className={isListening ? 'text-red-400 animate-pulse' : 'text-slate-500'}>
                {isListening ? '● RECORDING/INTERCEPTING' : '○ STANDBY'}
              </span>
            </div>
            <div>
              <span className="text-slate-500">COMM_HISTORY:</span>{' '}
              <span className="text-indigo-300 font-bold">{diagnosticLogs.length} active logs</span>
            </div>
          </div>

          {/* Telemetry scroll panel */}
          <div className="overflow-y-auto space-y-2.5 flex-1 pr-1 scrollbar-thin scrollbar-thumb-slate-800 scrollbar-track-transparent">
            {diagnosticLogs.map((log) => {
              // Badge color style selector
              let badgeStyle = 'bg-slate-800 text-slate-300 border-slate-700';
              if (log.matchStatus === 'System') {
                badgeStyle = 'bg-slate-900 text-emerald-400 border-emerald-500/20';
              } else if (log.matchStatus === 'Confirmation') {
                badgeStyle = 'bg-emerald-950/40 text-emerald-400 border-emerald-500/20';
              } else if (log.matchStatus === 'Action Command') {
                badgeStyle = 'bg-teal-950/40 text-teal-400 border-teal-500/20';
              } else if (log.matchStatus === 'Tier 1 Command') {
                badgeStyle = 'bg-blue-950/40 text-blue-400 border-blue-500/20';
              } else if (log.matchStatus === 'Fallback (AI Chat)') {
                badgeStyle = 'bg-amber-950/40 text-amber-400 border-amber-500/20';
              }

              return (
                <div key={log.id} className="bg-slate-900/50 hover:bg-slate-900/80 border border-slate-900 p-2.5 rounded-lg transition-colors font-sans">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="font-mono text-[9px] text-slate-500">{log.timestamp}</span>
                    <span className={`text-[8px] font-mono px-1.5 py-0.5 rounded border uppercase tracking-widest ${badgeStyle}`}>
                      {log.matchStatus}
                    </span>
                  </div>

                  <div className="space-y-1">
                    <div>
                      <span className="text-[9px] font-mono text-slate-500 block uppercase leading-none">Audio Phrase:</span>
                      <p className="text-white text-xs font-semibold italic mt-0.5">
                        "{log.text}"
                      </p>
                    </div>

                    <div className="pt-1 mt-1 border-t border-slate-900/50 flex items-start gap-1">
                      <span className="text-indigo-400 font-mono text-[10px] mt-0.5">❯</span>
                      <div className="flex-1">
                        <span className="text-[8px] font-mono text-indigo-400/80 uppercase block leading-none">Pipeline Resolution:</span>
                        <p className="text-slate-300 text-xs mt-0.5">
                          {log.actionTaken}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Quick tips list */}
          <div className="mt-2 pt-2 border-t border-slate-900 font-mono text-[9px] text-slate-500 flex justify-between">
            <span>SAY: "dashboard", "add alert", "add evidence"</span>
            <span>NETRA PIPELINE v2.5</span>
          </div>
        </div>
      )}

      {/* Control console row */}
      <div className="flex items-center gap-2">
        {/* Voice Diagnostics Toggle button */}
        <button
          onClick={() => setShowDiagnostics(prev => !prev)}
          className={`p-2.5 rounded-full border shadow-xl cursor-pointer transition-all ${
            showDiagnostics 
              ? 'bg-indigo-950/90 border-indigo-500 text-indigo-400 hover:text-indigo-300' 
              : 'bg-slate-900/90 border-slate-800 text-slate-400 hover:text-slate-300'
          }`}
          title="Toggle Voice Diagnostics Panel"
        >
          <span className="material-symbols-outlined text-base block">
            terminal
          </span>
        </button>

        {/* Mute toggle button */}
        <button
          onClick={() => {
            const next = !isMuted;
            setIsMuted(next);
            onTriggerToast(
              next 
                ? 'Voice output synthesization muted.' 
                : 'Voice output synthesization enabled.', 
              'info'
            );
          }}
          className={`p-2.5 rounded-full border shadow-xl cursor-pointer transition-all ${
            isMuted 
              ? 'bg-slate-950 border-slate-800 text-slate-500 hover:text-slate-400' 
              : 'bg-slate-900/90 border-slate-800 text-teal-400 hover:text-teal-300'
          }`}
          title={isMuted ? 'Unmute voice' : 'Mute voice'}
        >
          <span className="material-symbols-outlined text-base block">
            {isMuted ? 'volume_off' : 'volume_up'}
          </span>
        </button>

        {/* Global Floating Mic Button */}
        <button
          onClick={startListening}
          className={`w-14 h-14 rounded-full flex items-center justify-center border shadow-2xl transition-all duration-300 relative group cursor-pointer ${
            isListening
              ? 'bg-red-500/15 border-red-500 text-red-500 shadow-lg shadow-red-500/20 scale-105'
              : 'bg-[#2f4cb5]/90 border-blue-500 hover:bg-[#3c5cd9] text-white hover:scale-105'
          }`}
          title="Voice Control Command (Push-to-Talk)"
        >
          {isListening && (
            <span className="absolute inset-0 rounded-full border border-red-500 animate-ping opacity-70"></span>
          )}
          <span className="material-symbols-outlined text-2xl block">
            {isListening ? 'stop' : 'mic'}
          </span>
        </button>
      </div>

    </div>
  );
}
