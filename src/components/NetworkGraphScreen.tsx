import React, { useState, useMemo, useEffect } from 'react';
import { Language } from '../types';
import { StatusBadge } from './SharedComponents';
import { getInitialNodes, getInitialLinks } from '../data/mockData';

interface NetworkGraphScreenProps {
  language: Language;
  nodes: any[];
  links: any[];
  onAddNode: (node: any) => void;
  onAddLink: (link: any) => void;
  onTriggerToast: (msg: string, type?: 'success' | 'warning' | 'error' | 'info') => void;
}

export default function NetworkGraphScreen({
  language,
  nodes: propsNodes,
  links: propsLinks,
  onAddNode,
  onAddLink,
  onTriggerToast
}: NetworkGraphScreenProps) {
  // Merge schema nodes/links with runtime-added nodes/links
  const schemaNodes = useMemo(() => getInitialNodes(), []);
  const schemaLinks = useMemo(() => getInitialLinks(), []);
  
  const nodes = useMemo(() => {
    // Combine schema nodes with any dynamically added nodes from props
    const combined = [...schemaNodes];
    propsNodes.forEach(pn => {
      if (!combined.find(n => n.id === pn.id)) {
        combined.push(pn);
      }
    });
    return combined;
  }, [schemaNodes, propsNodes]);

  const links = useMemo(() => {
    // Combine schema links with any dynamically added links from props
    const combined = [...schemaLinks];
    propsLinks.forEach(pl => {
      const exists = combined.find(l => 
        (l.source === pl.source && l.target === pl.target) ||
        (l.source === pl.target && l.target === pl.source)
      );
      if (!exists) {
        combined.push(pl);
      }
    });
    return combined;
  }, [schemaLinks, propsLinks]);

  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [depth, setDepth] = useState<number>(2);
  const [relationshipFilter, setRelationshipFilter] = useState<string>('ALL');

  // Node adding modal form state
  const [showAddNodeModal, setShowAddNodeModal] = useState(false);
  const [newNodeLabel, setNewNodeLabel] = useState('');
  const [newNodeType, setNewNodeType] = useState<'person' | 'phone' | 'vehicle' | 'bank_account' | 'location'>('person');
  const [newNodeRisk, setNewNodeRisk] = useState<number>(50);
  const [newNodeRole, setNewNodeRole] = useState('');

  // Link adding modal form state
  const [showAddLinkModal, setShowAddLinkModal] = useState(false);
  const [newLinkSource, setNewLinkSource] = useState('');
  const [newLinkTarget, setNewLinkTarget] = useState('');
  const [newLinkRel, setNewLinkRel] = useState('');
  const [newLinkConf, setNewLinkConf] = useState<'high' | 'medium' | 'low'>('high');

  useEffect(() => {
    const handleVoiceEvidence = (e: CustomEvent) => {
      const data = e.detail;
      if (!data) return;

      if (data.isLink) {
        if (data.linkSource) setNewLinkSource(data.linkSource);
        if (data.linkTarget) setNewLinkTarget(data.linkTarget);
        if (data.linkRel) setNewLinkRel(data.linkRel);
        if (data.linkConf) setNewLinkConf(data.linkConf);
        setShowAddLinkModal(true);
        setShowAddNodeModal(false);
      } else {
        if (data.nodeLabel) setNewNodeLabel(data.nodeLabel);
        if (data.nodeType) setNewNodeType(data.nodeType);
        if (data.nodeRisk !== undefined) setNewNodeRisk(data.nodeRisk);
        if (data.nodeRole) setNewNodeRole(data.nodeRole);
        setShowAddNodeModal(true);
        setShowAddLinkModal(false);
      }
    };

    window.addEventListener('open-voice-add-evidence' as any, handleVoiceEvidence);
    return () => {
      window.removeEventListener('open-voice-add-evidence' as any, handleVoiceEvidence);
    };
  }, []);

  const selectedNode = useMemo(() => {
    return nodes.find(n => n.id === selectedNodeId) || null;
  }, [nodes, selectedNodeId]);

  // SVG Coordinates calculation for beautiful circular node representation
  const graphDimensions = { width: 600, height: 400 };

  const graphData = useMemo(() => {
    // Return structured coordinates for nodes
    const centerX = graphDimensions.width / 2;
    const centerY = graphDimensions.height / 2;
    const radius = 130;

    return nodes.map((n, idx) => {
      const angle = (idx / nodes.length) * 2 * Math.PI;
      return {
        ...n,
        x: centerX + radius * Math.cos(angle) + (Math.sin(idx * 45) * 15),
        y: centerY + radius * Math.sin(angle) + (Math.cos(idx * 30) * 15)
      };
    });
  }, [nodes]);

  // Filter links
  const filteredLinks = useMemo(() => {
    return links.filter(l => {
      if (relationshipFilter === 'ALL') return true;
      return l.relationship.toLowerCase().includes(relationshipFilter.toLowerCase());
    });
  }, [links, relationshipFilter]);

  const handleAddNodeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNodeLabel.trim()) return;

    const newId = `N-${Date.now().toString().slice(-4)}`;
    const node = {
      id: newId,
      label: newNodeLabel,
      type: newNodeType,
      riskScore: Number(newNodeRisk),
      details: {
        role: newNodeRole || 'Unverified entity',
        addedBy: 'Command Center Operator'
      }
    };

    onAddNode(node);
    setShowAddNodeModal(false);
    setNewNodeLabel('');
    setNewNodeRole('');
    onTriggerToast(`Registered Entity ${newNodeLabel} as ${newId}`, 'success');
  };

  const handleAddLinkSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLinkSource || !newLinkTarget || !newLinkRel) {
      onTriggerToast('Please select source, target and relationship type.', 'warning');
      return;
    }

    const link = {
      source: newLinkSource,
      target: newLinkTarget,
      relationship: newLinkRel,
      confidence: newLinkConf
    };

    onAddLink(link);
    setShowAddLinkModal(false);
    setNewLinkRel('');
    onTriggerToast('Logged connection linkages.', 'success');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Visual Spatial Link Matrix Node SVG Grid */}
      <div className="lg:col-span-2 bg-slate-900/40 border border-slate-800 rounded-xl p-5 flex flex-col justify-between">
        <div className="border-b border-slate-800 pb-3 mb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-sm font-bold text-white uppercase font-mono">
              {language === 'en' ? 'SPATIAL THREAT LINKAGE MATRIX' : 'ಸಂಬಂಧಿತ ಕೊಂಡಿಗಳ ದೃಶ್ಯ ನಕ್ಷೆ'}
            </h3>
            <p className="text-[10px] text-slate-500 font-mono">INTELLIGENCE RELATIONSHIP GRAPH</p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Depth slider */}
            <div className="flex items-center gap-2 bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1">
              <span className="text-[10px] font-mono text-slate-500">DEPTH:</span>
              <input
                type="range"
                min={1}
                max={3}
                value={depth}
                onChange={(e) => setDepth(Number(e.target.value))}
                className="w-16 h-1 bg-slate-800 rounded outline-none accent-teal-400"
              />
              <span className="text-[10px] font-mono font-bold text-teal-400">{depth}L</span>
            </div>

            <button
              onClick={() => setShowAddNodeModal(true)}
              className="px-2.5 py-1.5 bg-teal-500 hover:bg-teal-400 text-slate-950 text-[10px] font-mono font-bold rounded-lg transition-all flex items-center gap-1 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[13px]">person_add</span>
              {language === 'en' ? 'ADD NODE' : 'ನೋಡ್ ಸೇರಿಸಿ'}
            </button>

            <button
              onClick={() => setShowAddLinkModal(true)}
              className="px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-[10px] font-mono font-bold text-slate-300 rounded-lg transition-all flex items-center gap-1 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[13px]">share</span>
              {language === 'en' ? 'DRAW LINK' : 'ಜೋಡಣೆ'}
            </button>
          </div>
        </div>

        {/* Live SVG Render Panel */}
        <div className="relative bg-slate-950 rounded-xl border border-slate-900/50 p-4 h-[420px] flex items-center justify-center overflow-hidden">
          <svg className="w-full h-full" viewBox={`0 0 ${graphDimensions.width} ${graphDimensions.height}`}>
            {/* Render lines first so they are behind circles */}
            <g>
              {filteredLinks.map((link, idx) => {
                const sourceNode = graphData.find(n => n.id === link.source);
                const targetNode = graphData.find(n => n.id === link.target);
                if (!sourceNode || !targetNode) return null;

                const isTargetSelected = selectedNodeId === link.source || selectedNodeId === link.target;

                return (
                  <g key={idx}>
                    <line
                      x1={sourceNode.x}
                      y1={sourceNode.y}
                      x2={targetNode.x}
                      y2={targetNode.y}
                      stroke={isTargetSelected ? '#14b8a6' : '#1e293b'}
                      strokeWidth={isTargetSelected ? 2 : 1}
                      strokeDasharray={link.confidence === 'low' ? '4 4' : '0'}
                      className="transition-all duration-300"
                    />
                    {/* Floating connection text labels */}
                    {isTargetSelected && (
                      <text
                        x={(sourceNode.x + targetNode.x) / 2}
                        y={(sourceNode.y + targetNode.y) / 2 - 4}
                        fill="#2dd4bf"
                        fontSize={8}
                        fontFamily="monospace"
                        textAnchor="middle"
                        className="bg-slate-950 px-1"
                      >
                        {link.relationship}
                      </text>
                    )}
                  </g>
                );
              })}
            </g>

            {/* Render node circles */}
            <g>
              {graphData.map((node) => {
                const isSelected = selectedNodeId === node.id;
                
                // Color map by entity type
                const colorMap = {
                  person: '#f43f5e',
                  phone: '#f59e0b',
                  vehicle: '#06b6d4',
                  bank_account: '#6366f1',
                  location: '#10b981'
                };
                const nodeColor = colorMap[node.type] || '#2dd4bf';

                return (
                  <g
                    key={node.id}
                    className="cursor-pointer group"
                    onClick={() => setSelectedNodeId(node.id)}
                  >
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={isSelected ? 14 : 10}
                      fill={nodeColor}
                      stroke={isSelected ? '#ffffff' : '#0f172a'}
                      strokeWidth={isSelected ? 3 : 2}
                      className="transition-all duration-200 hover:scale-125"
                    />
                    {/* Ring indicator for high risk */}
                    {node.riskScore > 80 && (
                      <circle
                        cx={node.x}
                        cy={node.y}
                        r={isSelected ? 20 : 16}
                        fill="none"
                        stroke="#ef4444"
                        strokeWidth={1}
                        strokeDasharray="2 2"
                        className="animate-spin"
                        style={{ transformOrigin: `${node.x}px ${node.y}px`, animationDuration: '8s' }}
                      />
                    )}
                    <text
                      x={node.x}
                      y={node.y + (isSelected ? 26 : 22)}
                      fill={isSelected ? '#ffffff' : '#94a3b8'}
                      fontSize={isSelected ? 9 : 8}
                      fontWeight={isSelected ? 'bold' : 'normal'}
                      fontFamily="sans-serif"
                      textAnchor="middle"
                      className="select-none pointer-events-none"
                    >
                      {node.label}
                    </text>
                  </g>
                );
              })}
            </g>
          </svg>

          {/* Type Key Index Footer on Canvas */}
          <div className="absolute bottom-3 left-3 flex flex-wrap gap-3 bg-slate-950/90 border border-slate-900 p-2 rounded-lg text-[8px] font-mono text-slate-400">
            <div className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-rose-500"></span> SUSPECT</div>
            <div className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span> PHONE</div>
            <div className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500"></span> VEHICLE</div>
            <div className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-indigo-500"></span> BANK ACCT</div>
          </div>
        </div>
      </div>

      {/* Right Col: Node Inspector Panel */}
      <div className="bg-slate-900/60 p-5 rounded-xl border border-slate-800 flex flex-col justify-between">
        {selectedNode ? (
          <div className="space-y-6">
            <div className="border-b border-slate-800 pb-3">
              <span className="text-[10px] font-mono text-slate-500 uppercase block">INTELLIGENCE DOSSIER FILE</span>
              <h3 className="text-base font-bold text-white mt-1 flex items-center gap-2">
                {selectedNode.label}
                <span className="text-[10px] font-mono bg-slate-800 text-teal-400 px-1.5 py-0.5 rounded border border-slate-700">
                  {selectedNode.id}
                </span>
              </h3>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-950 p-3 rounded-lg border border-slate-900/50">
                <span className="text-[8px] font-mono text-slate-500 block">ENTITY TYPE</span>
                <span className="text-xs font-bold text-white uppercase mt-1 block">{selectedNode.type}</span>
              </div>
              <div className="bg-slate-950 p-3 rounded-lg border border-slate-900/50">
                <span className="text-[8px] font-mono text-slate-500 block">RISK SCORE</span>
                <span className={`text-xs font-bold mt-1 block font-mono ${selectedNode.riskScore > 80 ? 'text-red-400' : 'text-teal-400'}`}>
                  {selectedNode.riskScore} / 100
                </span>
              </div>
            </div>

            <div className="space-y-2">
              <span className="text-[10px] font-mono text-slate-500 uppercase block">LOGGED ATTRIBUTES</span>
              <div className="bg-slate-950 rounded-xl p-3 border border-slate-900/80 space-y-2 text-[11px] font-sans">
                {Object.entries(selectedNode.details || {}).map(([key, val]: any) => (
                  <div key={key} className="flex justify-between py-1 border-b border-slate-900 last:border-0">
                    <span className="text-slate-400 capitalize">{key}:</span>
                    <span className="text-white font-mono font-bold">{val}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Target warning trigger */}
            {selectedNode.riskScore > 80 && (
              <div className="p-3 bg-red-950/30 border border-red-500/30 rounded-lg text-[10px] text-red-400 font-mono flex items-center gap-2">
                <span className="material-symbols-outlined text-sm animate-pulse">crisis_alert</span>
                <span>Active intelligence tracking order registered on this subject.</span>
              </div>
            )}
          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-center p-6 text-slate-500">
            <span className="material-symbols-outlined text-4xl mb-3 text-slate-600 animate-pulse">query_stats</span>
            <p className="text-xs italic leading-relaxed">
              {language === 'en' 
                ? 'Select any node on the relationship matrix to inspect complete dossier, attributes and tower coordinates.'
                : 'ಸಂಬಂಧಿತ ಕೊಂಡಿ ನಕ್ಷೆಯಲ್ಲಿ ಯಾವುದೇ ನೋಡ್ ಆಯ್ಕೆಮಾಡಿ.'}
            </p>
          </div>
        )}

        <div className="pt-3 border-t border-slate-800/60 mt-4 flex gap-2">
          <button
            onClick={() => { setSelectedNodeId(null); onTriggerToast('Cleared current dossier focus.', 'info'); }}
            className="w-full py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 text-[10px] font-mono font-bold rounded-lg transition-all border border-slate-700"
          >
            CLEAR INSPECT
          </button>
        </div>
      </div>

      {/* NODE MODAL FORM */}
      {showAddNodeModal && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center z-50">
          <form onSubmit={handleAddNodeSubmit} className="bg-slate-900 border border-slate-800 p-6 rounded-xl w-full max-w-sm space-y-4">
            <h3 className="font-bold text-white text-sm uppercase font-mono border-b border-slate-800 pb-2">
              Register Syndicate Entity
            </h3>
            <div className="space-y-1">
              <label className="text-[10px] font-mono text-slate-400 uppercase">Entity Label / Name</label>
              <input
                type="text"
                required
                value={newNodeLabel}
                onChange={(e) => setNewNodeLabel(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded px-3 py-1.5 text-xs text-white"
                placeholder="e.g. Anand Gowda"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-mono text-slate-400">Type</label>
              <select
                value={newNodeType}
                onChange={(e: any) => setNewNodeType(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded px-3 py-1.5 text-xs text-white"
              >
                <option value="person">Person of Interest</option>
                <option value="phone">Phone Line</option>
                <option value="vehicle">Vehicle (License Plate)</option>
                <option value="bank_account">Bank Account</option>
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-mono text-slate-400">Risk Level (0 - 100)</label>
              <input
                type="number"
                min={0}
                max={100}
                value={newNodeRisk}
                onChange={(e) => setNewNodeRisk(Number(e.target.value))}
                className="w-full bg-slate-950 border border-slate-800 rounded px-3 py-1.5 text-xs text-white"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-mono text-slate-400">Entity Dossier Role Notes</label>
              <input
                type="text"
                value={newNodeRole}
                onChange={(e) => setNewNodeRole(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded px-3 py-1.5 text-xs text-white"
                placeholder="e.g. Syndicate Treasurer"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowAddNodeModal(false)}
                className="px-3 py-1.5 bg-slate-800 text-slate-400 text-xs rounded hover:text-white"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-3 py-1.5 bg-teal-500 text-slate-950 text-xs font-bold rounded hover:bg-teal-400"
              >
                Register
              </button>
            </div>
          </form>
        </div>
      )}

      {/* LINK MODAL FORM */}
      {showAddLinkModal && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center z-50">
          <form onSubmit={handleAddLinkSubmit} className="bg-slate-900 border border-slate-800 p-6 rounded-xl w-full max-w-sm space-y-4">
            <h3 className="font-bold text-white text-sm uppercase font-mono border-b border-slate-800 pb-2">
              Link Syndicate Entities
            </h3>
            <div className="space-y-1">
              <label className="text-[10px] font-mono text-slate-400">Source Entity</label>
              <select
                required
                value={newLinkSource}
                onChange={(e) => setNewLinkSource(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded px-3 py-1.5 text-xs text-white"
              >
                <option value="">Select...</option>
                {nodes.map(n => <option key={n.id} value={n.id}>{n.label} ({n.id})</option>)}
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-mono text-slate-400">Target Entity</label>
              <select
                required
                value={newLinkTarget}
                onChange={(e) => setNewLinkTarget(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded px-3 py-1.5 text-xs text-white"
              >
                <option value="">Select...</option>
                {nodes.map(n => <option key={n.id} value={n.id}>{n.label} ({n.id})</option>)}
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-mono text-slate-400">Relationship Type</label>
              <input
                type="text"
                required
                value={newLinkRel}
                onChange={(e) => setNewLinkRel(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded px-3 py-1.5 text-xs text-white"
                placeholder="e.g. Transacts with, Registered Owner"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-mono text-slate-400">Confidence Level</label>
              <select
                value={newLinkConf}
                onChange={(e: any) => setNewLinkConf(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded px-3 py-1.5 text-xs text-white"
              >
                <option value="high">High Confidence</option>
                <option value="medium">Medium Confidence</option>
                <option value="low">Low Confidence / Suspicion Only</option>
              </select>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowAddLinkModal(false)}
                className="px-3 py-1.5 bg-slate-800 text-slate-400 text-xs rounded hover:text-white"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-3 py-1.5 bg-teal-500 text-slate-950 text-xs font-bold rounded hover:bg-teal-400"
              >
                Form Linkage
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
