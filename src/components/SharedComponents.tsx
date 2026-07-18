import React, { useState, useMemo } from 'react';
import { Language } from '../types';

// ==========================================
// 1. STATUS BADGES
// ==========================================
export type BadgeType = 'critical' | 'warning' | 'info' | 'success' | 'pending';

interface StatusBadgeProps {
  status: string;
  type?: BadgeType;
}

export function StatusBadge({ status, type }: StatusBadgeProps) {
  // Map typical string statuses to police color codes
  const resolvedType = useMemo<BadgeType>(() => {
    if (type) return type;
    const s = status.toLowerCase();
    if (s.includes('heinous') || s.includes('critical') || s.includes('high') || s.includes('flagged') || s.includes('denied')) {
      return 'critical';
    }
    if (s.includes('pending') || s.includes('under investigation') || s.includes('warning')) {
      return 'pending';
    }
    if (s.includes('closed') || s.includes('resolved') || s.includes('cleared') || s.includes('success') || s.includes('non-heinous')) {
      return 'success';
    }
    return 'info';
  }, [status, type]);

  const classes = {
    critical: 'bg-red-500/15 text-red-400 border border-red-500/30',
    pending: 'bg-amber-500/15 text-amber-400 border border-amber-500/30',
    success: 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30',
    info: 'bg-sky-500/15 text-sky-400 border border-sky-500/30'
  };

  return (
    <span className={`inline-flex items-center px-2.5 py-1 rounded text-[10px] font-mono font-semibold tracking-wider uppercase ${classes[resolvedType]}`}>
      <span className="w-1.5 h-1.5 rounded-full bg-current mr-1.5 animate-pulse"></span>
      {status}
    </span>
  );
}

// ==========================================
// 2. STAT CARDS
// ==========================================
interface StatCardProps {
  title: string;
  value: string | number;
  icon: string;
  desc?: string;
  trend?: {
    value: string;
    isUp: boolean;
  };
  onClick?: () => void;
}

export function StatCard({ title, value, icon, desc, trend, onClick }: StatCardProps) {
  return (
    <div
      onClick={onClick}
      className={`bg-slate-900/60 p-5 rounded-xl border border-slate-800 hover:border-teal-500/50 hover:shadow-lg hover:shadow-teal-500/5 transition-all duration-300 group cursor-pointer`}
    >
      <div className="flex justify-between items-start">
        <div className="space-y-1">
          <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block">{title}</span>
          <span className="text-3xl font-mono font-bold text-white tracking-tight group-hover:text-teal-400 transition-colors">
            {value}
          </span>
        </div>
        <div className="p-2.5 bg-slate-800/80 rounded-lg border border-slate-700 text-teal-400 group-hover:bg-teal-500 group-hover:text-slate-950 transition-all duration-300">
          <span className="material-symbols-outlined text-2xl block">{icon}</span>
        </div>
      </div>
      {(desc || trend) && (
        <div className="flex items-center justify-between mt-4 pt-3 border-t border-slate-800/60">
          {desc && <span className="text-[11px] text-slate-400">{desc}</span>}
          {trend && (
            <span className={`text-[10px] font-mono font-bold flex items-center gap-0.5 ${trend.isUp ? 'text-emerald-400' : 'text-red-400'}`}>
              <span className="material-symbols-outlined text-[12px]">{trend.isUp ? 'trending_up' : 'trending_down'}</span>
              {trend.value}
            </span>
          )}
        </div>
      )}
    </div>
  );
}

// ==========================================
// 3. CHART CARD CONTAINERS
// ==========================================
interface ChartCardProps {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  action?: React.ReactNode;
}

export function ChartCard({ title, subtitle, children, action }: ChartCardProps) {
  return (
    <div className="bg-slate-900/60 p-5 rounded-xl border border-slate-800 flex flex-col justify-between space-y-4">
      <div className="flex justify-between items-start border-b border-slate-800/80 pb-3">
        <div>
          <h3 className="text-sm font-sans font-bold text-white tracking-wide">{title}</h3>
          {subtitle && <p className="text-[10px] text-slate-400 mt-0.5">{subtitle}</p>}
        </div>
        {action}
      </div>
      <div className="flex-1 w-full relative min-h-[220px]">
        {children}
      </div>
    </div>
  );
}

