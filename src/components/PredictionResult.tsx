import { useEffect, useMemo } from 'react';
import { Activity, ArrowRight, Info, RotateCcw } from 'lucide-react';
import RiskGauge from '@/components/RiskGauge';
import { classifyLevel, type SimulationResult } from '@/config/response';
import type { Route } from '@/config/routes';

interface PredictionResultProps {
  result: SimulationResult;
  onRunAgain: () => void;
  onNavigate: (r: Route) => void;
}

function levelCopy(level: ReturnType<typeof classifyLevel>): { title: string; body: string } {
  switch (level) {
    case 'Low Risk':
      return {
        title: 'Low simulated risk',
        body: 'Your entered clinical and lifestyle factors produce a low risk classification. Maintaining healthy habits — balanced diet, regular exercise, and avoiding carcinogens — supports long-term health.',
      };
    case 'Moderate Risk':
      return {
        title: 'Moderate simulated risk',
        body: 'A moderate score suggests some factors could be improved. Consider reviewing health indicators such as physical activity, diet, and environmental exposures.',
      };
    case 'High Risk':
      return {
        title: 'High simulated risk',
        body: 'Your entered factors produce a high simulated risk score. This is an educational estimate, not a diagnosis, but it indicates that consulting a healthcare professional is strongly recommended.',
      };
    default:
      return {
        title: 'Simulation complete',
        body: 'Your simulation produced a result. Review your inputs and try again.',
      };
  }
}

export default function PredictionResult({ result, onRunAgain, onNavigate }: PredictionResultProps) {
  const level = useMemo(() => classifyLevel(result.result), [result.result]);
  const copy = useMemo(() => levelCopy(level), [level]);

  // Scroll into view on mount
  useEffect(() => {
    const el = document.getElementById('result-anchor');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  return (
    <div id="result-anchor" className="space-y-6">
      <div className="card animate-scale-in overflow-hidden dark:border-ink-800 dark:bg-ink-900">
        <div className="border-b border-ink-100 dark:border-ink-800 bg-gradient-to-r from-brand-50/60 dark:from-brand-950/40 to-transparent px-6 py-5 sm:px-8">
          <div className="flex items-center gap-2 text-sm font-medium text-brand-700 dark:text-brand-400">
            <Activity className="h-4 w-4" />
            Simulation Result
          </div>
          <h2 className="mt-1 font-display text-2xl font-bold text-ink-900 dark:text-white">{copy.title}</h2>
        </div>

        <div className="grid items-center gap-8 px-6 py-8 sm:px-8 md:grid-cols-2">
          <div className="flex justify-center">
            <RiskGauge score={result.score} level={level} />
          </div>
          <div className="animate-slide-right">
            <p className="text-base leading-relaxed text-ink-700 dark:text-ink-300">{copy.body}</p>

            <dl className="mt-6 space-y-3">
              <div className="flex items-center justify-between border-b border-dashed border-ink-100 dark:border-ink-800 pb-2">
                <dt className="text-sm text-ink-500 dark:text-ink-400">Classification Label</dt>
                <dd className="font-mono text-sm font-medium text-ink-900 dark:text-white">{result.result}</dd>
              </div>
              <div className="flex items-center justify-between border-b border-dashed border-ink-100 dark:border-ink-800 pb-2">
                <dt className="text-sm text-ink-500 dark:text-ink-400">Risk Score (0–100)</dt>
                <dd className="font-mono text-sm font-medium text-ink-900 dark:text-white">
                  {result.score.toLocaleString(undefined, { maximumFractionDigits: 1 })}
                </dd>
              </div>
            </dl>

            <div className="mt-6 flex flex-wrap gap-3">
              <button onClick={onRunAgain} className="btn-secondary text-sm">
                <RotateCcw className="h-4 w-4" />
                Run another
              </button>
              <button onClick={() => onNavigate('about')} className="btn-ghost text-sm hover:text-brand-700 dark:hover:text-brand-400">
                Learn how it works
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="flex items-start gap-2 border-t border-ink-100 dark:border-ink-800 bg-ink-50/50 dark:bg-ink-950/60 px-6 py-4 text-xs text-ink-500 dark:text-ink-400 sm:px-8">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-ink-400 dark:text-ink-500" />
          <p>
            This is an educational simulation evaluated by an XGBoost Machine Learning model. It is not a medical
            diagnosis or substitute for professional medical consultation.
          </p>
        </div>
      </div>
    </div>
  );
}
