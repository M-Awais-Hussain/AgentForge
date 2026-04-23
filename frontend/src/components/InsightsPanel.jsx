import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { DiffEditor } from '@monaco-editor/react';
import {
  Brain, ListChecks, GitCompare, Shield, Activity,
  Layers, Zap, Code, Tag, CheckCircle2, AlertTriangle,
  Copy, Check, ChevronDown, ChevronUp, FileCode2, Sparkles
} from 'lucide-react';
import useStore from '../store/store';
import SecurityGauge from './SecurityGauge';

const TABS = [
  { id: 'summary', label: 'AI Insights', icon: Brain },
  { id: 'diff', label: 'Diff View', icon: GitCompare },
  { id: 'metrics', label: 'Metrics', icon: Activity },
];

const InsightsPanel = () => {
  const result = useStore((s) => s.result);
  const code = useStore((s) => s.code);
  const language = useStore((s) => s.language);
  const isProcessing = useStore((s) => s.isProcessing);
  const applyRefactoredCode = useStore((s) => s.applyRefactoredCode);
  const [activeTab, setActiveTab] = useState('summary');
  const [copied, setCopied] = useState(false);
  const [issuesExpanded, setIssuesExpanded] = useState(true);

  // Idle state
  if (!result && !isProcessing) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-white/30 group p-8 relative" id="insights-panel">
        <div className="absolute inset-0 bg-gradient-to-br from-[#4facfe]/5 to-[#9b51e0]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
        <div className="relative mb-6">
          <div className="absolute inset-0 bg-[#4facfe]/20 blur-3xl rounded-full scale-[2] opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
          <FileCode2 size={56} className="relative opacity-20 group-hover:opacity-40 transition-all duration-500 transform group-hover:-translate-y-1" />
        </div>
        <p className="text-[11px] font-black uppercase tracking-[0.35em] text-white/40 mb-3">AI Insights</p>
        <p className="text-[11px] text-white/30 text-center max-w-[260px] leading-relaxed">
          Select <span className="text-white/50 font-semibold">"Analyze &amp; Refactor"</span> to view generated insights, performance metrics, and refactoring suggestions.
        </p>
      </div>
    );
  }

  // Processing state
  if (isProcessing && !result) {
    return (
      <div className="h-full flex flex-col items-center justify-center p-6 relative" id="insights-panel">
        <div className="absolute inset-0 bg-gradient-to-t from-[#4facfe]/10 to-transparent animate-pulse" />
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
          className="relative w-16 h-16 mb-6"
        >
          <div className="absolute inset-0 rounded-full border-2 border-white/5 border-t-[#4facfe] shadow-[0_0_15px_rgba(79,172,254,0.5)]" />
        </motion.div>
        <p className="text-[10px] font-black uppercase tracking-[0.4em] text-gradient-aurora mb-2">Processing</p>
        <p className="text-[10px] text-white/40">AI agents are analyzing your codebase</p>
      </div>
    );
  }

  if (!result) return null;

  const { summary, intent, intent_category, complexity, issues, refactored_code, diff, security_score, metrics } = result;

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(refactored_code || '');
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (e) { /* ignore */ }
  };

  return (
    <div className="h-full flex flex-col overflow-hidden bg-black/20" id="insights-panel">
      {/* Tabs */}
      <div className="flex border-b border-white/10 shrink-0">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 flex items-center justify-center gap-2 px-2 py-4 text-[11px] font-black uppercase tracking-[0.15em] transition-all relative ${
                isActive
                  ? 'text-white bg-white/10'
                  : 'text-white/40 hover:text-white/70 hover:bg-white/5'
              }`}
              id={`tab-${tab.id}`}
            >
              <Icon size={14} className={isActive ? 'text-[#4facfe]' : ''} />
              <span className="hidden xl:inline">{tab.label}</span>
              {isActive && (
                <motion.div
                  layoutId="activeTabIndicator"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#4facfe] to-[#00f2fe] shadow-[0_0_10px_rgba(79,172,254,0.5)]"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto custom-scrollbar relative">
        <AnimatePresence mode="wait">
          {/* ── Summary Tab ── */}
          {activeTab === 'summary' && (
            <motion.div
              key="summary"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="p-6 space-y-6 pb-12"
            >
              {/* Intent Badge */}
              {intent_category && (
                <div className="flex items-center gap-2">
                  <Tag size={14} className="text-[#9b51e0]" />
                  <span className="px-3 py-1 bg-[#9b51e0]/15 border border-[#9b51e0]/30 rounded-full text-[11px] font-black text-[#9b51e0] uppercase tracking-widest shadow-[0_0_15px_rgba(155,81,224,0.15)]">
                    {intent_category}
                  </span>
                </div>
              )}

              {/* AI Summary */}
              {summary && (
                <div className="bg-white/8 rounded-2xl p-5 border border-white/10 hover:border-white/20 transition-all">
                  <h4 className="text-[11px] font-black uppercase tracking-[0.2em] text-[#4facfe] mb-4 flex items-center gap-2">
                    <Brain size={14} />
                    AI Summary
                  </h4>
                  <p className="text-[13px] text-white/90 leading-relaxed font-medium">{summary}</p>
                </div>
              )}

              {/* Intent */}
              {intent && (
                <div className="bg-black/30 rounded-2xl p-5 border border-white/5 relative overflow-hidden group">
                  <h4 className="text-[11px] font-black uppercase tracking-[0.2em] text-cyan-400 mb-3 flex items-center gap-2">
                    <Sparkles size={14} className="text-cyan-400" />
                    Intent
                  </h4>
                  <p className="text-[13px] text-white/80 leading-relaxed italic font-medium">"{intent}"</p>
                </div>
              )}

              {/* Complexity */}
              {complexity && (
                <div className="flex gap-4">
                  <div className="flex-1 bg-white/5 rounded-2xl p-5 border border-white/5 text-center hover:bg-white/8 transition-colors">
                    <div className="text-[10px] font-black uppercase tracking-widest text-white/40 mb-2">Time Complexity</div>
                    <div className="text-xl font-black text-white font-mono tracking-tight">{complexity.time || 'N/A'}</div>
                  </div>
                  <div className="flex-1 bg-white/5 rounded-2xl p-5 border border-white/5 text-center hover:bg-white/8 transition-colors">
                    <div className="text-[10px] font-black uppercase tracking-widest text-white/40 mb-2">Cyclomatic</div>
                    <div className="text-xl font-black text-white font-mono tracking-tight">{(complexity.cyclomatic || 0).toFixed(1)}</div>
                  </div>
                </div>
              )}

              {/* Security Gauge */}
              {security_score !== undefined && (
                <div className="flex flex-col items-center py-6 relative">
                  <div className="absolute inset-0 bg-gradient-to-b from-[#43e97b]/5 to-transparent blur-3xl rounded-full opacity-50" />
                  <SecurityGauge score={security_score} size={140} />
                </div>
              )}

              {/* Issues */}
              {issues && issues.length > 0 && (
                <div className="pt-2">
                  <button
                    onClick={() => setIssuesExpanded(!issuesExpanded)}
                    className="flex items-center justify-between w-full text-[11px] font-black uppercase tracking-[0.2em] text-[#ff4b2b] mb-4 hover:text-[#ff4b2b]/80 transition-colors group"
                  >
                    <span className="flex items-center gap-2">
                      <AlertTriangle size={14} className="group-hover:scale-110 transition-transform" />
                      Issues ({issues.length})
                    </span>
                    {issuesExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                  </button>
                  <AnimatePresence>
                    {issuesExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="space-y-3 overflow-hidden"
                      >
                        {issues.map((issue, i) => (
                          <div key={i} className="flex items-start gap-3 bg-[#ff4b2b]/8 rounded-xl p-4 border border-[#ff4b2b]/15 hover:border-[#ff4b2b]/30 transition-colors">
                            <span className="w-2 h-2 rounded-full bg-[#ff4b2b] mt-1.5 shrink-0 shadow-[0_0_10px_rgba(255,75,43,0.6)]" />
                            <span className="text-[13px] text-white/80 leading-relaxed">{issue}</span>
                          </div>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )}
            </motion.div>
          )}

          {/* ── Diff Tab ── */}
          {activeTab === 'diff' && (
            <motion.div
              key="diff"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="h-full flex flex-col relative bg-black/40"
            >
              {refactored_code && (
                <div className="flex items-center gap-2 p-2 border-b border-white/5 bg-black/20 shrink-0">
                  <button
                    onClick={() => applyRefactoredCode()}
                    className="flex-1 px-3 py-1.5 bg-[#43e97b]/10 border border-[#43e97b]/30 rounded-lg text-[10px] font-bold text-[#43e97b] hover:bg-[#43e97b]/20 transition-colors uppercase tracking-widest shadow-[0_0_10px_rgba(67,233,123,0.1)]"
                  >
                    Apply Changes
                  </button>
                  <button
                    onClick={handleCopyCode}
                    className="flex-1 flex items-center justify-center gap-2 px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-[10px] font-bold text-white/70 hover:text-white hover:bg-white/10 transition-all uppercase tracking-widest"
                  >
                    {copied ? <Check size={12} className="text-[#43e97b]" /> : <Copy size={12} />}
                    {copied ? 'Copied!' : 'Copy'}
                  </button>
                </div>
              )}
              <div className="flex-1 overflow-hidden">
              {refactored_code && (
                <DiffEditor
                  height="100%"
                  language={language}
                  original={code || ''}
                  modified={refactored_code || ''}
                  theme="vs-dark"
                  options={{
                    minimap: { enabled: false },
                    fontSize: 12,
                    fontFamily: 'JetBrains Mono',
                    readOnly: true,
                    padding: { top: 16 },
                    wordWrap: 'on',
                    renderSideBySide: false,
                    scrollBeyondLastLine: false,
                    lineNumbers: 'on',
                    renderOverviewRuler: false,
                    scrollbar: { vertical: 'auto', horizontal: 'hidden' },
                  }}
                />
              )}
              </div>
            </motion.div>
          )}

          {/* ── Metrics Tab ── */}
          {activeTab === 'metrics' && (
            <motion.div
              key="metrics"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="p-5 space-y-4"
            >
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: 'NLOC', value: metrics?.nloc || 0, icon: Layers, color: 'text-[#4facfe]' },
                  { label: 'Tokens', value: metrics?.token_count || 0, icon: Code, color: 'text-[#9b51e0]' },
                  { label: 'Complexity', value: (metrics?.average_cyclomatic_complexity || 0).toFixed(2), icon: Zap, color: 'text-[#00f2fe]' },
                  { label: 'Functions', value: metrics?.functions?.length || 0, icon: Activity, color: 'text-[#f6d365]' },
                ].map((m, i) => {
                  const MIcon = m.icon;
                  return (
                    <div key={i} className="bg-white/5 rounded-2xl p-4 border border-white/5 hover:border-white/10 transition-all group">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[9px] font-bold uppercase tracking-widest text-white/40">{m.label}</span>
                        <MIcon size={14} className={`${m.color} opacity-40 group-hover:opacity-100 transition-opacity`} />
                      </div>
                      <div className="text-2xl font-black text-white tracking-tighter tabular-nums">{m.value}</div>
                    </div>
                  );
                })}
              </div>

              {/* Function Details */}
              {metrics?.functions && metrics.functions.length > 0 && (
                <div className="pt-2">
                  <h4 className="text-[10px] font-bold uppercase tracking-widest text-white/50 mb-3">Functions</h4>
                  <div className="bg-black/30 rounded-2xl border border-white/5 overflow-hidden">
                    {metrics.functions.map((fn, i) => (
                      <div key={i} className="flex items-center justify-between px-4 py-3 border-b border-white/5 last:border-b-0 hover:bg-white/5 transition-colors">
                        <span className="text-[11px] font-mono text-white/80 truncate flex-1">{fn.name}</span>
                        <div className="flex items-center gap-4 shrink-0">
                          <span className={`px-2 py-1 rounded-md text-[9px] font-bold uppercase tracking-wider ${
                            fn.cyclomatic_complexity > 10 ? 'bg-[#ff4b2b]/10 text-[#ff4b2b]' :
                            fn.cyclomatic_complexity > 5 ? 'bg-[#f6d365]/10 text-[#f6d365]' :
                            'bg-[#43e97b]/10 text-[#43e97b]'
                          }`}>
                            CC:{fn.cyclomatic_complexity}
                          </span>
                          <span className="text-[10px] text-white/40 font-mono tabular-nums">{fn.nloc}L</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default InsightsPanel;