// ==========================================
// 4. DATA TABLES (Sortable, Filterable, Expandable)
// ==========================================
interface Column<T> {
  header: string;
  accessor: (item: T) => React.ReactNode;
  sortKey?: keyof T;
}

interface DataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  filterOptions?: {
    label: string;
    key: string;
    options: string[];
    selected: string;
    onChange: (val: string) => void;
  }[];
  searchPlaceholder?: string;
  onRowClick?: (item: T) => void;
  expandedRowRender?: (item: T) => React.ReactNode;
  emptyMessage?: string;
}

export function DataTable<T extends { id?: string; caseMasterID?: string }>({
  data,
  columns,
  filterOptions,
  searchPlaceholder,
  onRowClick,
  expandedRowRender,
  emptyMessage = 'No matching operational logs located.'
}: DataTableProps<T>) {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortKey, setSortKey] = useState<string | null>(null);
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  const [expandedRows, setExpandedRows] = useState<Record<string, boolean>>({});

  // Filter & Search logic
  const processedData = useMemo(() => {
    let result = [...data];

    // Search bar matching
    if (searchTerm) {
      const lower = searchTerm.toLowerCase();
      result = result.filter((item: any) => {
        return Object.values(item).some((val) => {
          if (typeof val === 'string' || typeof val === 'number') {
            return String(val).toLowerCase().includes(lower);
          }
          return false;
        });
      });
    }

    // Sort
    if (sortKey) {
      result.sort((a: any, b: any) => {
        const valA = a[sortKey];
        const valB = b[sortKey];
        if (valA === undefined || valB === undefined) return 0;
        if (typeof valA === 'string') {
          return sortOrder === 'asc'
            ? valA.localeCompare(valB)
            : valB.localeCompare(valA);
        }
        return sortOrder === 'asc' ? valA - valB : valB - valA;
      });
    }

    return result;
  }, [data, searchTerm, sortKey, sortOrder]);

  const handleSort = (key: any) => {
    if (sortKey === key) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortOrder('asc');
    }
  };

  const toggleRow = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setExpandedRows((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-4">
      {/* Top filter and search actions bar */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
        {searchPlaceholder && (
          <div className="flex items-center bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 focus-within:border-teal-500 transition-all flex-1 max-w-md">
            <span className="material-symbols-outlined text-slate-500 text-sm mr-2">search</span>
            <input
              type="text"
              placeholder={searchPlaceholder}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-transparent text-xs text-white placeholder-slate-500 outline-none w-full font-sans"
            />
            {searchTerm && (
              <button onClick={() => setSearchTerm('')} className="text-slate-500 hover:text-white text-xs">
                ✕
              </button>
            )}
          </div>
        )}

        {filterOptions && filterOptions.length > 0 && (
          <div className="flex flex-wrap items-center gap-3">
            {filterOptions.map((opt, idx) => (
              <div key={idx} className="flex items-center gap-1.5 bg-slate-900 border border-slate-800 rounded-lg px-2 py-1">
                <span className="text-[10px] font-mono text-slate-400 uppercase">{opt.label}:</span>
                <select
                  value={opt.selected}
                  onChange={(e) => opt.onChange(e.target.value)}
                  className="bg-transparent text-[10px] font-semibold text-teal-400 outline-none cursor-pointer"
                >
                  <option value="ALL">ALL / ಎಲ್ಲಾ</option>
                  {opt.options.map((o) => (
                    <option key={o} value={o}>
                      {o}
                    </option>
                  ))}
                </select>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Table grid layout */}
      <div className="overflow-x-auto rounded-xl border border-slate-800 bg-slate-900/40">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="border-b border-slate-800 bg-slate-900/60 font-mono text-[10px] text-slate-400 uppercase tracking-wider">
              {expandedRowRender && <th className="py-3 px-4 w-10 text-center"></th>}
              {columns.map((col, idx) => (
                <th
                  key={idx}
                  onClick={() => col.sortKey && handleSort(col.sortKey)}
                  className={`py-3 px-4 font-semibold ${col.sortKey ? 'cursor-pointer hover:text-teal-400 select-none' : ''}`}
                >
                  <div className="flex items-center gap-1">
                    <span>{col.header}</span>
                    {col.sortKey && sortKey === col.sortKey && (
                      <span className="material-symbols-outlined text-[10px]">
                        {sortOrder === 'asc' ? 'arrow_upward' : 'arrow_downward'}
                      </span>
                    )}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {processedData.length === 0 ? (
              <tr>
                <td colSpan={columns.length + (expandedRowRender ? 1 : 0)} className="py-12 text-center text-slate-500 italic">
                  {emptyMessage}
                </td>
              </tr>
            ) : (
              processedData.map((item, idx) => {
                const uniqueId = item.id || item.caseMasterID || `row-${idx}`;
                const isExpanded = expandedRows[uniqueId];

                return (
                  <React.Fragment key={uniqueId}>
                    <tr
                      onClick={() => onRowClick?.(item)}
                      className={`border-b border-slate-800/60 hover:bg-slate-800/40 transition-colors cursor-pointer ${
                        isExpanded ? 'bg-slate-800/20' : ''
                      }`}
                    >
                      {expandedRowRender && (
                        <td className="py-3 px-4 text-center">
                          <button
                            onClick={(e) => toggleRow(uniqueId, e)}
                            className="p-1 text-slate-500 hover:text-teal-400 rounded-md hover:bg-slate-800/80 transition-all block"
                          >
                            <span className="material-symbols-outlined text-xs block transform transition-transform duration-200">
                              {isExpanded ? 'expand_less' : 'expand_more'}
                            </span>
                          </button>
                        </td>
                      )}
                      {columns.map((col, colIdx) => (
                        <td key={colIdx} className="py-3 px-4 text-slate-300">
                          {col.accessor(item)}
                        </td>
                      ))}
                    </tr>
                    {isExpanded && expandedRowRender && (
                      <tr>
                        <td colSpan={columns.length + 1} className="p-0 bg-slate-950/40 border-b border-slate-800/80">
                          <div className="p-5 animate-slideDown">
                            {expandedRowRender(item)}
                          </div>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ==========================================
// 5. TOAST COMPONENT
// ==========================================
interface ToastProps {
  message: string;
  type?: 'success' | 'warning' | 'error' | 'info';
  onClose: () => void;
}

export function Toast({ message, type = 'success', onClose }: ToastProps) {
  const bgClasses = {
    success: 'bg-emerald-950 border-emerald-500/50 text-emerald-300 shadow-emerald-950/25',
    warning: 'bg-amber-950 border-amber-500/50 text-amber-300 shadow-amber-950/25',
    error: 'bg-red-950 border-red-500/50 text-red-300 shadow-red-950/25',
    info: 'bg-slate-950 border-slate-800 text-slate-300 shadow-slate-950/25'
  };

  const iconName = {
    success: 'check_circle',
    warning: 'warning',
    error: 'error',
    info: 'info'
  };

  return (
    <div className={`fixed bottom-6 right-6 z-[100] flex items-center gap-3 px-4 py-3 rounded-xl border shadow-xl animate-slideUp font-sans text-xs ${bgClasses[type]}`}>
      <span className="material-symbols-outlined text-lg">{iconName[type]}</span>
      <span className="font-medium">{message}</span>
      <button onClick={onClose} className="p-0.5 hover:bg-white/10 rounded transition-all ml-4">
        <span className="material-symbols-outlined text-xs block">close</span>
      </button>
    </div>
  );
}

// ==========================================
// 6. MODAL & DRAWERS
// ==========================================
interface DrawerProps {
  isOpen: boolean;
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}

export function Drawer({ isOpen, title, onClose, children }: DrawerProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/80 backdrop-blur-sm animate-fadeIn">
      {/* Click outside backdrop close */}
      <div className="absolute inset-0 cursor-pointer" onClick={onClose}></div>
      
      {/* Slider */}
      <div className="relative w-full max-w-xl h-full bg-slate-950 border-l border-slate-800 shadow-2xl flex flex-col justify-between animate-slideLeft">
        <div className="p-6 border-b border-slate-800/80 flex justify-between items-center bg-slate-900/40">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-teal-500 animate-ping"></span>
            <h3 className="font-sans font-bold text-white text-base tracking-wide">{title}</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-white transition-all flex items-center justify-center border border-slate-800"
          >
            <span className="material-symbols-outlined text-sm block">close</span>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {children}
        </div>
      </div>
    </div>
  );
}
