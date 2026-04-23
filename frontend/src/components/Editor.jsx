import React from 'react';
import MonacoEditor from '@monaco-editor/react';
import { ChevronDown, Code2 } from 'lucide-react';
import useStore from '../store/store';

const LANGUAGES = [
  { value: 'python', label: 'Python' },
  { value: 'javascript', label: 'JavaScript' },
  { value: 'typescript', label: 'TypeScript' },
  { value: 'java', label: 'Java' },
  { value: 'cpp', label: 'C++' },
  { value: 'c', label: 'C' },
  { value: 'go', label: 'Go' },
  { value: 'rust', label: 'Rust' },
];

const Editor = () => {
  const code = useStore((s) => s.code);
  const setCode = useStore((s) => s.setCode);
  const language = useStore((s) => s.language);
  const setLanguage = useStore((s) => s.setLanguage);
  const result = useStore((s) => s.result);

  const handleEditorMount = (editor, monaco) => {
    // Add error markers for high complexity functions if result available
    if (result?.metrics?.functions) {
      const markers = [];
      const lines = code.split('\n');

      result.metrics.functions.forEach((fn) => {
        if (fn.cyclomatic_complexity > 10) {
          // Find function in code (approximate)
          const funcIndex = lines.findIndex((line) =>
            line.includes(fn.name) && (line.includes('def ') || line.includes('function ') || line.includes('func '))
          );
          if (funcIndex >= 0) {
            markers.push({
              severity: monaco.MarkerSeverity.Warning,
              message: `High complexity: ${fn.cyclomatic_complexity} (function: ${fn.name})`,
              startLineNumber: funcIndex + 1,
              startColumn: 1,
              endLineNumber: funcIndex + 1,
              endColumn: lines[funcIndex].length + 1,
            });
          }
        }
      });

      if (markers.length > 0) {
        const model = editor.getModel();
        if (model) {
          monaco.editor.setModelMarkers(model, 'complexity', markers);
        }
      }
    }
  };

  return (
    <div className="h-full flex flex-col bg-black/40 rounded-2xl border border-white/5 overflow-hidden relative group/editor" id="code-editor">
      {/* Editor Header */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-white/5 border-b border-white/5 shrink-0 relative z-10">
        <div className="flex items-center gap-3">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-[#ff4b2b] shadow-[0_0_8px_rgba(255,75,43,0.5)]"></div>
            <div className="w-3 h-3 rounded-full bg-[#f6d365] shadow-[0_0_8px_rgba(246,211,101,0.5)]"></div>
            <div className="w-3 h-3 rounded-full bg-[#43e97b] shadow-[0_0_8px_rgba(67,233,123,0.5)]"></div>
          </div>
          <div className="h-4 w-px bg-white/10 mx-1"></div>
          <Code2 size={14} className="text-white/40" />
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white/50">
            Source
          </span>
        </div>
        <div className="relative">
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="bg-black/40 border border-white/10 text-[10px] rounded-lg pl-3 pr-8 py-1.5 outline-none font-bold text-white/70 hover:text-white hover:border-[#4facfe] transition-colors cursor-pointer appearance-none uppercase tracking-widest shadow-inner"
            id="language-selector"
          >
            {LANGUAGES.map((lang) => (
              <option key={lang.value} value={lang.value}>{lang.label}</option>
            ))}
          </select>
          <ChevronDown size={10} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#4facfe] pointer-events-none" />
        </div>
      </div>

      {/* Editor Inner Glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#4facfe]/5 to-transparent opacity-0 group-hover/editor:opacity-100 transition-opacity duration-700 pointer-events-none" />

      {/* Monaco Editor */}
      <div className="flex-1 relative z-10">
        <MonacoEditor
          height="100%"
          language={language}
          theme="vs-dark"
          value={code}
          onChange={(val) => setCode(val || '')}
          onMount={handleEditorMount}
          options={{
            minimap: { enabled: false },
            fontSize: 14,
            wordWrap: 'on',
            padding: { top: 20 },
            scrollBeyondLastLine: false,
            smoothScrolling: true,
            cursorBlinking: 'smooth',
            fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
            lineNumbers: 'on',
            renderLineHighlight: 'all',
            bracketPairColorization: { enabled: true },
            scrollbar: {
              vertical: 'auto',
              horizontal: 'hidden',
              verticalScrollbarSize: 6,
            },
          }}
          loading={
            <div className="flex flex-col items-center justify-center h-full space-y-4">
              <div className="relative w-12 h-12">
                <div className="absolute inset-0 rounded-full border-2 border-white/5 border-t-[#4facfe] animate-spin shadow-[0_0_15px_rgba(79,172,254,0.3)]" />
              </div>
              <p className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40">Initializing Workspace</p>
            </div>
          }
        />
      </div>
    </div>
  );
};

export default Editor;
