import React from 'react';
import { motion } from 'framer-motion';

const SecurityGauge = ({ score = 0, size = 120 }) => {
  const radius = (size - 16) / 2;
  const circumference = 2 * Math.PI * radius;
  const clampedScore = Math.min(100, Math.max(0, score));
  const progress = (clampedScore / 100) * circumference;
  const offset = circumference - progress;

  // Color based on score
  const getColor = (s) => {
    if (s >= 70) return { stroke: '#43e97b', glow: 'rgba(67, 233, 123, 0.5)', label: 'Good', labelColor: 'text-[#43e97b]' };
    if (s >= 40) return { stroke: '#f6d365', glow: 'rgba(246, 211, 101, 0.5)', label: 'Medium', labelColor: 'text-[#f6d365]' };
    return { stroke: '#ff4b2b', glow: 'rgba(255, 75, 43, 0.5)', label: 'Critical', labelColor: 'text-[#ff4b2b]' };
  };

  const color = getColor(clampedScore);
  const center = size / 2;

  return (
    <div className="flex flex-col items-center gap-2 relative" id="security-gauge">
      <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent blur-2xl opacity-50" />
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="transform -rotate-90">
          {/* Background circle */}
          <circle
            cx={center}
            cy={center}
            r={radius}
            stroke="rgba(255, 255, 255, 0.05)"
            strokeWidth="6"
            fill="none"
          />
          {/* Progress arc */}
          <motion.circle
            cx={center}
            cy={center}
            r={radius}
            stroke={color.stroke}
            strokeWidth="6"
            fill="none"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 1.5, ease: 'easeOut', delay: 0.3 }}
            style={{ filter: `drop-shadow(0 0 8px ${color.glow})` }}
          />
        </svg>

        {/* Score in center */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.span
            className="text-3xl font-black text-white tracking-tighter"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            {clampedScore}
          </motion.span>
          <span className="text-[9px] font-bold uppercase tracking-widest text-white/30">/ 100</span>
        </div>
      </div>

      <div className="text-center relative z-10">
        <div className={`text-[11px] font-black uppercase tracking-widest ${color.labelColor} drop-shadow-md`}>
          {color.label}
        </div>
        <div className="text-[9px] text-white/40 font-medium tracking-wider uppercase">Security Score</div>
      </div>
    </div>
  );
};

export default SecurityGauge;
