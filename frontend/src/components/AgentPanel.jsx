import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Zap, Sparkles, GitMerge } from 'lucide-react';
import useStore from '../store/store';

const AGENTS = [
  {
    id: 'quality',
    label: 'Code Quality',
    description: 'SOLID, naming, readability',
    icon: Sparkles,
    dotColor: '#4facfe',
    activeGradient: 'linear-gradient(135deg, rgba(79,172,254,0.15), rgba(0,242,254,0.08))',
    activeBorder: 'rgba(79,172,254,0.4)',
    activeSwitchBg: 'linear-gradient(90deg, #4facfe, #00f2fe)',
  },
  {
    id: 'performance',
    label: 'Performance',
    description: 'Complexity, caching, speed',
    icon: Zap,
    dotColor: '#f6d365',
    activeGradient: 'linear-gradient(135deg, rgba(253,160,133,0.15), rgba(246,211,101,0.08))',
    activeBorder: 'rgba(246,211,101,0.4)',
    activeSwitchBg: 'linear-gradient(90deg, #fda085, #f6d365)',
  },
  {
    id: 'security',
    label: 'Security',
    description: 'Vulnerabilities, injection',
    icon: Shield,
    dotColor: '#43e97b',
    activeGradient: 'linear-gradient(135deg, rgba(56,249,215,0.15), rgba(67,233,123,0.08))',
    activeBorder: 'rgba(67,233,123,0.4)',
    activeSwitchBg: 'linear-gradient(90deg, #38f9d7, #43e97b)',
  },
  {
    id: 'refactoring',
    label: 'Refactoring',
    description: 'Structure, modularity',
    icon: GitMerge,
    dotColor: '#667eea',
    activeGradient: 'linear-gradient(135deg, rgba(118,75,162,0.15), rgba(102,126,234,0.08))',
    activeBorder: 'rgba(102,126,234,0.4)',
    activeSwitchBg: 'linear-gradient(90deg, #764ba2, #667eea)',
  },
];

const AgentPanel = () => {
  const activeAgents = useStore((s) => s.activeAgents);
  const toggleAgent = useStore((s) => s.toggleAgent);

  return (
    <div className="agent-toggle-row" id="agent-panel">
      {AGENTS.map((agent) => {
        const isActive = activeAgents.includes(agent.id);
        const Icon = agent.icon;

        return (
          <button
            key={agent.id}
            onClick={() => toggleAgent(agent.id)}
            className="agent-card"
            style={{
              background: isActive ? agent.activeGradient : 'rgba(18, 18, 20, 0.5)',
              borderColor: isActive ? agent.activeBorder : 'rgba(255,255,255,0.08)',
            }}
          >
            {/* Colored dot */}
            <div className="agent-card-dot-wrap">
              <div
                className="agent-card-dot"
                style={{
                  background: agent.dotColor,
                  boxShadow: isActive ? `0 0 10px ${agent.dotColor}` : 'none',
                  opacity: isActive ? 1 : 0.4,
                }}
              />
            </div>

            {/* Label + description */}
            <div className="agent-card-info">
              <span
                className="agent-card-label"
                style={{ color: isActive ? '#fff' : 'rgba(255,255,255,0.6)' }}
              >
                {agent.label}
              </span>
              <span className="agent-card-desc">{agent.description}</span>
            </div>

            {/* Toggle switch */}
            <div
              className="agent-card-switch"
              style={{
                background: isActive ? agent.activeSwitchBg : 'rgba(255,255,255,0.1)',
                borderColor: isActive ? 'transparent' : 'rgba(255,255,255,0.05)',
              }}
            >
              <motion.div
                className="agent-card-switch-knob"
                animate={{ x: isActive ? 16 : 0 }}
                transition={{ type: 'spring', stiffness: 500, damping: 30 }}
              />
            </div>
          </button>
        );
      })}
    </div>
  );
};

export default AgentPanel;
