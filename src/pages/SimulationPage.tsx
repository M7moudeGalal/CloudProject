import { useState } from 'react';
import { FlaskConical, ServerCog } from 'lucide-react';
import RiskForm, { type FormValues } from '@/components/RiskForm';
import LoadingState from '@/components/LoadingState';
import ErrorMessage from '@/components/ErrorMessage';
import PredictionResult from '@/components/PredictionResult';
import { Reveal } from '@/hooks/useScrollReveal';
import { runSimulation, isApiConfigured, getApiBaseUrl, ApiError } from '@/services/api';
import { type SimulationResult } from '@/config/response';
import type { Route } from '@/config/routes';

interface SimulationPageProps {
  onNavigate: (r: Route) => void;
}

type Status = 'idle' | 'loading' | 'success' | 'error';

export default function SimulationPage({ onNavigate }: SimulationPageProps) {
  const [status, setStatus] = useState<Status>('idle');
  const [result, setResult] = useState<SimulationResult | null>(null);
  const [error, setError] = useState<string>('');
  const [lastPayload, setLastPayload] = useState<FormValues | null>(null);

  const apiConfigured = isApiConfigured();

  const submit = async (values: FormValues) => {
    setLastPayload(values);
    setStatus('loading');
    setError('');
    setResult(null);
    try {
      const r = await runSimulation(values);
      setResult(r);
      setStatus('success');
    } catch (err) {
      const msg = err instanceof ApiError ? err.message : 'Something went wrong while running the simulation.';
      setError(msg);
      setStatus('error');
    }
  };

  const reset = () => {
    setStatus('idle');
    setResult(null);
    setError('');
  };

  return (
    <div className="container-page pt-28 sm:pt-32 pb-20">
      <Reveal className="mx-auto max-w-2xl text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-brand-200 dark:border-brand-800 bg-brand-50/80 dark:bg-brand-950/80 px-4 py-1.5 text-sm font-medium text-brand-700 dark:text-brand-300 backdrop-blur">
          <FlaskConical className="h-4 w-4" />
          Simulation
        </div>
        <h1 className="mt-5 font-display text-3xl font-bold text-ink-900 dark:text-white sm:text-4xl text-balance">
          Enter your factors to run the simulation
        </h1>
        <p className="mt-4 text-lg text-ink-600 dark:text-ink-300 text-balance">
          Fill in all clinical and lifestyle features below. Hover over the <span className="font-bold text-brand-600 dark:text-brand-400 font-mono">!</span> icon next to any input label to see its cancer risk purpose.
        </p>
      </Reveal>

      {!apiConfigured && (
        <div className="mx-auto mt-6 max-w-3xl rounded-2xl border border-amber-200 dark:border-amber-800 bg-amber-50/70 dark:bg-amber-950/40 p-4 text-sm text-amber-800 dark:text-amber-300 animate-fade-in">
          <p className="flex items-center gap-2">
            <ServerCog className="h-4 w-4 shrink-0" />
            The simulation API URL is not configured. Set <code className="rounded bg-amber-100 dark:bg-amber-900/60 px-1.5 py-0.5 font-mono text-xs">VITE_API_BASE_URL</code> in your environment to connect the backend. Currently pointing at: <code className="rounded bg-amber-100 dark:bg-amber-900/60 px-1.5 py-0.5 font-mono text-xs">{getApiBaseUrl()}</code>
          </p>
        </div>
      )}

      <div className="mx-auto mt-10 max-w-3xl space-y-6">
        {(status === 'idle' || status === 'error') && (
          <RiskForm onSubmit={submit} isSubmitting={false} onReset={reset} />
        )}

        {status === 'loading' && <LoadingState />}

        {status === 'error' && (
          <ErrorMessage
            message={error}
            onRetry={() => lastPayload && submit(lastPayload)}
            onDismiss={reset}
          />
        )}

        {status === 'success' && result && (
          <PredictionResult result={result} onRunAgain={reset} onNavigate={onNavigate} />
        )}
      </div>
    </div>
  );
}
