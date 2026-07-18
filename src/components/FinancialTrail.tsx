import React, { useState } from 'react';
import { translations } from '../translations';
import { Transaction, Language } from '../types';

interface FinancialTrailProps {
  language: Language;
  transactions: Transaction[];
  onAddTransaction: (tx: Transaction) => void;
  onDeleteTransaction: (id: string) => void;
}

export default function FinancialTrail({
  language,
  transactions,
  onAddTransaction,
  onDeleteTransaction,
}: FinancialTrailProps) {
  const t = translations[language];

  // Filters
  const [filterFlagged, setFilterFlagged] = useState(false);
  const [searchAccount, setSearchAccount] = useState('');

  // Form states
  const [showAddForm, setShowAddForm] = useState(false);
  const [sourceAcc, setSourceAcc] = useState('');
  const [sourceName, setSourceName] = useState('');
  const [targetAcc, setTargetAcc] = useState('');
  const [targetName, setTargetName] = useState('');
  const [amount, setAmount] = useState('');
  const [risk, setRisk] = useState<'high' | 'medium' | 'low'>('medium');
  const [reason, setReason] = useState('');

  // Filter implementation
  const filteredTxs = transactions.filter((tx) => {
    const matchesFlag = !filterFlagged || tx.riskRating === 'high';
    const matchesSearch = 
      tx.sourceAccount.toLowerCase().includes(searchAccount.toLowerCase()) ||
      tx.sourceName.toLowerCase().includes(searchAccount.toLowerCase()) ||
      tx.targetAccount.toLowerCase().includes(searchAccount.toLowerCase()) ||
      tx.targetName.toLowerCase().includes(searchAccount.toLowerCase());
    return matchesFlag && matchesSearch;
  });

  // Calculate statistics
  const totalAmountFlown = transactions.reduce((acc, curr) => acc + curr.amount, 0);
  const flaggedCount = transactions.filter((tx) => tx.riskRating === 'high').length;

  const handleCreateTx = (e: React.FormEvent) => {
    e.preventDefault();
    if (!sourceAcc || !targetAcc || !amount) return;

    const newTx: Transaction = {
      id: `tx_${Date.now()}`,
      sourceAccount: sourceAcc,
      sourceName: sourceName || 'Anonymous Corporate Corp',
      targetAccount: targetAcc,
      targetName: targetName || 'Shell Recipient Co.',
      amount: Number(amount),
      date: new Date().toISOString().split('T')[0],
      riskRating: risk,
      flagReason: reason || (risk === 'high' ? 'Automatic large wire risk threshold breach.' : undefined),
    };

    onAddTransaction(newTx);
    setShowAddForm(false);
    
    // Clear
    setSourceAcc('');
    setSourceName('');
    setTargetAcc('');
    setTargetName('');
    setAmount('');
    setReason('');
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="border-b border-outline-variant pb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-sans font-bold text-white tracking-tight flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-3xl">account_balance</span>
            {t.financialHeader}
          </h2>
          <p className="text-[#c6c5d4] text-xs mt-1">{t.financialDesc}</p>
        </div>

        <button
          id="btn-add-tx"
          onClick={() => setShowAddForm(true)}
          className="px-4 py-2 bg-primary hover:bg-[#8690ee] text-on-primary rounded-lg text-xs font-sans font-semibold transition-all flex items-center gap-2 shadow-md shadow-primary/5"
        >
          <span className="material-symbols-outlined text-sm">attach_money</span>
          {t.addTransaction}
        </button>
      </div>

      {/* Financial Analytics Summary Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Total flows */}
        <div className="bg-surface-container p-5 rounded-xl border border-outline-variant flex items-center gap-4">
          <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center text-primary border border-primary/20">
            <span className="material-symbols-outlined text-2xl">account_balance_wallet</span>
          </div>
          <div>
            <span className="text-[10px] font-mono text-outline tracking-wider uppercase block">{language === 'en' ? 'TOTAL COGNIZANT LIQUID FLOW' : 'حجم السيولة الكلي المرصود'}</span>
            <span className="text-2xl font-bold font-mono text-white">${totalAmountFlown.toLocaleString()}</span>
          </div>
        </div>

        {/* High Risk Flags */}
        <div className="bg-surface-container p-5 rounded-xl border border-outline-variant flex items-center gap-4">
          <div className="w-12 h-12 bg-error/10 rounded-lg flex items-center justify-center text-error border border-error/20">
            <span className="material-symbols-outlined text-2xl">error</span>
          </div>
          <div>
            <span className="text-[10px] font-mono text-outline tracking-wider uppercase block">{language === 'en' ? 'CRITICAL RISK WIRE ALERTS' : 'إنذارات الحوالات عالية الخطورة'}</span>
            <span className="text-2xl font-bold font-mono text-[#ffb4ab]">{flaggedCount}</span>
          </div>
        </div>

        {/* Pattern Matches */}
        <div className="bg-surface-container p-5 rounded-xl border border-outline-variant flex items-center gap-4">
          <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center text-secondary border border-secondary/20">
            <span className="material-symbols-outlined text-2xl">monitoring</span>
          </div>
          <div>
            <span className="text-[10px] font-mono text-outline tracking-wider uppercase block">{language === 'en' ? 'AUTOMATIC AML PATTERNS' : 'الأنماط المصرفية المشبوهة'}</span>
            <span className="text-xs font-sans text-white font-semibold">
              {totalAmountFlown > 1000000 ? (
                <span className="text-[#ffd799] flex items-center gap-1">⚠️ {language === 'en' ? 'High Velocity Syndicate Flow' : 'تدفقات سريعة للشبكة'}</span>
              ) : (
                <span className="text-tertiary flex items-center gap-1">✓ {language === 'en' ? 'Nominal Trail Footprint' : 'نطاق تدفق اعتيادي'}</span>
              )}
            </span>
          </div>
        </div>
      </div>

      {/* Monetary Flow Visualization */}
      <div className="bg-surface-container p-5 rounded-xl border border-outline-variant">
        <h3 className="font-sans font-bold text-white text-sm mb-1.5 flex items-center gap-2">
          <span className="material-symbols-outlined text-[#ffd799]">point_of_sale</span>
          {t.flowSimulation}
        </h3>
        <p className="text-[11px] text-[#c6c5d4] mb-6">
          {language === 'en' 
            ? 'Interactive tracing of funding structures funneling from source entities into ingestion shell companies.'
            : 'تتبع تفاعلي لهياكل التمويل الموجه من الكيانات المصدرية إلى حسابات الاستهلاك الوهمية.'}
        </p>

        {/* Custom Visual Flow Diagram (High-Fidelity Sankey-like flow representation) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
          
          {/* Column 1: Sources */}
          <div className="space-y-3 relative z-10">
            <div className="text-[10px] font-mono text-outline uppercase tracking-widest border-b border-outline-variant/50 pb-1.5">{t.sourceSankey}</div>
            
            <div className="bg-surface-container-low p-3.5 rounded-lg border border-[#60A5FA]/30 hover:border-[#60A5FA] transition-all">
              <div className="flex justify-between items-center text-xs font-bold text-white">
                <span>Tariq Mansoor</span>
                <span className="font-mono text-primary">$1,250,000</span>
              </div>
              <span className="text-[9px] font-mono text-outline uppercase">Dubai Commerce Acct #9082</span>
            </div>

            <div className="bg-surface-container-low p-3.5 rounded-lg border border-[#60A5FA]/30 hover:border-[#60A5FA] transition-all">
              <div className="flex justify-between items-center text-xs font-bold text-white">
                <span>Unknown Off-shore Broker</span>
                <span className="font-mono text-primary">$500,000</span>
              </div>
              <span className="text-[9px] font-mono text-outline uppercase">Cayman Trust Acct #4401</span>
            </div>
          </div>

          {/* Column 2: Intermediaries / Shells */}
          <div className="space-y-3 relative z-10">
            <div className="text-[10px] font-mono text-outline uppercase tracking-widest border-b border-outline-variant/50 pb-1.5">{t.intermediarySankey}</div>
            
            <div className="bg-surface-container-low p-3.5 rounded-lg border border-[#F59E0B]/30 hover:border-[#F59E0B] transition-all relative">
              {/* Pulsing flows */}
              <div className="absolute top-1/2 left-0 w-2 h-2 rounded-full bg-[#F59E0B] pulse-ring -translate-x-1.5"></div>
              <div className="flex justify-between items-center text-xs font-bold text-white">
                <span>Mansoor Holdings Cb</span>
                <span className="font-mono text-secondary">$850,000</span>
              </div>
              <span className="text-[9px] font-mono text-outline uppercase">Shell Ledger #1021</span>
            </div>

            <div className="bg-surface-container-low p-3.5 rounded-lg border border-[#F59E0B]/30 hover:border-[#F59E0B] transition-all relative">
              <div className="flex justify-between items-center text-xs font-bold text-white">
                <span>Al-Sarab Logistics</span>
                <span className="font-mono text-secondary">$900,000</span>
              </div>
              <span className="text-[9px] font-mono text-outline uppercase">Intermediary Hub #1102</span>
            </div>
          </div>

          {/* Column 3: Destination Ingestion */}
          <div className="space-y-3 relative z-10">
            <div className="text-[10px] font-mono text-outline uppercase tracking-widest border-b border-outline-variant/50 pb-1.5">{t.sinkSankey}</div>
            
            <div className="bg-surface-container-low p-3.5 rounded-lg border border-error/30 hover:border-error transition-all relative">
              <div className="absolute top-1/2 left-0 w-2 h-2 rounded-full bg-error pulse-ring -translate-x-1.5"></div>
              <div className="flex justify-between items-center text-xs font-bold text-white">
                <span>Swiss Safe-Haven</span>
                <span className="font-mono text-error">$1,500,000</span>
              </div>
              <span className="text-[9px] font-mono text-outline uppercase">Foreign Ingestion Acct #1102</span>
            </div>

            <div className="bg-surface-container-low p-3.5 rounded-lg border border-tertiary/30 hover:border-tertiary transition-all relative">
              <div className="flex justify-between items-center text-xs font-bold text-white">
                <span>Real-Estate Acquisition</span>
                <span className="font-mono text-tertiary">$250,000</span>
              </div>
              <span className="text-[9px] font-mono text-outline uppercase">Luxury Assets Ledger</span>
            </div>
          </div>

          {/* SVG Connector Lines in Background */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none hidden md:block">
            <path d="M 230,65 Q 290,65 330,65" fill="none" stroke="rgba(254, 179, 0, 0.15)" strokeWidth="2" strokeDasharray="5,5" />
            <path d="M 230,135 Q 290,135 330,135" fill="none" stroke="rgba(254, 179, 0, 0.15)" strokeWidth="2" strokeDasharray="5,5" />
            <path d="M 570,65 Q 630,65 670,65" fill="none" stroke="rgba(211, 47, 47, 0.15)" strokeWidth="2" strokeDasharray="5,5" />
            <path d="M 570,135 Q 630,135 670,135" fill="none" stroke="rgba(211, 47, 47, 0.15)" strokeWidth="2" strokeDasharray="5,5" />
          </svg>
        </div>
      </div>

      {/* Ledger Audit Table and Search Filters */}
      <div className="bg-surface-container p-5 rounded-xl border border-outline-variant">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 border-b border-outline-variant pb-4 mb-4">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary">fact_check</span>
            <h3 className="font-sans font-bold text-white text-sm">
              {t.ledger}
            </h3>
          </div>

          {/* Filtering control */}
          <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
            <div className="w-full sm:w-64 flex items-center bg-surface-container-lowest border border-outline-variant rounded-lg px-2.5 py-1 focus-within:border-primary transition-all">
              <span className="material-symbols-outlined text-outline text-base mr-1.5">search</span>
              <input
                type="text"
                placeholder={language === 'en' ? 'Search accounts, names...' : 'البحث في الحسابات، الأسماء...'}
                value={searchAccount}
                onChange={(e) => setSearchAccount(e.target.value)}
                className="w-full bg-transparent text-white text-xs outline-none"
              />
            </div>

            <button
              onClick={() => setFilterFlagged(!filterFlagged)}
              className={`px-3 py-1 rounded-lg text-xs font-sans font-medium transition-all w-full sm:w-auto flex items-center justify-center gap-1.5 border ${
                filterFlagged
                  ? 'bg-error-container text-error border-error/40'
                  : 'bg-surface-container-low text-outline border-outline-variant/30 hover:border-outline'
              }`}
            >
              <span className="material-symbols-outlined text-sm">flag</span>
              <span>{t.flaggedOnly}</span>
            </button>
          </div>
        </div>

        {/* Transaction Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left font-sans text-xs border-collapse">
            <thead>
              <tr className="border-b border-outline-variant text-[#c6c5d4] uppercase font-mono text-[9px] tracking-wider">
                <th className="py-2.5 px-3">{t.date}</th>
                <th className="py-2.5 px-3">{t.sender}</th>
                <th className="py-2.5 px-3">{language === 'en' ? '➔' : '➔'}</th>
                <th className="py-2.5 px-3">{t.receiver}</th>
                <th className="py-2.5 px-3 text-right">{t.amount}</th>
                <th className="py-2.5 px-3 text-center">{language === 'en' ? 'Risk Rating' : 'الخطورة'}</th>
                <th className="py-2.5 px-3 text-right">{t.actions}</th>
              </tr>
            </thead>
            <tbody>
              {filteredTxs.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-outline italic">
                    {language === 'en' ? 'No transactions match criteria.' : 'لا توجد حوالات مطابقة لمعايير البحث.'}
                  </td>
                </tr>
              ) : (
                filteredTxs.map((tx) => (
                  <tr 
                    key={tx.id}
                    className="border-b border-outline-variant/30 hover:bg-surface-container-low transition-colors"
                  >
                    <td className="py-3 px-3 font-mono text-outline whitespace-nowrap">{tx.date}</td>
                    <td className="py-3 px-3">
                      <div className="font-semibold text-white">{tx.sourceName}</div>
                      <div className="text-[10px] text-outline font-mono truncate max-w-[150px]">{tx.sourceAccount}</div>
                    </td>
                    <td className="py-3 px-3 text-outline">➔</td>
                    <td className="py-3 px-3">
                      <div className="font-semibold text-white">{tx.targetName}</div>
                      <div className="text-[10px] text-outline font-mono truncate max-w-[150px]">{tx.targetAccount}</div>
                    </td>
                    <td className="py-3 px-3 text-right font-bold font-mono text-white">
                      ${tx.amount.toLocaleString()}
                    </td>
                    <td className="py-3 px-3 text-center">
                      <span className={`inline-block px-2.5 py-0.5 rounded text-[9px] font-mono font-bold uppercase ${
                        tx.riskRating === 'high'
                          ? 'bg-error-container text-error'
                          : tx.riskRating === 'medium'
                          ? 'bg-secondary-container/20 text-secondary'
                          : 'bg-tertiary/10 text-tertiary'
                      }`}>
                        {tx.riskRating}
                      </span>
                      {tx.flagReason && (
                        <div className="text-[9px] text-error font-mono mt-0.5 text-center truncate max-w-[140px]" title={tx.flagReason}>
                          ⚠ {tx.flagReason}
                        </div>
                      )}
                    </td>
                    <td className="py-3 px-3 text-right">
                      <button
                        onClick={() => onDeleteTransaction(tx.id)}
                        className="p-1 hover:text-error text-outline transition-colors"
                        title="Delete record"
                      >
                        <span className="material-symbols-outlined text-sm">delete</span>
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Transaction Modal */}
      {showAddForm && (
        <div className="fixed inset-0 bg-[#060e20]/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-surface-container p-6 rounded-xl border border-outline-variant max-w-md w-full space-y-4">
            <h3 className="font-sans font-bold text-white text-base border-b border-outline-variant pb-3">
              {t.addTransaction}
            </h3>
            <form onSubmit={handleCreateTx} className="space-y-3.5">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-sans font-medium text-[#c6c5d4] mb-1">{t.senderName}</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g., Tariq Mansoor"
                    value={sourceName}
                    onChange={(e) => setSourceName(e.target.value)}
                    className="w-full bg-surface-container-lowest border border-outline-variant text-white text-xs px-3 py-2 rounded-lg outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-sans font-medium text-[#c6c5d4] mb-1">Sender Account</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g., DXB-8821-2"
                    value={sourceAcc}
                    onChange={(e) => setSourceAcc(e.target.value)}
                    className="w-full bg-surface-container-lowest border border-outline-variant text-white text-xs px-3 py-2 rounded-lg outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-sans font-medium text-[#c6c5d4] mb-1">{t.receiverName}</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g., Swiss Safe-Haven"
                    value={targetName}
                    onChange={(e) => setTargetName(e.target.value)}
                    className="w-full bg-surface-container-lowest border border-outline-variant text-white text-xs px-3 py-2 rounded-lg outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-sans font-medium text-[#c6c5d4] mb-1">Recipient Account</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g., SW-1102-CH"
                    value={targetAcc}
                    onChange={(e) => setTargetAcc(e.target.value)}
                    className="w-full bg-surface-container-lowest border border-outline-variant text-white text-xs px-3 py-2 rounded-lg outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-sans font-medium text-[#c6c5d4] mb-1">{t.amount}</label>
                  <input
                    type="number"
                    required
                    placeholder="e.g., 250000"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="w-full bg-surface-container-lowest border border-outline-variant text-white text-xs px-3 py-2 rounded-lg outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-sans font-medium text-[#c6c5d4] mb-1">Risk Rating</label>
                  <select
                    value={risk}
                    onChange={(e: any) => setRisk(e.target.value)}
                    className="w-full bg-surface-container-lowest border border-outline-variant text-white text-xs px-3 py-2 rounded-lg outline-none"
                  >
                    <option value="high">{t.high}</option>
                    <option value="medium">{t.medium}</option>
                    <option value="low">{t.low}</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-sans font-medium text-[#c6c5d4] mb-1">{t.flagReason}</label>
                <input
                  type="text"
                  placeholder="e.g., Velocity trigger, Offshore jurisdiction"
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  className="w-full bg-surface-container-lowest border border-outline-variant text-white text-xs px-3 py-2 rounded-lg outline-none"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-outline-variant">
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="px-4 py-2 bg-surface-container-high text-white text-xs rounded-lg hover:bg-surface-container-highest transition-all"
                >
                  {t.cancel}
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-primary text-on-primary text-xs font-bold rounded-lg hover:bg-[#8690ee] transition-all"
                >
                  {language === 'en' ? 'Log Transaction' : 'تسجيل وتعميم'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
