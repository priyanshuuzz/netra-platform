import React, { useState } from 'react';
import { translations } from '../translations';
import { Language, InvestigativeNode, NodeLink, Transaction } from '../types';

interface AICaseAssistantProps {
  language: Language;
  onImportDossiers: (data: {
    nodes: InvestigativeNode[];
    links: NodeLink[];
    transactions: Transaction[];
  }) => void;
}

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

export default function AICaseAssistant({ language, onImportDossiers }: AICaseAssistantProps) {
  const t = translations[language];

  // Report extraction states
  const [reportText, setReportText] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<any | null>(null);
  const [errorMessage, setErrorMessage] = useState('');

  // Chatbot states
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content: language === 'en' 
        ? 'Awaiting directive. I am trained in cell-telemetry networks, laundering patterns, and ANPR triangulation. How can I assist your team?'
        : 'في الخدمة. أنا مدرب على تحليل اتصالات الأبراج الخلوية، تتبع مسارات غسيل الأموال، والتكامل الرقمي لشبكات رصد لوحات المركبات. كيف يمكنني مساعدة فريق التحقيق الخاص بك اليوم؟',
    },
  ]);
  const [chatInput, setChatInput] = useState('');
  const [isChatLoading, setIsChatLoading] = useState(false);

  // Trigger Gemini Analysis
  const handleAnalyzeReport = async () => {
    if (!reportText.trim()) return;
    setIsAnalyzing(true);
    setErrorMessage('');
    setAnalysisResult(null);

    try {
      const response = await fetch('https://netra-platform-60078507945.development.catalystserverless.in/server/gemini-analyze/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ report: reportText, language }),
      });

      if (!response.ok) {
        throw new Error('Analysis failed or backend key not configured.');
      }

      const data = await response.json();
      setAnalysisResult(data);

      // Perform the automatic state import to the active graph and ledger!
      if (data.nodes && Array.isArray(data.nodes)) {
        onImportDossiers({
          nodes: data.nodes,
          links: data.links || [],
          transactions: data.transactions || [],
        });
      }
    } catch (err: any) {
      setErrorMessage(err?.message || 'Failed to process forensic document.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  // Trigger Chatbot submit
  const handleSendChatMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim() || isChatLoading) return;

    const userMsgText = chatInput;
    setChatInput('');

    const newUserMsg: ChatMessage = {
      id: `msg_${Date.now()}`,
      role: 'user',
      content: userMsgText,
    };

    setChatMessages((prev) => [...prev, newUserMsg]);
    setIsChatLoading(true);

    try {
      const chatHistoryForBackend = [...chatMessages, newUserMsg].map((m) => ({
        role: m.role,
        content: m.content,
      }));

      const response = await fetch('https://netra-platform-60078507945.development.catalystserverless.in/server/gemini-chat/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: chatHistoryForBackend, language }),
      });

      if (!response.ok) {
        throw new Error('Chatbot service is unreachable.');
      }

      const data = await response.json();

      setChatMessages((prev) => [
        ...prev,
        {
          id: `reply_${Date.now()}`,
          role: 'assistant',
          content: data.reply || 'Analysis completed with zero indicators flag.',
        },
      ]);
    } catch (err) {
      setChatMessages((prev) => [
        ...prev,
        {
          id: `err_${Date.now()}`,
          role: 'assistant',
          content: language === 'en' 
            ? 'Error connecting to Gemini backend. System fallback response triggered: We recommend immediate ANPR alert check for S-Class vehicles.'
            : 'فشل الاتصال بخادم نيترا الذكي. توصية النظام الفورية: نوصي بإدراج أرقام لوحات المركبات فئة S في قائمة الترقب الساخنة.',
        },
      ]);
    } finally {
      setIsChatLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="border-b border-outline-variant pb-6">
        <h2 className="text-2xl font-sans font-bold text-white tracking-tight flex items-center gap-2">
          <span className="material-symbols-outlined text-primary text-3xl">smart_toy</span>
          {t.aiHeader}
        </h2>
        <p className="text-[#c6c5d4] text-xs mt-1">{t.aiDesc}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Left Column: Intelligence Parser */}
        <div className="bg-surface-container p-5 rounded-xl border border-outline-variant flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-primary font-bold text-xs font-mono uppercase tracking-wider">
              <span className="material-symbols-outlined text-sm">edit_document</span>
              <span>{language === 'en' ? 'RAW FIELD INTELLIGENCE FEED' : 'تلقيم البيانات الميدانية غير المهيكلة'}</span>
            </div>
            
            <textarea
              id="raw-intel-textarea"
              rows={6}
              placeholder={t.aiPlaceholder}
              value={reportText}
              onChange={(e) => setReportText(e.target.value)}
              className="w-full bg-surface-container-lowest border border-outline-variant text-white text-xs p-3.5 rounded-lg focus:border-primary outline-none transition-all placeholder-outline/40 leading-relaxed font-sans"
            />
            
            <div className="text-[10px] text-outline italic leading-normal">
              💡 {language === 'en'
                ? 'Tip: Paste transcripts of burner phone intercepts or banking cash flow transfers. Gemini extracts nodes and maps connections directly on the active Link Graph and Financial Ledger!'
                : 'نصيحة: الصق محاضر اعتراض الهواتف المشبوهة أو تفاصيل حوالات نقدية عابرة للحدود. يقوم نظام نيترا تلقائياً باستخلاص الكيانات ورسم العلاقات في تبويبات المخطط الشبكي والتحليل المالي!'}
            </div>
          </div>

          <div className="space-y-3">
            <button
              id="btn-analyze-report"
              onClick={handleAnalyzeReport}
              disabled={isAnalyzing || !reportText.trim()}
              className={`w-full py-2.5 rounded-lg text-xs font-sans font-bold transition-all flex items-center justify-center gap-2 ${
                isAnalyzing || !reportText.trim()
                  ? 'bg-surface-container-high text-outline cursor-not-allowed border border-outline-variant/40'
                  : 'bg-primary hover:bg-[#8690ee] text-on-primary shadow-lg shadow-primary/10'
              }`}
            >
              {isAnalyzing ? (
                <>
                  <span className="w-4 h-4 rounded-full border-2 border-on-primary border-t-transparent animate-spin"></span>
                  <span>{t.processing}</span>
                </>
              ) : (
                <>
                  <span className="material-symbols-outlined text-sm">neurology</span>
                  <span>{t.processReport}</span>
                </>
              )}
            </button>

            {errorMessage && (
              <div className="bg-error/10 border border-error/20 p-3 rounded-lg text-xs font-mono text-[#ffb4ab]">
                ⚠ {errorMessage}
              </div>
            )}
          </div>

          {/* Extracted results visualization */}
          {analysisResult && (
            <div className="bg-surface-container-low p-4 rounded-lg border border-primary/20 space-y-3 mt-4 animate-fadeIn">
              <div className="flex items-center justify-between border-b border-outline-variant/50 pb-2">
                <span className="text-[10px] font-mono text-[#8690ee] font-bold tracking-wider uppercase">
                  {t.extractedEntities} ({analysisResult.nodes?.length || 0})
                </span>
                <span className="px-2 py-0.5 bg-tertiary/10 text-tertiary border border-tertiary/20 rounded text-[9px] font-mono font-bold uppercase">
                  ✓ AUTO-MERGED TO CASE
                </span>
              </div>

              {/* Extracted list */}
              <div className="flex flex-wrap gap-2 max-h-[100px] overflow-y-auto pr-1">
                {analysisResult.nodes?.map((node: any) => (
                  <span
                    key={node.id}
                    className="inline-flex items-center gap-1 px-2.5 py-1 bg-surface-container-lowest text-[10px] text-white rounded-md border border-outline-variant/40 font-mono"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                    <span>{node.label}</span>
                    <span className="text-error font-bold">({node.riskScore})</span>
                  </span>
                ))}
              </div>

              {/* Strategic Investigative Avenues */}
              <div className="space-y-1.5 pt-2 border-t border-outline-variant/40">
                <span className="text-[10px] font-mono text-[#ffd799] font-bold tracking-wider uppercase block">
                  {t.suggestedAvenues}
                </span>
                <ul className="space-y-1.5 text-[11px] text-[#c6c5d4] pl-4 list-disc list-inside">
                  {analysisResult.avenues?.map((av: string, i: number) => (
                    <li key={i}>{av}</li>
                  ))}
                </ul>
              </div>

              {/* High-level analysis */}
              <p className="text-[11px] font-sans text-white/80 leading-relaxed italic bg-surface-container-high p-2.5 rounded border border-outline-variant/30">
                "{analysisResult.analysis}"
              </p>
            </div>
          )}
        </div>

        {/* Right Column: AI Interactive Investigator Chatbot */}
        <div className="bg-surface-container p-5 rounded-xl border border-outline-variant flex flex-col h-[520px]">
          <div className="flex items-center gap-2.5 border-b border-outline-variant pb-3 mb-4">
            <span className="material-symbols-outlined text-[#ffd799] text-2xl pulse-amber rounded-full p-1 bg-[#ffd799]/10">
              support_agent
            </span>
            <div>
              <h3 className="font-sans font-bold text-white text-sm">{t.aiChatbot}</h3>
              <p className="text-[9px] font-mono text-outline tracking-widest uppercase">OPERATIONS ASSIST PROTOCOL</p>
            </div>
          </div>

          {/* Message History */}
          <div className="flex-1 overflow-y-auto space-y-3 pr-2 mb-4" id="chat-messages-container">
            {chatMessages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col max-w-[85%] ${
                  msg.role === 'user' ? 'self-end ml-auto items-end' : 'self-start mr-auto items-start'
                }`}
              >
                {/* Sender badge */}
                <span className="text-[9px] font-mono text-outline mb-0.5">
                  {msg.role === 'user' ? 'INVESTIGATOR' : 'NETRA AI'}
                </span>

                {/* Bubble */}
                <div
                  className={`p-3 rounded-xl text-xs leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-primary text-on-primary rounded-tr-none'
                      : 'bg-surface-container-low text-white rounded-tl-none border border-outline-variant/40'
                  }`}
                >
                  <p className="whitespace-pre-wrap">{msg.content}</p>
                </div>
              </div>
            ))}

            {isChatLoading && (
              <div className="flex items-center gap-2 bg-surface-container-low p-3 rounded-lg border border-outline-variant/30 self-start mr-auto max-w-[120px]">
                <span className="w-1.5 h-1.5 bg-[#ffd799] rounded-full animate-bounce"></span>
                <span className="w-1.5 h-1.5 bg-[#ffd799] rounded-full animate-bounce delay-100"></span>
                <span className="w-1.5 h-1.5 bg-[#ffd799] rounded-full animate-bounce delay-200"></span>
              </div>
            )}
          </div>

          {/* Message Input bar */}
          <form onSubmit={handleSendChatMessage} className="flex gap-2 border-t border-outline-variant/60 pt-3">
            <input
              type="text"
              placeholder={t.chatPlaceholder}
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              disabled={isChatLoading}
              className="flex-1 bg-surface-container-lowest border border-outline-variant text-white text-xs px-3.5 py-2 rounded-lg focus:border-primary outline-none transition-all placeholder-outline/50 font-sans"
            />
            <button
              type="submit"
              disabled={!chatInput.trim() || isChatLoading}
              className={`px-4 bg-primary text-on-primary text-xs font-bold rounded-lg hover:bg-[#8690ee] transition-all flex items-center gap-1.5 shadow shadow-primary/10 ${
                !chatInput.trim() || isChatLoading ? 'opacity-50 cursor-not-allowed' : ''
              }`}
            >
              <span>{t.send}</span>
              <span className="material-symbols-outlined text-sm">send</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
