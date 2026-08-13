import { useMemo, useState, type FormEvent } from 'react';
import { AlertCircle, Send, RotateCcw } from 'lucide-react';
import { formSections } from '@/config/formFields';
import { getIcon } from '@/components/icons';

export type FormValues = Record<string, string | number>;

interface RiskFormProps {
  onSubmit: (values: FormValues) => void;
  isSubmitting: boolean;
  onReset?: () => void;
}

function buildDefaults(): FormValues {
  const d: FormValues = {};
  formSections.forEach((s) => s.fields.forEach((f) => (d[f.name] = f.defaultValue)));
  return d;
}

function asNumber(v: string | number): number {
  if (typeof v === 'number') return v;
  const n = parseFloat(v);
  return Number.isFinite(n) ? n : 0;
}

export default function RiskForm({ onSubmit, isSubmitting, onReset }: RiskFormProps) {
  const [values, setValues] = useState<FormValues>(buildDefaults);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const clearError = (name: string) =>
    setErrors((e) => {
      if (!e[name]) return e;
      const n = { ...e };
      delete n[name];
      return n;
    });

  const update = (name: string, value: string | number) => {
    setValues((v) => ({ ...v, [name]: value }));
    clearError(name);
  };

  const validate = (): boolean => {
    const next: Record<string, string> = {};
    formSections.forEach((s) =>
      s.fields.forEach((f) => {
        const v = values[f.name];
        if (f.required && (v === '' || v === undefined || v === null)) {
          next[f.name] = `${f.label} is required.`;
        }
        if (f.type === 'number' && v !== '' && v !== undefined) {
          const n = asNumber(v);
          if (f.min !== undefined && n < f.min) next[f.name] = `Minimum is ${f.min}.`;
          if (f.max !== undefined && n > f.max) next[f.name] = `Maximum is ${f.max}.`;
        }
      }),
    );
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      const firstErr = document.querySelector('[data-error="true"]');
      firstErr?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    // Convert numeric fields and numeric select values to numbers for the API
    const payload: FormValues = {};
    formSections.forEach((s) =>
      s.fields.forEach((f) => {
        const v = values[f.name];
        if (f.type === 'select') {
          if (v === '0' || v === 0) payload[f.name] = 0;
          else if (v === '1' || v === 1) payload[f.name] = 1;
          else payload[f.name] = v;
        } else {
          payload[f.name] = asNumber(v);
        }
      }),
    );
    onSubmit(payload);
  };

  const handleReset = () => {
    setValues(buildDefaults());
    setErrors({});
    onReset?.();
  };

  const errorCount = useMemo(() => Object.keys(errors).length, [errors]);

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      {formSections.map((section, si) => {
        const Icon = getIcon(section.icon);
        return (
          <section
            key={section.id}
            className="card animate-fade-up p-6 sm:p-7 dark:border-ink-800 dark:bg-ink-900/90"
            style={{ animationDelay: `${si * 0.1}s` }}
          >
            <header className="mb-5 flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 dark:bg-brand-950/60 text-brand-700 dark:text-brand-300">
                <Icon className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-display text-lg font-semibold text-ink-900 dark:text-white">
                  {section.title}
                </h3>
                <p className="text-sm text-ink-500 dark:text-ink-400">{section.subtitle}</p>
              </div>
            </header>

            <div className="grid gap-6 sm:grid-cols-2">
              {section.fields.map((f) => {
                const err = errors[f.name];
                const hasErr = Boolean(err);
                return (
                  <div key={f.name} data-error={hasErr} className="relative">
                    {/* Header with Label and Tooltip (!) Icon */}
                    <div className="mb-1.5 flex items-center justify-between gap-2">
                      <label
                        htmlFor={f.name}
                        className="text-sm font-medium text-ink-800 dark:text-ink-200 flex items-center gap-1"
                      >
                        {f.label}
                        {f.required && <span className="text-red-500">*</span>}
                      </label>

                      {/* Tooltip (!) Icon with Hover Purpose Explanation */}
                      <div className="relative group">
                        <button
                          type="button"
                          tabIndex={0}
                          className="flex h-5 w-5 items-center justify-center rounded-full bg-brand-100 dark:bg-brand-900/70 text-brand-700 dark:text-brand-300 hover:bg-brand-200 dark:hover:bg-brand-800 transition-colors text-xs font-bold font-mono focus:outline-none focus:ring-2 focus:ring-brand-400"
                          aria-label={`Purpose of ${f.label} regarding cancer risk`}
                        >
                          !
                        </button>
                        {/* Popup box */}
                        <div className="absolute right-0 bottom-full mb-2 hidden group-hover:block group-focus-within:block w-72 p-3.5 rounded-xl bg-ink-950 dark:bg-ink-800 text-white text-xs shadow-2xl border border-ink-700 dark:border-ink-600 z-50 animate-scale-in pointer-events-none">
                          <div className="flex items-center gap-1.5 font-semibold text-brand-400 mb-1 text-[11px]">
                            <span className="flex h-4 w-4 items-center justify-center rounded-full bg-brand-500/20 text-[10px] text-brand-400 font-mono">
                              !
                            </span>
                            Cancer Risk Purpose
                          </div>
                          <p className="leading-relaxed text-ink-200 dark:text-ink-100">
                            {f.cancerRiskPurpose}
                          </p>
                        </div>
                      </div>
                    </div>

                    {f.type === 'select' ? (
                      <select
                        id={f.name}
                        value={String(values[f.name] ?? '')}
                        onChange={(e) => update(f.name, e.target.value)}
                        className={`input-field ${hasErr ? 'error' : ''}`}
                        aria-invalid={hasErr}
                      >
                        <option value="" disabled>
                          Select…
                        </option>
                        {f.options?.map((o) => (
                          <option key={String(o.value)} value={String(o.value)}>
                            {o.label}
                          </option>
                        ))}
                      </select>
                    ) : f.type === 'range' ? (
                      <div>
                        <div className="flex items-center gap-4">
                          <input
                            id={f.name}
                            type="range"
                            min={f.min}
                            max={f.max}
                            step={f.step}
                            value={Number(values[f.name] ?? f.defaultValue)}
                            onChange={(e) => update(f.name, Number(e.target.value))}
                            className="range-slider"
                          />
                          <span className="flex min-w-[4.5rem] items-center justify-center rounded-lg bg-brand-50 dark:bg-brand-950/70 border border-brand-100 dark:border-brand-900 px-2 py-1 font-mono text-sm font-medium text-brand-700 dark:text-brand-300">
                            {values[f.name]}
                            {f.unit ? (
                              <span className="ml-0.5 text-xs text-brand-500 dark:text-brand-400">
                                {f.unit}
                              </span>
                            ) : null}
                          </span>
                        </div>
                        <div className="mt-1 flex justify-between text-[10px] text-ink-400 dark:text-ink-500">
                          <span>{f.min}</span>
                          <span>{f.max}</span>
                        </div>
                      </div>
                    ) : (
                      <div className="relative">
                        <input
                          id={f.name}
                          type="number"
                          inputMode="numeric"
                          min={f.min}
                          max={f.max}
                          step={f.step}
                          placeholder={f.placeholder}
                          value={values[f.name] === '' ? '' : String(values[f.name])}
                          onChange={(e) =>
                            update(f.name, e.target.value === '' ? '' : e.target.value)
                          }
                          className={`input-field ${f.unit ? 'pr-14' : ''} ${hasErr ? 'error' : ''}`}
                          aria-invalid={hasErr}
                        />
                        {f.unit && (
                          <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs font-medium text-ink-400 dark:text-ink-500">
                            {f.unit}
                          </span>
                        )}
                      </div>
                    )}

                    {f.helper && !hasErr && <p className="input-helper">{f.helper}</p>}
                    {hasErr && (
                      <p className="input-error-text">
                        <AlertCircle className="h-3.5 w-3.5" />
                        {err}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        );
      })}

      <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row sm:justify-end">
        {errorCount > 0 && (
          <p className="mr-auto flex items-center gap-1.5 text-sm font-medium text-red-600 dark:text-red-400 animate-fade-in">
            <AlertCircle className="h-4 w-4" />
            {errorCount} field{errorCount > 1 ? 's' : ''} need attention.
          </p>
        )}
        <button
          type="button"
          onClick={handleReset}
          className="btn-secondary text-sm"
          disabled={isSubmitting}
        >
          <RotateCcw className="h-4 w-4" />
          Reset
        </button>
        <button type="submit" className="btn-primary text-sm" disabled={isSubmitting}>
          {isSubmitting ? (
            <>
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
              Simulating…
            </>
          ) : (
            <>
              <Send className="h-4 w-4" />
              Run Simulation
            </>
          )}
        </button>
      </div>
    </form>
  );
}
