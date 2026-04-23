import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, Trash2, ArrowDownToLine, Lock, Unlock } from 'lucide-react';
import useStore from '../store/store';

const typeColors = {
  log: 'text-white/60',
  step: 'text-[#4facfe]',
  result: 'text-[#43e97b]',
  error: 'text-[#ff4b2b]',
};

const stepBadgeColors = {
  analysis: 'bg-[#4facfe]/10 text-[#4facfe] border-[#4facfe]/20',
  intent: 'bg-[#9b51e0]/10 text-[#9b51e0] border-[#9b51e0]/20',
  refactor: 'bg-[#00f2fe]/10 text-[#00f2fe] border-[#00f2fe]/20',
  validation: 'bg-[#f6d365]/10 text-[#f6d365] border-[#f6d365]/20',
  diff: 'bg-[#43e97b]/10 text-[#43e97b] border-[#43e97b]/20',
  system: 'bg-white/10 text-white/60 border-white/20',
  final: 'bg-[#43e97b]/10 text-[#43e97b] border-[#43e97b]/20',
};

const LogPanel = () => {
  const logs = useStore((s) => s.logs);
  const clearLogs = useStore((s) => s.clearLogs);
  const scrollRef = useRef(null);
  const [autoScroll, setAutoScroll] = useState(true);

  useEffect(() => {
    if (autoScroll && scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs, autoScroll]);

  const formatTime = (timestamp) => {
    if (!timestamp) return '--:--:--';
    try {
      const d = new Date(timestamp);
      return d.toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' });
    } catch {
      return '--:--:--';
    }
  };

  return (
    <div className="h-full flex flex-col bg-black/60 relative overflow-hidden backdrop-blur-md" id="log-panel">
      {/* Top subtle gradient line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      {/* Header */}
      <div className="flex items-center justify-between px-5 py-2.5 border-b border-white/5 bg-white/5 shrink-0 relative z-10">
        <div className="flex items-center gap-3">
          <Terminal size={14} className="text-white/40" />
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white/60">
            Terminal
          </span>
          {logs.length > 0 && (
            <span className="px-2 py-0.5 bg-white/10 rounded-md text-[9px] font-bold text-white/60 tabular-nums">
              {logs.length}
            </span>
          )}
        </div>
        <div className="flex items-center gap-2" style={{ marginRight: '32px' }}>
          <button
            onClick={() => setAutoScroll(!autoScroll)}
            className={`p-1.5 rounded-lg transition-colors ${autoScroll ? 'text-[#4facfe] bg-[#4facfe]/10' : 'text-white/40 hover:text-white/70 hover:bg-white/5'}`}
            title={autoScroll ? 'Auto-scroll ON' : 'Auto-scroll OFF'}
            id="log-autoscroll-btn"
          >
            {autoScroll ? <Lock size={12} /> : <Unlock size={12} />}
          </button>
          <button
            onClick={() => {
              if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
            }}
            className="p-1.5 rounded-lg text-white/40 hover:text-white/70 hover:bg-white/5 transition-colors"
            title="Scroll to bottom"
          >
            <ArrowDownToLine size={12} />
          </button>
          <button
            onClick={clearLogs}
            className="p-1.5 rounded-lg text-white/40 hover:text-[#ff4b2b] hover:bg-[#ff4b2b]/10 transition-colors"
            title="Clear logs"
            id="log-clear-btn"
          >
            <Trash2 size={12} />
          </button>
        </div>
      </div>

      {/* Log entries */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto overflow-x-hidden px-5 py-3 custom-scrollbar font-mono relative z-10">
        {logs.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-white/30 text-[10px] uppercase tracking-widest font-sans gap-2">
            <Terminal size={24} className="opacity-20 mb-1" />
            <span>Awaiting telemetry...</span>
          </div>
        ) : (
          <AnimatePresence mode="popLayout">
            {logs.map((log, index) => (
              <motion.div
                key={log.id || index}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.15 }}
                className="flex items-start gap-3 py-1 group hover:bg-white/5 rounded-lg px-2 -mx-2 transition-colors"
              >
                <span className="text-[10px] text-white/30 shrink-0 tabular-nums mt-0.5">
                  [{formatTime(log.timestamp)}]
                </span>
                <span className={`text-[9px] font-bold uppercase px-1.5 py-0.5 rounded-md border shrink-0 mt-0.5 ${stepBadgeColors[log.step] || stepBadgeColors.system}`}>
                  {log.step || 'sys'}
                </span>
                <span className={`text-[13px] ${typeColors[log.type] || 'text-white/50'} break-all leading-relaxed font-medium`}>
                  {log.message}
                </span>
              </motion.div>
            ))}
          </AnimatePresence>
        )}
      </div>
    </div>
  );
};

export default LogPanel;
