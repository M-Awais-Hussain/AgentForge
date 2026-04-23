import { create } from 'zustand';

const useStore = create((set, get) => ({
  // ── Editor State ──
  code: `# Paste your code here...\n\ndef fibonacci(n):\n    if n <= 1:\n        return n\n    return fibonacci(n - 1) + fibonacci(n - 2)\n\nresult = fibonacci(30)\nprint(result)`,
  language: 'python',
  setCode: (code) => set({ code }),
  setLanguage: (language) => set({ language }),

  // ── Agent Controls ──
  activeAgents: ['quality', 'performance', 'security', 'refactoring'],
  toggleAgent: (agent) => set((state) => ({
    activeAgents: state.activeAgents.includes(agent)
      ? state.activeAgents.filter((a) => a !== agent)
      : [...state.activeAgents, agent],
  })),

  // ── Processing State ──
  isProcessing: false,

  // ── Streaming Logs ──
  logs: [],
  addLog: (log) => set((state) => ({
    logs: [...state.logs, { ...log, id: Date.now() + Math.random() }],
  })),
  clearLogs: () => set({ logs: [] }),

  // ── Agent Workflow Steps ──
  agentSteps: {
    analysis: 'idle',
    intent: 'idle',
    refactor: 'idle',
    validation: 'idle',
    diff: 'idle',
  },
  updateStep: (step, status) => set((state) => ({
    agentSteps: { ...state.agentSteps, [step]: status },
  })),
  resetSteps: () => set({
    agentSteps: {
      analysis: 'idle',
      intent: 'idle',
      refactor: 'idle',
      validation: 'idle',
      diff: 'idle',
    },
  }),

  // ── Result ──
  result: null,
  setResult: (result) => set({ result }),

  // ── Error ──
  error: null,
  setError: (error) => set({ error }),

  // ── Actions ──
  startProcessing: () => set({
    isProcessing: true,
    error: null,
    result: null,
    logs: [],
    agentSteps: {
      analysis: 'idle',
      intent: 'idle',
      refactor: 'idle',
      validation: 'idle',
      diff: 'idle',
    },
  }),

  stopProcessing: () => set({ isProcessing: false }),

  applyRefactoredCode: () => {
    const { result } = get();
    if (result?.refactored_code) {
      set({ code: result.refactored_code });
    }
  },

  reset: () => set({
    isProcessing: false,
    logs: [],
    result: null,
    error: null,
    agentSteps: {
      analysis: 'idle',
      intent: 'idle',
      refactor: 'idle',
      validation: 'idle',
      diff: 'idle',
    },
  }),
}));

export default useStore;
