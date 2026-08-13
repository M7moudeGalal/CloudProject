import { useEffect, useState } from 'react';
import { useCountUp } from '@/hooks/useCountUp';
import type { RiskLevel } from '@/config/response';

interface RiskGaugeProps {
  score: number; // 0 - 100
  level: RiskLevel;
}

const palette: Record<RiskLevel, { ring: string; glow: string; text: string; chip: string }> = {
  'Low Risk': {
    ring: '#10b981',
    glow: 'drop-shadow(0 0 12px rgba(16,185,129,0.45))',
    text: 'text-brand-700',
    chip: 'bg-brand-100 text-brand-700',
  },
  'Moderate Risk': {
    ring: '#f59e0b',
    glow: 'drop-shadow(0 0 12px rgba(245,158,11,0.45))',
    text: 'text-amber-700',
    chip: 'bg-amber-100 text-amber-700',
  },
  'High Risk': {
    ring: '#ef4444',
    glow: 'drop-shadow(0 0 12px rgba(239,68,68,0.45))',
    text: 'text-red-700',
    chip: 'bg-red-100 text-red-700',
  },
  Unknown: {
    ring: '#76828c',
    glow: 'none',
    text: 'text-ink-700',
    chip: 'bg-ink-100 text-ink-700',
  },
};

export default function RiskGauge({ score, level }: RiskGaugeProps) {
  const clamped = Math.max(0, Math.min(100, score));
  const { ref, text } = useCountUp(clamped, { duration: 1800, decimals: 1 });
  const [dash, setDash] = useState(0);

  const radius = 70;
  const circumference = 2 * Math.PI * radius;
  const targetDash = (clamped / 100) * circumference;

  // Animate the stroke after mount
  useEffect(() => {
    const t = setTimeout(() => setDash(targetDash), 120);
    return () => clearTimeout(t);
  }, [targetDash]);

  const c = palette[level];

  return (
    <div className="flex flex-col items-center">
      <div className="relative h-48 w-48" style={{ filter: c.glow }}>
        <svg viewBox="0 0 180 180" className="h-full w-full -rotate-90">
          <circle
            cx="90"
            cy="90"
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth="14"
            className="text-ink-100"
          />
          <circle
            cx="90"
            cy="90"
            r={radius}
            fill="none"
            stroke={c.ring}
            strokeWidth="14"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={circumference - dash}
            style={{ transition: 'stroke-dashoffset 1.6s cubic-bezier(0.22,1,0.36,1)' }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span ref={ref} className={`font-display text-4xl font-bold ${c.text} animate-count-pop`}>
            {text}
          </span>
          <span className="mt-0.5 text-xs font-medium text-ink-400">risk score</span>
        </div>
      </div>

      <span className={`chip mt-5 ${c.chip} animate-scale-in`}>{level}</span>
    </div>
  );
}
