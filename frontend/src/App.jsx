import React, { useCallback } from 'react';
import { motion } from 'framer-motion';
import { Bot, Sparkles, Loader2, Zap } from 'lucide-react';
import useStore from './store/store';
import { streamRefactor, cancelStream } from './api/client';
import AgentPanel from './components/AgentPanel';
import Editor from './components/Editor';
import InsightsPanel from './components/InsightsPanel';
import LogPanel from './components/LogPanel';
import WorkflowVisualizer from './components/WorkflowVisualizer';

function App() {
  const code = useStore((s) => s.code);
  const language = useStore((s) => s.language);
  const activeAgents = useStore((s) => s.activeAgents);
  const isProcessing = useStore((s) => s.isProcessing);
  const isRepoAnalyzing = useStore((s) => s.isRepoAnalyzing);
  const result = useStore((s) => s.result);
  const error = useStore((s) => s.error);

  const isLoading = isProcessing || isRepoAnalyzing;

  const handleProcess = useCallback(() => {
    if (!code.trim() || isLoading) return;
    const store = useStore.getState();
    streamRefactor(code, language, activeAgents, store);
  }, [code, language, activeAgents, isLoading]);

  const handleCancel = useCallback(() => {
    cancelStream();
    useStore.getState().stopProcessing();
  }, []);

  return (
    <div className="h-screen w-screen flex flex-col overflow-hidden relative" id="app-root">

      {/* Background */}
      <div className="mesh-bg">
        <div className="mesh-orb orb-1" />
        <div className="mesh-orb orb-2" />
        <div className="mesh-orb orb-3" />
      </div>

      <div className="flex-1 flex flex-col p-4 md:p-5 gap-4 z-10 h-full w-full max-w-[1920px] mx-auto overflow-hidden">

        {/* ── Header ── */}
        <header className="island-header shrink-0 flex items-center justify-between px-6 py-3">

          <div className="flex items-center gap-4">
            <motion.div
              className="bg-white/5 p-2 rounded-xl border border-white/10"
              animate={{ y: [0, -2, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              <Bot size={24} className="text-white" />
            </motion.div>

            <div>
              <h1 className="text-xl font-bold text-white flex items-center gap-2">
                AgentForge <Sparkles size={14} className="text-cyan-400" />
              </h1>
              <span className="text-[10px] text-slate-400">Developer Platform</span>
            </div>
          </div>

          <div className="hidden lg:flex flex-1 justify-center max-w-2xl px-8">
            <WorkflowVisualizer />
          </div>

          <div className="flex items-center gap-4">
            {isProcessing && (
              <button
                onClick={handleCancel}
                className="px-4 py-2 bg-red-500/10 border border-red-500/20 rounded-lg text-xs text-red-400"
              >
                Cancel
              </button>
            )}

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleProcess}
              disabled={isLoading || !code.trim()}
              className={`btn-premium flex items-center gap-2 px-6 py-2.5 rounded-xl text-white transition-all ${
                isProcessing ? 'btn-processing' : ''
              }`}
            >
              {isProcessing ? (
                <Loader2 size={18} className="animate-spin" />
              ) : (
                <Zap size={18} className="fill-current" />
              )}
              <span className="tracking-wide">
                {isProcessing ? 'Processing...' : 'Analyze & Refactor'}
              </span>
            </motion.button>
          </div>
        </header>

        {/* ── Agent Toggle Row (horizontal) ── */}
        <div className="shrink-0">
          <AgentPanel />
        </div>

        {/* ── Main Content: Editor + Insights ── */}
        <div className="flex-1 flex gap-4 min-h-0 overflow-hidden">

          {/* SOURCE EDITOR */}
          <main className="flex-1 glass-panel p-3 flex flex-col overflow-hidden relative">
            {error && (
              <div className="absolute top-4 left-4 right-4 z-20 px-4 py-3 bg-red-950/80 border border-red-500/30 rounded-xl flex items-center gap-3">
                <span className="text-sm text-red-200 flex-1">{error}</span>
              </div>
            )}
            <Editor />
          </main>

          {/* AI INSIGHTS */}
          <aside className="flex-1 glass-panel hidden lg:flex flex-col overflow-y-auto">
            <InsightsPanel />
          </aside>

        </div>

        <div className="h-[200px] shrink-0 glass-panel overflow-hidden">
          <LogPanel />
        </div>

      </div>
    </div>
  );
}

export default App;