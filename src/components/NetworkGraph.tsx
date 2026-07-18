import React, { useState } from 'react';
import { translations } from '../translations';
import { InvestigativeNode, NodeLink, Language, NodeType } from '../types';

interface NetworkGraphProps {
  language: Language;
  nodes: InvestigativeNode[];
  links: NodeLink[];
  onAddNode: (node: InvestigativeNode) => void;
  onAddLink: (link: NodeLink) => void;
  onDeleteNode: (id: string) => void;
  onUpdateNode: (node: InvestigativeNode) => void;
}

export default function NetworkGraph({
  language,
  nodes,
  links,
  onAddNode,
  onAddLink,
  onDeleteNode,
  onUpdateNode,
}: NetworkGraphProps) {
  const t = translations[language];

  // Active UI States
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(nodes[0]?.id || null);
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  
  // Create Node modal/state
  const [showAddModal, setShowAddModal] = useState(false);
  const [nodeName, setNodeName] = useState('');
  const [nodeType, setNodeType] = useState<NodeType>('person');
  const [nodeRisk, setNodeRisk] = useState(60);
  const [nodeDossier, setNodeDossier] = useState('');

  // Link creation state
  const [showLinkModal, setShowLinkModal] = useState(false);
  const [sourceId, setSourceId] = useState('');
  const [targetId, setTargetId] = useState('');
  const [relationship, setRelationship] = useState('');
  const [confidence, setConfidence] = useState<'high' | 'medium' | 'low'>('high');

  // Node reposition state for custom drag-to-arrange
  const [positions, setPositions] = useState<Record<string, { x: number; y: number }>>(() => {
    // Distribute nodes in a beautiful double spiral/circle layout initially
    const initialPos: Record<string, { x: number; y: number }> = {};
    nodes.forEach((node, i) => {
      const angle = (i * 2 * Math.PI) / (nodes.length || 1);
      const radius = i % 2 === 0 ? 120 : 200;
      initialPos[node.id] = {
        x: 350 + Math.cos(angle) * radius,
        y: 250 + Math.sin(angle) * radius,
      };
    });
    return initialPos;
  });

  // Track dragging node
  const [draggingNodeId, setDraggingNodeId] = useState<string | null>(null);

  const handleMouseDown = (nodeId: string) => {
    setDraggingNodeId(nodeId);
    setSelectedNodeId(nodeId);
  };

  const handleMouseMove = (e: React.MouseEvent<SVGSVGElement, MouseEvent>) => {
    if (!draggingNodeId) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Boundary constraints
    const boundedX = Math.max(40, Math.min(x, rect.width - 40));
    const boundedY = Math.max(40, Math.min(y, rect.height - 40));

    setPositions((prev) => ({
      ...prev,
      [draggingNodeId]: { x: boundedX, y: boundedY },
    }));
  };

  const handleMouseUp = () => {
    setDraggingNodeId(null);
  };

  // Ensure positions exist for all nodes
  const getPosition = (id: string, index: number) => {
    if (positions[id]) return positions[id];
    const angle = (index * 2 * Math.PI) / (nodes.length || 1);
    const radius = index % 2 === 0 ? 130 : 220;
    const initial = {
      x: 350 + Math.cos(angle) * radius,
      y: 250 + Math.sin(angle) * radius,
    };
    // Save lazy position
    setTimeout(() => {
      setPositions((prev) => ({ ...prev, [id]: initial }));
    }, 0);
    return initial;
  };

  // Filter nodes
  const filteredNodes = nodes.filter((node) => {
    const matchesSearch = node.label.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = typeFilter === 'all' || node.type === typeFilter;
    return matchesSearch && matchesFilter;
  });

  const selectedNode = nodes.find((n) => n.id === selectedNodeId);

  // Immediate connections of the selected node
  const connectedLinks = links.filter((l) => l.source === selectedNodeId || l.target === selectedNodeId);
  const connectedEntities = connectedLinks.map((l) => {
    const otherId = l.source === selectedNodeId ? l.target : l.source;
    const otherNode = nodes.find((n) => n.id === otherId);
    return {
      node: otherNode,
      relationship: l.relationship,
      confidence: l.confidence,
    };
  }).filter((item) => item.node !== undefined);

  // Submits
  const handleCreateNode = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nodeName.trim()) return;

    const newId = `node_${Date.now()}`;
    const newNode: InvestigativeNode = {
      id: newId,
      label: nodeName,
      type: nodeType,
      riskScore: Number(nodeRisk),
      details: {
        dossier: nodeDossier || 'No dossier summary provided.',
        origin: language === 'en' ? 'Link graph client registry' : 'مسجل من المخطط الشبكي',
        registered: new Date().toLocaleDateString(),
      },
    };

    onAddNode(newNode);
    
    // Assign a position near the center
    setPositions((prev) => ({
      ...prev,
      [newId]: { x: 300 + Math.random() * 80, y: 200 + Math.random() * 80 },
    }));

    setSelectedNodeId(newId);
    setShowAddModal(false);
    setNodeName('');
    setNodeDossier('');
  };

  const handleCreateLink = (e: React.FormEvent) => {
    e.preventDefault();
    if (!sourceId || !targetId || sourceId === targetId) return;

    onAddLink({
      source: sourceId,
      target: targetId,
      relationship,
      confidence,
    });

    setShowLinkModal(false);
    setRelationship('');
  };

  const handleToggleHotlist = () => {
    if (!selectedNode) return;
    onUpdateNode({
      ...selectedNode,
      isHotlisted: !selectedNode.isHotlisted,
    });
  };

  // Get color for node types
  const getNodeColor = (type: NodeType) => {
    switch (type) {
      case 'person': return '#60A5FA'; // blue
      case 'phone': return '#34D399'; // green-emerald
      case 'vehicle': return '#F472B6'; // pink-rose
      case 'bank_account': return '#F59E0B'; // amber-yellow
      case 'location': return '#A855F7'; // purple
      default: return '#908f9d';
    }
  };

  const getNodeIcon = (type: NodeType) => {
    switch (type) {
      case 'person': return 'person';
      case 'phone': return 'cell_tower';
      case 'vehicle': return 'directions_car';
      case 'bank_account': return 'account_balance';
      case 'location': return 'location_on';
      default: return 'help';
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="border-b border-outline-variant pb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-sans font-bold text-white tracking-tight flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-3xl">hub</span>
            {t.networkHeader}
          </h2>
          <p className="text-[#c6c5d4] text-xs mt-1">{t.networkDesc}</p>
        </div>

        {/* Action Controls */}
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            id="btn-add-node"
            onClick={() => setShowAddModal(true)}
            className="px-4 py-2 bg-primary hover:bg-[#8690ee] text-on-primary rounded-lg text-xs font-sans font-semibold transition-all flex items-center gap-2 shadow-md shadow-primary/5"
          >
            <span className="material-symbols-outlined text-sm">add_circle</span>
            {t.addNode}
          </button>
          <button
            id="btn-add-link"
            onClick={() => setShowLinkModal(true)}
            className="px-4 py-2 bg-surface-container-high hover:bg-surface-container-highest text-white rounded-lg text-xs font-sans font-medium border border-outline-variant transition-all flex items-center gap-2"
          >
            <span className="material-symbols-outlined text-sm">share</span>
            {t.addLink}
          </button>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-surface-container p-4 rounded-xl border border-outline-variant flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Search */}
        <div className="w-full md:w-80 flex items-center bg-surface-container-lowest border border-outline-variant rounded-lg px-3 py-1.5 focus-within:border-primary transition-all">
          <span className="material-symbols-outlined text-outline text-lg mr-2 gap-1">search</span>
          <input
            type="text"
            placeholder={t.searchPlaceholder}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-transparent text-white text-xs outline-none"
          />
        </div>

        {/* Type Filter Buttons */}
        <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto overflow-x-auto">
          {[
            { id: 'all', label: language === 'en' ? 'All' : 'الكل', icon: 'border_all' },
            { id: 'person', label: t.person, icon: 'person' },
            { id: 'phone', label: t.phone, icon: 'cell_tower' },
            { id: 'vehicle', label: t.vehicle, icon: 'directions_car' },
            { id: 'bank_account', label: t.bankAccount, icon: 'account_balance' },
            { id: 'location', label: t.location, icon: 'location_on' },
          ].map((btn) => (
            <button
              key={btn.id}
              onClick={() => setTypeFilter(btn.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-sans font-medium flex items-center gap-1.5 transition-all ${
                typeFilter === btn.id
                  ? 'bg-primary/20 text-primary border border-primary/40'
                  : 'bg-surface-container-low text-[#c6c5d4] border border-outline-variant/30 hover:border-outline-variant'
              }`}
            >
              <span className="material-symbols-outlined text-sm">{btn.icon}</span>
              <span>{btn.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Main Graph Playground and Dossier Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        {/* Interactive SVG Canvas Area */}
        <div className="lg:col-span-3 bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden relative grid-bg h-[540px]">
          {/* Watermark map overlay */}
          <div className="absolute inset-0 map-watermark"></div>

          {/* Graph Legend overlay */}
          <div className="absolute top-4 left-4 bg-surface-container-low/90 backdrop-blur border border-outline-variant/60 p-3 rounded-lg text-[10px] space-y-1.5 font-mono text-outline z-10 pointer-events-none">
            <div className="font-bold text-white mb-1 tracking-wider uppercase">
              {language === 'en' ? 'LINK LEGEND' : 'دليل الرموز'}
            </div>
            <div className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full bg-[#60A5FA]"></span><span>{t.person}</span></div>
            <div className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full bg-[#34D399]"></span><span>{t.phone}</span></div>
            <div className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full bg-[#F472B6]"></span><span>{t.vehicle}</span></div>
            <div className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]"></span><span>{t.bankAccount}</span></div>
            <div className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full bg-[#A855F7]"></span><span>{t.location}</span></div>
          </div>

          <div className="absolute bottom-4 left-4 bg-surface-container-low/80 p-2 rounded text-[10px] font-mono text-outline z-10 pointer-events-none">
            {language === 'en' ? '🖱️ Drag nodes to arrange intelligence coordinates.' : '🖱️ اسحب الكيانات لتنسيق محاور العلاقات.'}
          </div>

          {/* SVG Elements */}
          <svg
            className="w-full h-full cursor-grab active:cursor-grabbing"
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
          >
            {/* Draw Links/Lines first (underneath nodes) */}
            {links.map((link, idx) => {
              const sourceNodeObj = nodes.find((n) => n.id === link.source);
              const targetNodeObj = nodes.find((n) => n.id === link.target);

              // Skip if referenced nodes are missing or filtered out
              if (!sourceNodeObj || !targetNodeObj) return null;

              // Find coordinates
              const sourceIdx = nodes.findIndex((n) => n.id === link.source);
              const targetIdx = nodes.findIndex((n) => n.id === link.target);
              const start = getPosition(link.source, sourceIdx);
              const end = getPosition(link.target, targetIdx);

              // Style link based on confidence
              const isHigh = link.confidence === 'high';
              const isMedium = link.confidence === 'medium';
              const strokeColor = isHigh ? 'rgba(189, 194, 255, 0.45)' : isMedium ? 'rgba(254, 179, 0, 0.35)' : 'rgba(144, 143, 157, 0.25)';
              const strokeDash = isHigh ? 'none' : isMedium ? '4,4' : '8,8';

              // Midpoint calculation for labeling link relationship
              const midX = (start.x + end.x) / 2;
              const midY = (start.y + end.y) / 2;

              return (
                <g key={`link-${idx}`}>
                  {/* Glowing background line for high confidence */}
                  {isHigh && (
                    <line
                      x1={start.x}
                      y1={start.y}
                      x2={end.x}
                      y2={end.y}
                      stroke="rgba(189, 194, 255, 0.1)"
                      strokeWidth="6"
                    />
                  )}
                  <line
                    x1={start.x}
                    y1={start.y}
                    x2={end.x}
                    y2={end.y}
                    stroke={strokeColor}
                    strokeWidth="1.5"
                    strokeDasharray={strokeDash}
                  />
                  {/* Tiny relationship indicator text */}
                  <rect
                    x={midX - 45}
                    y={midY - 7}
                    width="90"
                    height="14"
                    rx="3"
                    fill="#0b1326"
                    stroke="rgba(69, 70, 82, 0.4)"
                    strokeWidth="0.5"
                  />
                  <text
                    x={midX}
                    y={midY + 3}
                    fill="#c6c5d4"
                    fontSize="7"
                    fontFamily="monospace"
                    textAnchor="middle"
                  >
                    {link.relationship}
                  </text>
                </g>
              );
            })}

            {/* Draw Nodes */}
            {filteredNodes.map((node, i) => {
              const pos = getPosition(node.id, i);
              const color = getNodeColor(node.type);
              const icon = getNodeIcon(node.type);
              const isSelected = node.id === selectedNodeId;
              const isHot = node.isHotlisted;

              return (
                <g
                  key={node.id}
                  transform={`translate(${pos.x}, ${pos.y})`}
                  onMouseDown={() => handleMouseDown(node.id)}
                  className="cursor-pointer group"
                >
                  {/* Outer glow ring for hotlisted or selected suspects */}
                  {isHot && (
                    <circle
                      r="28"
                      fill="none"
                      stroke="#EF4444"
                      strokeWidth="1.5"
                      className="pulse-ring animate-pulse"
                    />
                  )}
                  {isSelected && !isHot && (
                    <circle
                      r="25"
                      fill="none"
                      stroke="rgba(189, 194, 255, 0.5)"
                      strokeWidth="1.5"
                    />
                  )}

                  {/* Node solid circle */}
                  <circle
                    r="18"
                    fill="#131b2e"
                    stroke={isHot ? '#EF4444' : color}
                    strokeWidth={isSelected ? '2.5' : '1.5'}
                    className="transition-colors duration-200"
                  />

                  {/* Node Icon inside circle */}
                  <text
                    y="5"
                    className="material-symbols-outlined select-none"
                    fontSize="18"
                    textAnchor="middle"
                    fill={isHot ? '#EF4444' : color}
                  >
                    {icon}
                  </text>

                  {/* Node Label Text */}
                  <rect
                    y="24"
                    x="-60"
                    width="120"
                    height="18"
                    rx="4"
                    fill="#171f33"
                    stroke={isSelected ? color : 'rgba(69, 70, 82, 0.5)'}
                    strokeWidth="0.5"
                  />
                  <text
                    y="36"
                    fill="#dbe2fd"
                    fontSize="9"
                    fontFamily="sans-serif"
                    fontWeight="500"
                    textAnchor="middle"
                  >
                    {node.label.length > 18 ? `${node.label.substring(0, 16)}...` : node.label}
                  </text>

                  {/* Tiny risk badge overlay */}
                  <circle
                    cx="12"
                    cy="-12"
                    r="8"
                    fill={node.riskScore > 75 ? '#EF4444' : node.riskScore > 40 ? '#F59E0B' : '#22C55E'}
                  />
                  <text
                    x="12"
                    y="-9"
                    fontSize="7"
                    fontFamily="monospace"
                    fontWeight="bold"
                    fill="#060e20"
                    textAnchor="middle"
                  >
                    {node.riskScore}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Selected Node Details Side panel */}
        <div className="bg-surface-container p-5 rounded-xl border border-outline-variant h-[540px] flex flex-col justify-between">
          <div>
            <div className="border-b border-outline-variant pb-3 mb-4 flex items-center justify-between">
              <h3 className="font-sans font-bold text-white text-sm">
                {t.nodeDetails}
              </h3>
              <span className="text-[9px] font-mono text-outline px-1.5 py-0.5 bg-surface-container-high rounded border border-outline-variant/50">
                DOSSIER v2
              </span>
            </div>

            {selectedNode ? (
              <div className="space-y-4">
                {/* Visual Header */}
                <div className="flex items-center gap-3 bg-surface-container-low p-3 rounded-lg border border-outline-variant/60">
                  <div 
                    className="w-12 h-12 rounded-lg flex items-center justify-center border"
                    style={{ borderColor: getNodeColor(selectedNode.type), background: `${getNodeColor(selectedNode.type)}10` }}
                  >
                    <span 
                      className="material-symbols-outlined text-2xl"
                      style={{ color: getNodeColor(selectedNode.type) }}
                    >
                      {getNodeIcon(selectedNode.type)}
                    </span>
                  </div>
                  <div className="flex-1 overflow-hidden">
                    <h4 className="text-white text-xs font-sans font-bold truncate">
                      {selectedNode.label}
                    </h4>
                    <span className="text-[10px] font-mono text-outline tracking-wider uppercase">
                      {selectedNode.type}
                    </span>
                  </div>
                </div>

                {/* Hotlist Badge / Status */}
                <div>
                  <button
                    id="btn-toggle-hotlist"
                    onClick={handleToggleHotlist}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-sans font-semibold border transition-all ${
                      selectedNode.isHotlisted
                        ? 'bg-error-container text-error border-error/50'
                        : 'bg-surface-container-high text-[#c6c5d4] border-outline-variant hover:border-outline'
                    }`}
                  >
                    <span className="flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-sm">warning</span>
                      <span>{t.hotlistStatus}</span>
                    </span>
                    <span className="font-mono text-[9px] uppercase tracking-wider">
                      {selectedNode.isHotlisted ? t.hotlistActive : t.hotlistNormal}
                    </span>
                  </button>
                  {selectedNode.isHotlisted && (
                    <p className="text-[9px] text-[#ffb4ab] mt-1.5 font-mono leading-normal bg-error/10 p-2 rounded border border-error/20">
                      ⚠️ {t.restrictedAlert}
                    </p>
                  )}
                </div>

                {/* Risk Tracker */}
                <div className="space-y-1">
                  <div className="flex justify-between text-xs text-[#c6c5d4]">
                    <span>{t.riskScale}</span>
                    <span className={`font-mono font-bold ${selectedNode.riskScore > 75 ? 'text-error' : 'text-[#ffd799]'}`}>
                      {selectedNode.riskScore}%
                    </span>
                  </div>
                  <div className="w-full h-1.5 bg-surface-container-low rounded-full overflow-hidden">
                    <div 
                      className="h-full rounded-full transition-all"
                      style={{ 
                        width: `${selectedNode.riskScore}%`,
                        backgroundColor: selectedNode.riskScore > 75 ? '#ffb4ab' : selectedNode.riskScore > 40 ? '#ffd799' : '#3ce36a' 
                      }}
                    ></div>
                  </div>
                </div>

                {/* Detail Dossier Matrix */}
                <div className="space-y-2 bg-surface-container-low p-3.5 rounded-lg border border-outline-variant/40">
                  <span className="text-[10px] font-mono text-outline tracking-widest uppercase block mb-1">
                    {language === 'en' ? 'DOSSIER METADATA' : 'بيانات الملف المصنف'}
                  </span>
                  <div className="max-h-[140px] overflow-y-auto space-y-1.5 pr-1 text-xs">
                    {Object.entries(selectedNode.details).map(([key, value]) => (
                      <div key={key} className="flex flex-col border-b border-outline-variant/30 pb-1.5">
                        <span className="text-[10px] font-mono text-outline uppercase">{key}</span>
                        <span className="text-white font-medium break-words">{value}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Connected nodes */}
                <div className="space-y-2">
                  <span className="text-[10px] font-mono text-outline tracking-widest uppercase block">
                    {t.connectedNodes} ({connectedEntities.length})
                  </span>
                  <div className="max-h-[100px] overflow-y-auto space-y-1.5 pr-1">
                    {connectedEntities.length === 0 ? (
                      <span className="text-[10px] text-outline block italic">No linkages mapped yet.</span>
                    ) : (
                      connectedEntities.map((item, idx) => (
                        <div
                          key={idx}
                          onClick={() => setSelectedNodeId(item.node!.id)}
                          className="flex items-center justify-between p-2 bg-surface-container-high rounded-md border border-outline-variant/40 hover:border-primary cursor-pointer transition-all"
                        >
                          <div className="flex items-center gap-1.5 truncate">
                            <span 
                              className="w-1.5 h-1.5 rounded-full" 
                              style={{ backgroundColor: getNodeColor(item.node!.type) }}
                            ></span>
                            <span className="text-[10px] text-white font-sans font-medium truncate max-w-[100px]">
                              {item.node!.label}
                            </span>
                          </div>
                          <span className="text-[8px] font-mono bg-surface-container-lowest px-1.5 py-0.5 rounded text-outline border border-outline-variant/30">
                            {item.relationship}
                          </span>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-center text-outline p-6 space-y-3">
                <span className="material-symbols-outlined text-4xl">travel_explore</span>
                <p className="text-xs font-mono leading-normal">{t.noNodeSelected}</p>
              </div>
            )}
          </div>

          {/* Delete Action button if node selected */}
          {selectedNode && (
            <button
              id="btn-delete-node"
              onClick={() => {
                if (confirm(language === 'en' ? 'Confirm permanent deletion of target dossier from command repository?' : 'تأكيد الحذف النهائي للملف المستهدف من مستودع الاستخبارات؟')) {
                  onDeleteNode(selectedNode.id);
                  setSelectedNodeId(null);
                }
              }}
              className="w-full py-1.5 bg-error/10 hover:bg-error/20 text-error rounded-lg text-[10px] font-mono font-bold transition-all border border-error/30"
            >
              {t.delete}
            </button>
          )}
        </div>
      </div>

      {/* MODAL 1: Create Node */}
      {showAddModal && (
        <div className="fixed inset-0 bg-[#060e20]/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-surface-container p-6 rounded-xl border border-outline-variant max-w-md w-full space-y-4">
            <h3 className="font-sans font-bold text-white text-base border-b border-outline-variant pb-3">
              {t.addNode}
            </h3>
            <form onSubmit={handleCreateNode} className="space-y-3.5">
              <div>
                <label className="block text-xs font-sans font-medium text-[#c6c5d4] mb-1">{t.entityType}</label>
                <select
                  value={nodeType}
                  onChange={(e: any) => setNodeType(e.target.value)}
                  className="w-full bg-surface-container-lowest border border-outline-variant text-white text-xs px-3 py-2 rounded-lg outline-none"
                >
                  <option value="person">{t.person}</option>
                  <option value="phone">{t.phone}</option>
                  <option value="vehicle">{t.vehicle}</option>
                  <option value="bank_account">{t.bankAccount}</option>
                  <option value="location">{t.location}</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-sans font-medium text-[#c6c5d4] mb-1">{t.entityLabel}</label>
                <input
                  type="text"
                  required
                  placeholder={language === 'en' ? 'Suspect name, phone number, registration plate...' : 'اسم المشتبه به، رقم الهاتف، رقم لوحة المركبة...'}
                  value={nodeName}
                  onChange={(e) => setNodeName(e.target.value)}
                  className="w-full bg-surface-container-lowest border border-outline-variant text-white text-xs px-3 py-2 rounded-lg outline-none"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-sans font-medium text-[#c6c5d4] mb-1">
                  <span>{t.riskScore}</span>
                  <span className="text-primary font-bold">{nodeRisk}</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={nodeRisk}
                  onChange={(e) => setNodeRisk(Number(e.target.value))}
                  className="w-full accent-primary bg-surface-container-lowest rounded-lg appearance-none h-1"
                />
              </div>

              <div>
                <label className="block text-xs font-sans font-medium text-[#c6c5d4] mb-1">Dossier Notes</label>
                <textarea
                  rows={3}
                  placeholder={language === 'en' ? 'Add background dossier details, source agency notes...' : 'أدخل تفاصيل وملاحظات الملف الاستخباراتي، والجهة المصدرية...'}
                  value={nodeDossier}
                  onChange={(e) => setNodeDossier(e.target.value)}
                  className="w-full bg-surface-container-lowest border border-outline-variant text-white text-xs px-3 py-2 rounded-lg outline-none resize-none"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-outline-variant">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 bg-surface-container-high text-white text-xs rounded-lg hover:bg-surface-container-highest transition-all"
                >
                  {t.cancel}
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-primary text-on-primary text-xs font-bold rounded-lg hover:bg-[#8690ee] transition-all"
                >
                  {t.save}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: Create Link */}
      {showLinkModal && (
        <div className="fixed inset-0 bg-[#060e20]/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-surface-container p-6 rounded-xl border border-outline-variant max-w-md w-full space-y-4">
            <h3 className="font-sans font-bold text-white text-base border-b border-outline-variant pb-3">
              {t.addLink}
            </h3>
            <form onSubmit={handleCreateLink} className="space-y-3.5">
              <div>
                <label className="block text-xs font-sans font-medium text-[#c6c5d4] mb-1">{t.sourceNode}</label>
                <select
                  value={sourceId}
                  onChange={(e) => setSourceId(e.target.value)}
                  className="w-full bg-surface-container-lowest border border-outline-variant text-white text-xs px-3 py-2 rounded-lg outline-none"
                >
                  <option value="">-- Select Source --</option>
                  {nodes.map((n) => (
                    <option key={n.id} value={n.id}>[{n.type.toUpperCase()}] {n.label}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-sans font-medium text-[#c6c5d4] mb-1">{t.targetNode}</label>
                <select
                  value={targetId}
                  onChange={(e) => setTargetId(e.target.value)}
                  className="w-full bg-surface-container-lowest border border-outline-variant text-white text-xs px-3 py-2 rounded-lg outline-none"
                >
                  <option value="">-- Select Target --</option>
                  {nodes.map((n) => (
                    <option key={n.id} value={n.id}>[{n.type.toUpperCase()}] {n.label}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-sans font-medium text-[#c6c5d4] mb-1">{t.relationship}</label>
                <input
                  type="text"
                  required
                  placeholder="e.g., Registered Owner, Money Recipient, Burner Association"
                  value={relationship}
                  onChange={(e) => setRelationship(e.target.value)}
                  className="w-full bg-surface-container-lowest border border-outline-variant text-white text-xs px-3 py-2 rounded-lg outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-sans font-medium text-[#c6c5d4] mb-1">{t.confidenceLevel}</label>
                <select
                  value={confidence}
                  onChange={(e: any) => setConfidence(e.target.value)}
                  className="w-full bg-surface-container-lowest border border-outline-variant text-white text-xs px-3 py-2 rounded-lg outline-none"
                >
                  <option value="high">{t.high}</option>
                  <option value="medium">{t.medium}</option>
                  <option value="low">{t.low}</option>
                </select>
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-outline-variant">
                <button
                  type="button"
                  onClick={() => setShowLinkModal(false)}
                  className="px-4 py-2 bg-surface-container-high text-white text-xs rounded-lg hover:bg-surface-container-highest transition-all"
                >
                  {t.cancel}
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-primary text-on-primary text-xs font-bold rounded-lg hover:bg-[#8690ee] transition-all"
                >
                  {language === 'en' ? 'Create Relation' : 'إنشاء العلاقة'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
