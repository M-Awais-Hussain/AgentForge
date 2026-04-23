import React from 'react';
import { motion } from 'framer-motion';
import { Search, Cpu, GitMerge, ShieldCheck, FileCode, CheckCircle2, Loader2, XCircle, ChevronRight } from 'lucide-react';
import useStore from '../store/store';

const STEPS = [
  { id: 'analysis', label: 'Analysis', icon: Search },
  { id: 'intent', label: 'Intent', icon: Cpu },
  { id: 'refactor', label: 'Refactor', icon: GitMerge },
  { id: 'validation', label: 'Validate', icon: ShieldCheck, loop: true },
  { id: 'diff', label: 'Diff', icon: FileCode },
];

const statusConfig = {
  idle: { color: 'bg-white/5', border: 'border-white/5', text: 'text-white/40', icon: 'text-white/30' },
  running: { color: 'bg-[#4facfe]/10', border: 'border-[#4facfe]/40', text: 'text-[#4facfe]', icon: 'text-[#4facfe]' },
  completed: { color: 'bg-[#43e97b]/10', border: 'border-[#43e97b]/30', text: 'text-[#43e97b]', icon: 'text-[#43e97b]' },
  failed: { color: 'bg-[#ff4b2b]/10', border: 'border-[#ff4b2b]/30', text: 'text-[#ff4b2b]', icon: 'text-[#ff4b2b]' },
};

const WorkflowVisualizer = () => {
  const agentSteps = useStore((s) => s.agentSteps);

  return (
    <div className="flex items-center justify-center gap-2 px-2 py-2 w-full overflow-x-auto custom-scrollbar" id="workflow-visualizer">
      {STEPS.map((step, index) => {
        const status = agentSteps[step.id] || 'idle';
        const config = statusConfig[status];
        const Icon = step.icon;

        return (
          <React.Fragment key={step.id}>
            {/* Step Node */}
            <motion.div
              className={`flex items-center gap-2 px-4 py-2 rounded-full border backdrop-blur-md transition-all duration-300 relative overflow-hidden ${config.color} ${config.border}`}
              animate={status === 'running' ? { scale: [1, 1.02, 1] } : {}}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              {/* Glowing Background for running state */}
              {status === 'running' && (
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#4facfe]/20 to-transparent -translate-x-full animate-[shimmer_2s_infinite]" />
              )}

              {/* Status Indicator */}
              <div className="relative z-10 flex items-center justify-center">
                {status === 'running' ? (
                  <Loader2 size={14} className={`${config.icon} animate-spin`} />
                ) : status === 'completed' ? (
                  <CheckCircle2 size={14} className={config.icon} />
                ) : status === 'failed' ? (
                  <XCircle size={14} className={config.icon} />
                ) : (
                  <Icon size={14} className={config.icon} />
                )}
                {status === 'running' && (
                  <motion.div
                    className="absolute inset-0 rounded-full bg-[#4facfe]/30"
                    animate={{ scale: [1, 2.5, 1], opacity: [0.5, 0, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                )}
              </div>

              <span className={`text-[10px] font-black uppercase tracking-widest relative z-10 ${config.text}`}>
                {step.label}
              </span>

              {step.loop && (
                <span className="text-[10px] opacity-40 ml-1 relative z-10">🔁</span>
              )}
            </motion.div>

            {/* Arrow Connector */}
            {index < STEPS.length - 1 && (
              <motion.div
                className="flex items-center"
                animate={
                  agentSteps[STEPS[index + 1]?.id] === 'running' || agentSteps[step.id] === 'completed'
                    ? { opacity: 1 }
                    : { opacity: 0.2 }
                }
              >
                <div className="h-px w-4 bg-gradient-to-r from-transparent to-current" />
                <ChevronRight size={14} className={`${
                  agentSteps[step.id] === 'completed' ? 'text-[#43e97b]' :
                  agentSteps[STEPS[index + 1]?.id] === 'running' ? 'text-[#4facfe]' :
                  'text-white/30'
                } transition-colors -ml-1`} />
              </motion.div>
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
};

export default WorkflowVisualizer;
