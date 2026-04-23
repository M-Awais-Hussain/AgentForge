import React from 'react';
import { FolderGit2, Layers, Activity, Zap, AlertTriangle } from 'lucide-react';

/**
 * OutputPanel — now only used for repo results display in smaller viewports
 * where the InsightsPanel is not visible.
 * The main code analysis results are handled by InsightsPanel.
 */
const OutputPanel = ({ result }) => {
  if (!result || !result.repo_url) return null;

  const { repo_url, detected_language, total_files_analyzed, total_nloc, average_complexity, files, ai_summary, suggestions } = result;

  return (
    <div className="w-full h-full overflow-y-auto p-6 bg-slate-900/40 border border-slate-800/50 rounded-xl backdrop-blur-md custom-scrollbar">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-gradient-to-br from-cyan-600 to-blue-600 p-2 rounded-lg">
          <FolderGit2 size={18} className="text-white" />
        </div>
        <div>
          <h3 className="text-sm font-black text-white">Repository Analysis</h3>
          <p className="text-[10px] text-slate-400 font-mono truncate max-w-md">{repo_url}</p>
        </div>
        {detected_language && (
          <span className="ml-auto px-3 py-1 bg-blue-500/10 border border-blue-500/20 rounded-full text-[10px] font-black text-blue-400 uppercase tracking-wider">
            {detected_language}
          </span>
        )}
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        {[
          { label: 'Files', value: total_files_analyzed || 0, icon: <Layers size={14} />, color: 'text-blue-400' },
          { label: 'Total NLOC', value: total_nloc || 0, icon: <Activity size={14} />, color: 'text-cyan-400' },
          { label: 'Avg Complexity', value: (average_complexity || 0).toFixed(2), icon: <Zap size={14} />, color: 'text-indigo-400' },
        ].map((m, i) => (
          <div key={i} className="bg-slate-900/50 rounded-lg p-3 border border-slate-800/30">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[9px] font-black uppercase tracking-widest text-slate-500">{m.label}</span>
              <span className={`${m.color} opacity-60`}>{m.icon}</span>
            </div>
            <span className="text-2xl font-black text-white tracking-tighter">{m.value}</span>
          </div>
        ))}
      </div>

      {/* AI Summary */}
      {ai_summary && (
        <div className="mb-6">
          <h4 className="text-[11px] font-black uppercase tracking-[0.2em] text-cyan-400 mb-3">AI Summary</h4>
          <div className="bg-slate-900/40 rounded-lg p-4 border border-slate-800/30">
            <p className="text-sm text-slate-300 leading-relaxed whitespace-pre-wrap">{ai_summary}</p>
          </div>
        </div>
      )}

      {/* Suggestions */}
      {suggestions && suggestions.length > 0 && (
        <div className="mb-6">
          <h4 className="text-[11px] font-black uppercase tracking-[0.2em] text-indigo-400 mb-3">Suggestions</h4>
          <div className="space-y-2">
            {suggestions.map((s, i) => (
              <div key={i} className="flex items-start gap-3 bg-slate-900/30 rounded-lg p-3 border border-slate-800/30">
                <AlertTriangle size={14} className="text-yellow-400 mt-0.5 shrink-0" />
                <p className="text-sm text-slate-300">{s}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default OutputPanel;
