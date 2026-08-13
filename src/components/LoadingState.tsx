import { Loader2, Sparkles } from 'lucide-react';

export default function LoadingState() {
  return (
    <div className="card animate-scale-in mt-8 overflow-hidden p-8 text-center dark:border-ink-800 dark:bg-ink-900">
      <div className="relative mx-auto flex h-20 w-20 items-center justify-center">
        <span className="absolute inset-0 rounded-full bg-brand-200 dark:bg-brand-900/40 animate-pulse-ring" />
        <span className="absolute inset-0 rounded-full bg-brand-300 dark:bg-brand-800/40 animate-pulse-ring" style={{ animationDelay: '0.6s' }} />
        <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-glow">
          <Sparkles className="h-7 w-7 animate-float" />
        </span>
      </div>

      <h3 className="mt-6 text-xl font-semibold text-ink-900 dark:text-white">Running XGBoost Model Simulation...</h3>
      <p className="mt-2 text-sm text-ink-500 dark:text-ink-400">
        Your 15 clinical factors are being evaluated by the ML prediction service.
      </p>

      <div className="mx-auto mt-6 flex max-w-xs items-center gap-3">
        <Loader2 className="h-4 w-4 animate-spin text-brand-600 dark:text-brand-400" />
        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-ink-100 dark:bg-ink-800">
          <div
            className="h-full rounded-full bg-gradient-to-r from-brand-500 to-emerald-500"
            style={{
              width: '60%',
              animation: 'shimmer 1.4s linear infinite',
              backgroundSize: '200% 100%',
            }}
          />
        </div>
      </div>
    </div>
  );
}
